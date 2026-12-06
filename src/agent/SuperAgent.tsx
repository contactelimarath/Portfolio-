import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, CornerDownLeft, RotateCcw, Send, Terminal } from 'lucide-react';
import { fetchAgentHealth, sendAgentMessage, type AgentHealth, type AgentTurn } from '../lib/agent';
import {
  isOutOfScope,
  planFor,
  retrieve,
  verify,
  type Domain,
  type Intent,
  type Retrieval,
  type Verification,
} from './knowledge';
import Dossier from './Dossier';
import Trace, { type TraceStage } from './Trace';

type MissionStatus = 'running' | 'done' | 'error';

type Mission = {
  id: number;
  request: string;
  status: MissionStatus;
  retrieval: Retrieval;
  plan: string[];
  answer?: string;
  verification?: Verification;
  elapsedMs?: number;
  source?: string;
  error?: string;
};

const MAX_LENGTH = 4000;
const HISTORY_TURNS = 8;

const QUICK_MISSIONS = [
  'Brief me on the founder and how he works.',
  'Separate what is published from what is still in development.',
  'Map a workflow for shipping an Android privacy application.',
  'Prepare an introduction email I can review and send myself.',
];

const sleep = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));

const STORAGE_KEY = 'oei.agent.session.v1';
const STORED_MISSIONS = 6;

type StoredMission = {
  id: number;
  request: string;
  status: MissionStatus;
  intent: Intent;
  domains: Domain[];
  entries: { id: string; domain: Domain; label: string }[];
  plan: string[];
  answer?: string;
  verification?: Verification;
  elapsedMs?: number;
  source?: string;
  error?: string;
};

type StoredSession = {
  missions: StoredMission[];
  stages: TraceStage[];
};

type RestoredSession = {
  missions: Mission[];
  stages: TraceStage[];
};

/** Restores the desk session so a refresh does not wipe the mission queue. */
function restoreSession(): RestoredSession {
  if (typeof sessionStorage === 'undefined') return { missions: [], stages: [] };
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { missions: [], stages: [] };
    const parsed = JSON.parse(raw) as StoredSession;
    if (!parsed || !Array.isArray(parsed.missions)) return { missions: [], stages: [] };
    const stages = Array.isArray(parsed.stages)
      ? parsed.stages.map((stage) => ({ ...stage, status: stage.status === 'active' ? 'done' : stage.status }))
      : [];
    const missions = parsed.missions.map((mission) => ({
      id: mission.id,
      request: mission.request,
      // A mission that was mid-flight when the page went away cannot be resumed.
      status: mission.status === 'running' ? 'error' : mission.status,
      retrieval: {
        intent: mission.intent,
        domains: mission.domains ?? [],
        entries: (mission.entries ?? []).map((entry) => ({ ...entry, detail: '', keywords: [] })),
      },
      plan: mission.plan ?? [],
      answer: mission.answer,
      verification: mission.verification,
      elapsedMs: mission.elapsedMs,
      source: mission.source,
      error:
        mission.status === 'running'
          ? 'The mission was interrupted when the page was reloaded. Run it again.'
          : mission.error,
    }));
    return { missions, stages };
  } catch {
    return { missions: [], stages: [] };
  }
}

function persistSession(missions: Mission[], stages: TraceStage[]) {
  if (typeof sessionStorage === 'undefined') return;
  try {
    const payload: StoredSession = {
      missions: missions.slice(-STORED_MISSIONS).map((mission) => ({
        id: mission.id,
        request: mission.request,
        status: mission.status,
        intent: mission.retrieval.intent,
        domains: mission.retrieval.domains,
        entries: mission.retrieval.entries.map((entry) => ({ id: entry.id, domain: entry.domain, label: entry.label })),
        plan: mission.plan,
        answer: mission.answer,
        verification: mission.verification,
        elapsedMs: mission.elapsedMs,
        source: mission.source,
        error: mission.error,
      })),
      stages,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // A full or blocked storage quota must never break the console.
  }
}

/**
 * Grounds the request with the retrieved knowledge before it reaches the model,
 * and keeps the answer inside the published boundary.
 */
function buildGroundedRequest(request: string, retrieval: Retrieval): string {
  const context = retrieval.entries
    .map((entry) => `[${entry.domain}] ${entry.label}: ${entry.detail}`)
    .join('\n');

  return [
    'AGENT DESK CONTEXT — retrieve from these approved entries only:',
    context,
    'Rules: answer only from the approved content above and the approved content you already hold.',
    'Do not use a personal name for yourself and do not use executive titles — you are the OMARELIMARATH agent desk.',
    'Keep the answer precise, under 140 words, and say plainly when a request falls outside what can be done.',
    'Never claim to have sent, deployed, purchased, scheduled or changed anything.',
    '',
    `REQUEST: ${request}`,
  ].join('\n');
}

export default function SuperAgent() {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [stages, setStages] = useState<TraceStage[]>([]);
  const [health, setHealth] = useState<AgentHealth | null>(null);
  const [revealing, setRevealing] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const missionId = useRef(0);
  const historyRef = useRef<AgentTurn[]>([]);

  // Restore the previous session, then keep it in sync.
  useEffect(() => {
    const restored = restoreSession();
    if (restored.missions.length) {
      setMissions(restored.missions);
      missionId.current = restored.missions.reduce((highest, mission) => Math.max(highest, mission.id), 0);
    }
    if (restored.stages.length) setStages(restored.stages);
  }, []);

  useEffect(() => {
    persistSession(missions, stages);
  }, [missions, stages]);

  useEffect(() => {
    void fetchAgentHealth().then(setHealth);
  }, []);

  // The site header dispatches this to hand the visitor straight to the desk.
  useEffect(() => {
    const focusInput = () => inputRef.current?.focus({ preventScroll: true });
    window.addEventListener('agent:focus', focusInput);
    return () => window.removeEventListener('agent:focus', focusInput);
  }, []);

  useEffect(() => {
    const stream = streamRef.current;
    if (stream) stream.scrollTop = stream.scrollHeight;
  }, [missions, stages]);

  const latest = missions[missions.length - 1];
  const knownGrounds = useMemo(() => latest?.retrieval.entries ?? [], [latest]);

  const runMission = useCallback(
    async (rawRequest: string) => {
      const request = rawRequest.trim();
      if (!request || busy) return;

      const retrieval = retrieve(request);
      const plan = planFor(retrieval.intent);
      const id = ++missionId.current;
      const startedAt = performance.now();

      setBusy(true);
      setDraft('');
      setMissions((current) => [
        ...current,
        { id, request, status: 'running', retrieval, plan },
      ]);
      setStages([
        { id: 'parse', label: 'PARSE', detail: `intent · ${retrieval.intent.toUpperCase()}`, status: 'done' },
        {
          id: 'retrieve',
          label: 'RETRIEVE',
          detail: `${retrieval.entries.length} entries · ${retrieval.domains.join('/')}`,
          status: 'done',
        },
        { id: 'plan', label: 'PLAN', detail: `${plan.length} steps`, status: 'done' },
        { id: 'synthesise', label: 'SYNTHESISE', detail: 'awaiting response', status: 'active' },
        { id: 'verify', label: 'VERIFY', detail: 'pending', status: 'pending' },
      ]);

      const history = historyRef.current.slice(-HISTORY_TURNS);
      const grounded = buildGroundedRequest(request, retrieval);

      try {
        const response = await sendAgentMessage(grounded, history);
        const elapsedMs = Math.round(performance.now() - startedAt);

        setStages((current) =>
          current.map((stage) =>
            stage.id === 'synthesise'
              ? { ...stage, status: 'done', detail: `${elapsedMs}ms · ${response.source ?? 'reply'}` }
              : stage.id === 'verify'
                ? { ...stage, status: 'active', detail: 'checking against corpus' }
                : stage,
          ),
        );

        await sleep(520);

        const verdict = verify(response.reply, request, retrieval.intent);
        historyRef.current = [...history, { role: 'user', text: request }, { role: 'model', text: response.reply }];

        setStages((current) =>
          current.map((stage) =>
            stage.id === 'verify'
              ? { ...stage, status: 'done', detail: verdict.verdict.toLowerCase() }
              : stage,
          ),
        );

        setMissions((current) =>
          current.map((mission) =>
            mission.id === id
              ? {
                  ...mission,
                  status: 'done',
                  answer: response.reply,
                  verification: verdict,
                  elapsedMs,
                  source: response.source,
                }
              : mission,
          ),
        );
        setRevealing(true);
      } catch (cause) {
        const message = cause instanceof Error ? cause.message : 'The agent could not respond.';
        setStages((current) =>
          current.map((stage) =>
            stage.id === 'synthesise'
              ? { ...stage, status: 'done', detail: 'failed' }
              : stage.id === 'verify'
                ? { ...stage, status: 'done', detail: 'skipped' }
                : stage,
          ),
        );
        setMissions((current) =>
          current.map((mission) =>
            mission.id === id ? { ...mission, status: 'error', error: message } : mission,
          ),
        );
      } finally {
        setBusy(false);
      }
    },
    [busy],
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim() || busy) return;
    void runMission(draft);
  };

  const retry = () => {
    const failed = [...missions].reverse().find((mission) => mission.status === 'error');
    if (failed) void runMission(failed.request);
  };

  const backendLabel = health === null ? 'CHECKING' : health.online ? 'EDGE LIVE' : 'LOCAL FALLBACK';
  const backendTone = health?.online ? 'text-[#c7a76b]' : health === null ? 'text-[#8b867c]' : 'text-[#e08b63]';

  return (
    <section className="border border-white/15 bg-[#0a0c0f]" aria-label="OMARELIMARATH super agent console">
      {/* console chrome */}
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/12 bg-[#080a0c] px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2.5">
          <Terminal size={13} className="text-[#c7a76b]" aria-hidden="true" />
          <span className="font-mono text-[9px] tracking-[.2em] text-[#e6e1d5]">AGENT DESK</span>
          <span className="hidden h-3 w-px bg-white/20 sm:block" />
          <span className="hidden font-mono text-[9px] tracking-[.16em] text-[#8b867c] sm:block">
            OMARELIMARATH / SESSION {String(missionId.current).padStart(2, '0')}
          </span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[9px] tracking-[.16em]">
          <span className={'flex items-center gap-1.5 ' + backendTone}>
            <span
              aria-hidden="true"
              className={
                'h-1.5 w-1.5 ' +
                (health?.online ? 'animate-pulse bg-[#c7a76b]' : health === null ? 'bg-[#8b867c]' : 'bg-[#e08b63]')
              }
            />
            {backendLabel}
          </span>
          <span className="hidden text-[#8b867c] md:inline">{health?.model ?? 'GLM-4.7-FLASH'}</span>
        </div>
      </header>

      <div className="grid lg:grid-cols-[228px_minmax(0,1fr)]">
        {/* rail */}
        <aside className="border-b border-white/12 bg-[#080a0c] lg:border-b-0 lg:border-r">
          <div className="border-b border-white/10 px-4 py-3">
            <p className="font-mono text-[9px] tracking-[.2em] text-[#8b867c]">MISSION QUEUE</p>
          </div>
          <ol className="max-h-[132px] space-y-px overflow-y-auto px-3 py-3 lg:max-h-[420px]">
            {missions.length === 0 ? (
              <li className="px-1 py-2 text-[11px] leading-5 text-[#6f6b63]">No missions run yet.</li>
            ) : (
              missions.map((mission, index) => (
                <li key={mission.id} className="flex items-start gap-2.5 border-l-2 border-transparent px-1 py-1.5">
                  <span className="mt-0.5 font-mono text-[9px] text-[#8b867c]">{String(index + 1).padStart(2, '0')}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] text-[#c6c2b9]">{mission.request}</span>
                    <span
                      className={
                        'mt-0.5 block font-mono text-[8px] tracking-[.14em] ' +
                        (mission.status === 'running'
                          ? 'text-[#c7a76b]'
                          : mission.status === 'done'
                            ? 'text-[#7f7a71]'
                            : 'text-[#e08b63]')
                      }
                    >
                      {mission.status === 'running'
                        ? 'RUNNING'
                        : mission.status === 'done'
                          ? mission.verification?.verdict ?? 'DONE'
                          : 'FAILED'}
                    </span>
                  </span>
                </li>
              ))
            )}
          </ol>

          <div className="border-t border-white/10 px-4 py-3">
            <p className="font-mono text-[9px] tracking-[.2em] text-[#8b867c]">KNOWN GROUNDS</p>
            {knownGrounds.length === 0 ? (
              <p className="mt-2 text-[11px] leading-5 text-[#6f6b63]">Grounds appear here after the first retrieval.</p>
            ) : (
              <ul className="mt-2 space-y-1.5">
                {knownGrounds.map((entry) => (
                  <li key={entry.id} className="border-l border-[#c7a76b]/40 pl-2.5">
                    <p className="text-[10px] leading-4 text-[#d6d2c9]">{entry.label}</p>
                    <p className="font-mono text-[8px] tracking-[.14em] text-[#8b867c]">{entry.domain}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>

        {/* stream */}
        <div className="min-w-0">
          <div
            ref={streamRef}
            role="log"
            aria-live="polite"
            aria-label="Agent mission log"
            className="max-h-[560px] min-h-[300px] space-y-5 overflow-y-auto px-4 py-5 sm:px-5"
          >
            {missions.length === 0 ? (
              <div className="flex h-full min-h-[260px] flex-col justify-center border border-dashed border-white/12 px-5 py-8">
                <p className="font-mono text-[9px] tracking-[.2em] text-[#c7a76b]">DESK OPEN</p>
                <h3 className="mt-3 font-serif text-2xl leading-tight text-[#f2efe8] sm:text-3xl">
                  Give it a mission and it works the problem in front of you.
                </h3>
                <p className="mt-3 max-w-xl text-[12px] leading-6 text-[#a8a49b]">
                  The desk reads approved knowledge, classifies the request, builds a sequence, answers from that
                  knowledge only, and checks its own answer before handing it back.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {QUICK_MISSIONS.map((mission) => (
                    <button
                      key={mission}
                      type="button"
                      onClick={() => void runMission(mission)}
                      className="group flex items-center gap-2 border border-white/18 px-3 py-2 text-left text-[11px] leading-4 text-[#c6c2b9] transition hover:border-[#c7a76b]/70 hover:text-[#efece4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a76b]"
                    >
                      <CornerDownLeft size={11} className="shrink-0 text-[#c7a76b]" aria-hidden="true" />
                      {mission}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              missions.map((mission, index) => {
                const isLatest = index === missions.length - 1;
                const reveal = isLatest && revealing && mission.status === 'done';
                return (
                  <div key={mission.id} className="space-y-2">
                    <p className="flex items-center gap-2 pl-1 text-[11px] text-[#8b867c]">
                      <span className="font-mono text-[9px] tracking-[.16em] text-[#c7a76b]">IN</span>
                      <span className="min-w-0 flex-1 truncate text-[#b5b1a8]">{mission.request}</span>
                    </p>
                    {mission.status === 'error' ? (
                      <div role="alert" className="border border-[#c96b4a]/45 bg-[#120d0b] px-4 py-3">
                        <p className="flex items-center gap-2 font-mono text-[9px] tracking-[.16em] text-[#e08b63]">
                          <AlertTriangle size={12} aria-hidden="true" /> MISSION FAILED
                        </p>
                        <p className="mt-1.5 text-[11px] leading-5 text-[#c6c2b9]">{mission.error}</p>
                        <button
                          type="button"
                          onClick={retry}
                          className="mt-2.5 inline-flex items-center gap-2 border border-white/25 px-3 py-1.5 font-mono text-[9px] tracking-[.14em] text-[#e8e4da] transition hover:border-[#c7a76b] hover:text-[#c7a76b]"
                        >
                          <RotateCcw size={11} aria-hidden="true" /> RE-RUN MISSION
                        </button>
                      </div>
                    ) : mission.answer ? (
                      <Dossier
                        request={mission.request}
                        intent={mission.retrieval.intent}
                        answer={mission.answer}
                        plan={mission.plan}
                        domains={mission.retrieval.domains}
                        verification={mission.verification ?? { verdict: 'GROUNDED', flags: [], notes: [] }}
                        elapsedMs={mission.elapsedMs ?? 0}
                        source={mission.source}
                        reveal={reveal}
                        onRevealComplete={() => setRevealing(false)}
                      />
                    ) : (
                      <div className="border border-white/12 bg-[#0c0e11] px-4 py-3">
                        <p className="font-mono text-[9px] tracking-[.16em] text-[#c7a76b]">WORKING</p>
                        <p className="mt-1.5 text-[11px] leading-5 text-[#8b867c]">
                          Retrieving approved knowledge and assembling the sequence.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {stages.length ? <Trace stages={stages} /> : null}

          {/* command bar */}
          <form onSubmit={handleSubmit} className="border-t border-white/12 bg-[#080a0c] p-3 sm:p-4">
            {isOutOfScope(draft) ? (
              <p className="mb-2 flex items-center gap-2 border border-[#c7a76b]/40 bg-[#c7a76b]/8 px-3 py-2 font-mono text-[9px] leading-4 tracking-[.1em] text-[#d7bb84]">
                <AlertTriangle size={11} aria-hidden="true" /> OUTSIDE THE PUBLISHED CAPABILITY — THE DESK WILL PREPARE, NOT EXECUTE.
              </p>
            ) : null}
            <div className="flex items-center gap-2">
              <label htmlFor="agent-command" className="sr-only">
                Give the agent desk a mission
              </label>
              <input
                id="agent-command"
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={MAX_LENGTH}
                disabled={busy}
                placeholder="Give the agent desk a mission…"
                className="min-w-0 flex-1 border border-white/15 bg-[#0c0e11] px-3 py-2.5 text-[13px] text-[#f2f0eb] outline-none transition placeholder:text-[#6f6b63] focus-visible:border-[#c7a76b] disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={busy || !draft.trim()}
                aria-label="Send mission to the agent desk"
                className="grid h-10 w-10 shrink-0 place-items-center border border-[#c7a76b] bg-[#c7a76b] text-[#17140e] transition hover:bg-[#d7bb84] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2f0eb] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#c7a76b]"
              >
                <Send size={15} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2.5 text-[10px] leading-4 text-[#77736b]">
              The desk prepares; it never sends, spends, deploys or changes anything. Every answer is checked against
              the published record before it reaches you.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
