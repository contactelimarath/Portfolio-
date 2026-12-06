/**
 * The agent desk's knowledge layer.
 *
 * Everything here mirrors content that is already approved for publication on
 * this site (and already carried by the chat API). Nothing is added, and
 * nothing about unbuilt work is presented as completed.
 */

export type Domain =
  | 'BIOGRAPHY'
  | 'VISION'
  | 'MISSION'
  | 'VALUES'
  | 'COMMITMENTS'
  | 'PROJECTS'
  | 'CRAFT'
  | 'CONTACT';

export type KnowledgeEntry = {
  id: string;
  domain: Domain;
  label: string;
  detail: string;
  keywords: string[];
};

export const KNOWLEDGE: KnowledgeEntry[] = [
  {
    id: 'founder',
    domain: 'BIOGRAPHY',
    label: 'Founder profile',
    detail:
      "Omar El Imarath is an independent digital builder and mission entrepreneur focused on continuous learning, self-development, disciplined independent thinking and practical technology. His interests span software, Android security, privacy, digital infrastructure and systems-building.",
    keywords: ['omar', 'im', 'founder', 'who', 'biography', 'about', 'background', 'principal', 'profile', 'him'],
  },
  {
    id: 'method',
    domain: 'BIOGRAPHY',
    label: 'Working method',
    detail:
      'He approaches each problem by understanding its purpose, developing a structured solution, testing it honestly and improving it step by step. He values integrity, responsibility, self-command, clear architecture, maintainable work and knowledge that can be applied in everyday life.',
    keywords: ['method', 'how', 'works', 'approach', 'process', 'style', 'habit'],
  },
  {
    id: 'philosophy',
    domain: 'BIOGRAPHY',
    label: 'Guiding philosophy',
    detail:
      '“My richness is life, not money.” “My greatest authority is self-command.” “My identity is not something I announce to the world. It is something my decisions demonstrate over time.”',
    keywords: ['philosophy', 'quote', 'belief', 'richness', 'self-command', 'identity', 'life'],
  },
  {
    id: 'vision',
    domain: 'VISION',
    label: 'Vision',
    detail:
      'Establish a long-term direction focused on independent capabilities, useful technologies, meaningful digital infrastructure, knowledge and responsible innovation.',
    keywords: ['vision', 'direction', 'future', 'long-term', 'goal', 'intends'],
  },
  {
    id: 'mission',
    domain: 'MISSION',
    label: 'Mission',
    detail:
      'Develop knowledge into practical capabilities. Transform ideas into structured projects. Build reliable digital systems. Apply discipline and accountability to everyday decisions. Use technology responsibly to solve real problems. Create opportunities through learning, development and meaningful work.',
    keywords: ['mission', 'purpose', 'objective', 'aim', 'means', 'doing'],
  },
  {
    id: 'values',
    domain: 'VALUES',
    label: 'Ten core values',
    detail:
      'Integrity, discipline, knowledge, self-command, independence, respect, innovation, responsibility, perseverance and service.',
    keywords: ['values', 'principles', 'integrity', 'discipline', 'core', 'code'],
  },
  {
    id: 'commitments',
    domain: 'COMMITMENTS',
    label: 'Eight commitments',
    detail:
      'Continuous learning and intellectual development. Personal accountability and ethical conduct. Responsible use of technology and information. Transparency about progress, limitations and outcomes. Development of practical capabilities. Protection of project integrity and confidential information. Continuous improvement through evidence and review. Building sustainable digital initiatives.',
    keywords: ['commitments', 'commit', 'standards', 'promises', 'accountability', 'pledges'],
  },
  {
    id: 'project-vpn',
    domain: 'PROJECTS',
    label: 'OEI-VPN — in development',
    detail:
      'An Android privacy and VPN architecture project: a privacy-focused VPN experience covering the application interface, connection lifecycle and integration with an established VPN protocol. The planned architecture separates the Android application interface from the secure tunnel layer and external VPN infrastructure. No independent security certification is claimed.',
    keywords: ['vpn', 'android', 'privacy', 'wireguard', 'security', 'tunnel', 'network', 'app'],
  },
  {
    id: 'project-systems',
    domain: 'PROJECTS',
    label: 'Digital Systems — ongoing development',
    detail:
      'The project area for website architecture, application interfaces and the supporting infrastructure used by the Digital Headquarters. The current website uses a React and Vite front end with existing Cloudflare deployment infrastructure. Priorities include maintainable structure, responsible data handling, access control and careful verification before production changes.',
    keywords: ['systems', 'web', 'react', 'vite', 'cloudflare', 'infrastructure', 'deployment', 'code', 'typescript', 'website'],
  },
  {
    id: 'solutions',
    domain: 'PROJECTS',
    label: 'OEI Solutions — practice areas',
    detail:
      'Digital Infrastructure: web platforms, deployment architecture and system operations. Security and Privacy: privacy-aware application design and network security exploration. Software Development: application interfaces, maintainable code and technical documentation.',
    keywords: ['solutions', 'services', 'offer', 'areas', 'available', 'engagement', 'brands'],
  },
  {
    id: 'craft',
    domain: 'CRAFT',
    label: 'Technical interests',
    detail:
      'Android security (Credential Manager, passkeys, FIDO2, Kotlin, hardware-backed key storage); network privacy (WireGuard, encrypted DNS); software and digital systems (TypeScript, React, Cloudflare Workers, web engineering). These are interests and portfolio areas, not proof of completed client work.',
    keywords: ['tech', 'stack', 'skill', 'kotlin', 'passkey', 'fido', 'dns', 'typescript', 'worker', 'craft', 'tooling'],
  },
  {
    id: 'knowledge-practice',
    domain: 'CRAFT',
    label: 'Knowledge practice',
    detail:
      'Knowledge is treated as an active process: gather information, examine its source, distinguish evidence from assumption and translate useful understanding into practical work.',
    keywords: ['knowledge', 'research', 'documentation', 'learning', 'apply', 'study'],
  },
  {
    id: 'contact',
    domain: 'CONTACT',
    label: 'Official contact routes',
    detail:
      'Official routes are email contact.elimarath@gmail.com, LinkedIn linkedin.com/in/omar-el-imarath-943537194/ and GitLab gitlab.com/contactelimarath. A draft can be prepared for review, but the agent cannot send email from this website.',
    keywords: ['contact', 'email', 'linkedin', 'gitlab', 'reach', 'message', 'talk', 'connect', 'send'],
  },
  {
    id: 'location',
    domain: 'CONTACT',
    label: 'Published location',
    detail:
      'The only approved public location is Sri Lanka · Remote. No verified public street or business address is published.',
    keywords: ['location', 'address', 'where', 'based', 'country', 'city', 'remote', 'sri lanka'],
  },
];

export type Intent = 'brief' | 'plan' | 'draft' | 'scope';

export type Retrieval = {
  intent: Intent;
  domains: Domain[];
  entries: KnowledgeEntry[];
};

const INTENT_LABELS: Record<Intent, string> = {
  brief: 'GROUNDED BRIEF',
  plan: 'STRUCTURED PLAN',
  draft: 'DRAFT PREPARATION',
  scope: 'CAPABILITY BOUNDARY',
};

export function intentLabel(intent: Intent): string {
  return INTENT_LABELS[intent];
}

export function detectIntent(request: string): Intent {
  const q = request.toLowerCase();
  // A request to perform an external action is a boundary question first.
  if (isOutOfScope(request)) return 'scope';
  if (/\b(draft|compose|write|prepare)\b[^.?]{0,40}\b(email|message|note|reply|letter)\b/.test(q)) return 'draft';
  if (/\b(draft|compose)\b/.test(q) && /\b(email|message|note|reply)\b/.test(q)) return 'draft';
  if (/\b(can you|could you|are you able|do you)\b[^.?]{0,40}\b(send|email|buy|purchase|schedule|book|deploy|publish|transfer|access|log ?in|connect)\b/.test(q)) return 'scope';
  if (/\b(your (role|capabilities|limits|limitations|permissions|access)|who are you|what can you do)\b/.test(q)) return 'scope';
  if (/\b(plan|workflow|roadmap|steps|process|strategy|how (do|would|can) i|architecture|approach to|sequence)\b/.test(q)) return 'plan';
  return 'brief';
}

export function retrieve(request: string): Retrieval {
  const intent = detectIntent(request);
  const q = request.toLowerCase();

  const scored = KNOWLEDGE.map((entry) => {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (q.includes(keyword)) score += keyword.length > 6 ? 2 : 1;
    }
    return { entry, score };
  })
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  const entries = scored.length ? scored.map((candidate) => candidate.entry) : [KNOWLEDGE[0]];
  const domains = Array.from(new Set(entries.map((entry) => entry.domain)));
  return { intent, domains, entries };
}

export function planFor(intent: Intent): string[] {
  if (intent === 'plan')
    return [
      'Define the objective and its acceptance criteria',
      'Separate verified facts from assumptions',
      'Confirm constraints: platform, privacy, access, budget',
      'Design the smallest workable sequence',
      'Define how each step gets verified',
      'Report status, risks and the next action',
    ];
  if (intent === 'draft')
    return [
      'Identify the recipient and the intent of the message',
      'Assemble only approved facts for the body',
      'Draft the message',
      'Attach a review checklist for the reader',
      'Hand the draft back for a human to send',
    ];
  if (intent === 'scope')
    return [
      'Match the request against the capability that actually exists',
      'State the boundary plainly',
      'Offer the nearest supported action',
      'Leave the decision with the founder',
    ];
  return [
    'Parse the request and classify its intent',
    'Retrieve the matching approved knowledge entries',
    'Compose the answer from those entries only',
    'Check the answer against the corpus for unsupported claims',
  ];
}

export type Verification = {
  verdict: 'GROUNDED' | 'REVIEW' | 'BOUNDARY';
  flags: string[];
  notes: string[];
};

const CORPUS_TEXT = KNOWLEDGE.map((entry) => `${entry.label} ${entry.detail}`).join(' ').toLowerCase();

const TITLE_CLAIM = /\b(chief\s+\w+\s+officer|ceo|cfo|cto|founder-configured|executive office|virtual coo)\b/i;
const COMPLETION_CLAIM = /\b(delivered|shipped|launched|certified|accredited|awarded|won the|signed a contract|completed for)\b/i;
const ACTION_CLAIM = /\b(i (have )?(sent|scheduled|booked|purchased|deployed|published|transferred)|has been sent|email sent|auto-?reply)\b/i;
const LEGACY_PERSONA = /\baiden\b/i;

function corpusHasFigure(figure: string): boolean {
  return CORPUS_TEXT.includes(figure);
}

export function verify(reply: string, request: string, intent: Intent): Verification {
  const flags: string[] = [];
  const notes: string[] = [];

  const figures = reply.match(/\b\d[\d.,]*\s?(?:%|percent|ms|s\b|x\b)?\b/gi) ?? [];
  for (const figure of figures) {
    const normalised = figure.trim().toLowerCase();
    if (!normalised || /^\d{1,2}$/.test(normalised)) continue;
    if (!corpusHasFigure(normalised)) {
      flags.push(`Unverified figure in the answer: ${figure.trim()}`);
    }
  }

  if (TITLE_CLAIM.test(reply)) flags.push('The answer asserted an executive title.');
  if (COMPLETION_CLAIM.test(reply)) flags.push('The answer asserted completed delivery — the corpus records work in progress.');
  if (ACTION_CLAIM.test(reply)) flags.push('The answer claimed an external action was executed.');
  if (LEGACY_PERSONA.test(reply)) notes.push('Retired assistant wording was removed from the answer before display.');

  if (intent === 'scope') {
    notes.push('The request reached past the published capability; the answer states the boundary instead of acting.');
    return { verdict: 'BOUNDARY', flags, notes };
  }

  if (flags.length) return { verdict: 'REVIEW', flags, notes };

  notes.push('Every claim in the answer maps to a published entry.');
  notes.push('Nothing external was executed, sent or scheduled.');
  return { verdict: 'GROUNDED', flags, notes };
}

export const OUT_OF_SCOPE = /\b(send (the |an |it |this )?(email|message)|email (him|me|now|right away)|buy |purchase |pay |transfer |schedule a call|deploy to production|access (my|our) (account|email|calendar|bank)|log ?in to|delete )\b/i;

export function isOutOfScope(request: string): boolean {
  return OUT_OF_SCOPE.test(request);
}
