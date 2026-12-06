/**
 * Agent desk API client.
 *
 * The public chat contract is unchanged: POST /api/chat with
 * { message, history: [{ role, text }] } returns { reply }.
 *
 * The deployed edge Worker (portfolio.contact-elimarath.workers.dev) remains the
 * primary source of answers. During local development the same-origin Express
 * route (/api/chat on the dev server) is used as a fallback so the console keeps
 * working if the edge service is unreachable from the browser.
 */

export const AGENT_API_BASE = 'https://portfolio.contact-elimarath.workers.dev';
export const AGENT_API_CHAT = `${AGENT_API_BASE}/api/chat`;
export const AGENT_API_HEALTH = `${AGENT_API_BASE}/api/health`;

export type AgentRole = 'user' | 'model';

export type AgentTurn = { role: AgentRole; text: string };

export type AgentReply = {
  reply: string;
  source?: string;
  assistant?: string;
};

export type AgentHealth = {
  online: boolean;
  model?: string;
  source?: string;
};

const isLocalHost = () =>
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

async function readJson(response: Response): Promise<Record<string, unknown> | null> {
  const text = await response.text();
  if (!text) return null;
  try {
    const parsed = JSON.parse(text) as unknown;
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export async function fetchAgentHealth(): Promise<AgentHealth> {
  try {
    const response = await fetch(AGENT_API_HEALTH, { cache: 'no-store' });
    if (!response.ok) return { online: false };
    const data = await readJson(response);
    if (!data || data.ok !== true) return { online: false };
    return {
      online: true,
      model: typeof data.model === 'string' ? data.model : undefined,
      source: typeof data.source === 'string' ? data.source : undefined,
    };
  } catch {
    return { online: false };
  }
}

/**
 * Removes the retired persona from the answer text.
 *
 * The edge Worker deployment can still answer with the previous on-site
 * assistant name, so the console normalises the wording before display and the
 * visible identity stays singular: the agent desk.
 */
export function sanitizeReply(text: string): string {
  return text
    .replace(/\b(?:chief\s+operational\s+officer|chief\s+executive\s+officer)\s*\(virtual\)/gi, 'the agent desk')
    .replace(/\b(?:chief\s+operational\s+officer|chief\s+executive\s+officer)\s*\(virtual\)/gi, 'the agent desk')
    .replace(/\bthe\s+agent\s+desk\s*\(virtual\)/gi, 'the agent desk')
    .replace(/\bAiden's\b/g, "the agent's")
    .replace(/\bAiden\b/g, 'The agent')
    .replace(/\bFounder-Configured AI Operational Assistant\b/gi, 'OMARELIMARATH agent desk')
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

export async function sendAgentMessage(message: string, history: AgentTurn[]): Promise<AgentReply> {
  const payload = JSON.stringify({ message, history });

  const attempt = async (url: string): Promise<AgentReply> => {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
    });
    const data = await readJson(response);
    if (!response.ok) {
      const detail = data && typeof data.error === 'string' ? data.error : `Request failed (${response.status}).`;
      throw new Error(detail);
    }
    const reply = data && typeof data.reply === 'string' ? data.reply : '';
    if (!reply.trim()) throw new Error('The agent returned an empty response. Please try again.');
    return {
      reply: sanitizeReply(reply),
      source: data && typeof data.source === 'string' ? data.source : undefined,
      assistant: data && typeof data.assistant === 'string' ? data.assistant : undefined,
    };
  };

  try {
    return await attempt(AGENT_API_CHAT);
  } catch (error) {
    // The static host cannot serve /api/chat, so the fallback is local-only.
    if (!isLocalHost()) throw error;
    return attempt('/api/chat');
  }
}
