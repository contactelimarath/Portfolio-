import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, RotateCcw, Send, Sparkles } from 'lucide-react';
import { AIDEN_API_CHAT } from '../lib/aiden';

export type AidenMessage = { role: 'user' | 'model'; text: string };

const GREETING: AidenMessage = {
  role: 'model',
  text:
    "Welcome to Omar El Imarath's Digital Headquarters. I'm Aiden, the founder-configured AI operational assistant serving as Chief Operational Officer (Virtual). I support structured information and workflow assistance. Omar retains principal authority over decisions and external actions.",
};

const MAX_LENGTH = 4000;
const HISTORY_TURNS = 8;
const COUNTER_THRESHOLD = 3200;

/**
 * Aiden — founder-configured virtual executive office chat.
 *
 * Posts to the live Cloudflare Worker /api/chat contract:
 * { message, history: [{ role, text }] } -> { reply }.
 */
export default function AidenChat({ className = '' }: { className?: string }) {
  const [messages, setMessages] = useState<AidenMessage[]>([GREETING]);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [failedMessage, setFailedMessage] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  // Keep the transcript pinned to the newest message.
  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, pending]);

  // The site header dispatches this to hand focus to the input.
  useEffect(() => {
    const focusInput = () => inputRef.current?.focus({ preventScroll: true });
    window.addEventListener('aiden:focus', focusInput);
    return () => window.removeEventListener('aiden:focus', focusInput);
  }, []);

  const send = useCallback(
    async (raw: string, alreadySent: boolean) => {
      const message = raw.trim();
      if (!message || pending) return;

      const history = messages
        .filter((entry) => !(alreadySent && entry.role === 'user' && entry.text === message))
        .slice(-HISTORY_TURNS)
        .map(({ role, text }) => ({ role, text }));

      if (!alreadySent) setMessages((current) => [...current, { role: 'user', text: message }]);
      setDraft('');
      setError(null);
      setFailedMessage(null);
      setPending(true);

      try {
        const response = await fetch(AIDEN_API_CHAT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message, history }),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok) {
          const detail = data && typeof data.error === 'string' ? data.error : `Request failed (${response.status}).`;
          throw new Error(detail);
        }
        if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
          throw new Error('AIDEN returned an empty response. Please try again.');
        }
        setMessages((current) => [...current, { role: 'model', text: data.reply }]);
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : 'The assistant could not respond. Please try again.');
        setFailedMessage(message);
      } finally {
        setPending(false);
      }
    },
    [messages, pending]
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim() || pending) return;
    void send(draft, false);
  };

  const handleRetry = () => {
    if (!failedMessage || pending) return;
    void send(failedMessage, true);
  };

  const statusLabel = pending ? 'RESPONDING' : error ? 'CONNECTION LOST' : 'READY';

  return (
    <section className={'border border-white/20 bg-[#101216] ' + className} aria-label="Aiden Virtual Executive Office">
      <header className="flex items-center justify-between gap-3 border-b border-white/20 bg-[#0d0f12] px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-8 w-8 shrink-0 place-items-center border border-[#c7a76b]/50 text-[#c7a76b]" aria-hidden="true">
            <Sparkles size={15} />
          </span>
          <div className="min-w-0">
            <p className="font-serif text-sm leading-tight text-[#f2f0eb]">AIDEN</p>
            <p className="mt-1 text-[8px] tracking-[.14em] text-[#8e8a80]">CHIEF OPERATIONAL OFFICER (VIRTUAL)</p>
            <p className="mt-1 text-[7px] tracking-[.12em] text-[#c7a76b]">FOUNDER-CONFIGURED AI OPERATIONAL ASSISTANT</p>
          </div>
        </div>
        <p className="shrink-0 text-[9px] tracking-[.16em] text-[#c7a76b]">{statusLabel}</p>
      </header>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label="Conversation with AIDEN"
        className="h-[290px] space-y-3 overflow-y-auto px-4 py-4 sm:h-[350px]"
      >
        {messages.map((message, index) => (
          <div
            key={index}
            className={
              'max-w-[92%] border px-3 py-2.5 ' +
              (message.role === 'user'
                ? 'ml-auto border-[#c7a76b]/45 bg-[#c7a76b]/10'
                : 'border-white/20 bg-[#0d0f12]')
            }
          >
            <p className="sr-only">{message.role === 'user' ? 'You said:' : 'AIDEN said:'}</p>
            <p className="whitespace-pre-wrap break-words text-[13px] leading-6 text-[#dedbd3]">{message.text}</p>
          </div>
        ))}

        {pending && (
          <div role="status" className="flex items-center gap-2 border border-white/20 bg-[#0d0f12] px-3 py-2.5">
            <span className="flex items-center gap-1" aria-hidden="true">
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c7a76b]"
                  style={{ animationDelay: `${dot * 160}ms` }}
                />
              ))}
            </span>
            <span className="text-[11px] tracking-[.08em] text-[#a8a49b]">AIDEN IS RESPONDING</span>
          </div>
        )}
      </div>

      {error && (
        <div role="alert" className="border-t border-white/20 border-l-2 border-l-[#c7a76b] bg-[#0d0f12] px-4 py-3">
          <div className="flex items-start gap-3">
            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-[#c7a76b]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold tracking-[.16em] text-[#c7a76b]">CONNECTION ERROR — AIDEN DID NOT RESPOND</p>
              <p className="mt-1.5 break-words text-[11px] leading-5 text-[#c6c2b9]">{error}</p>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              disabled={pending}
              className="inline-flex shrink-0 items-center gap-2 border border-white/35 px-3 py-2 text-[9px] font-bold tracking-[.14em] text-[#e8e4da] transition hover:border-[#c7a76b] hover:text-[#c7a76b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a76b] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw size={13} aria-hidden="true" /> RETRY
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="border-t border-white/20 bg-[#0d0f12] p-3">
        {draft.length > COUNTER_THRESHOLD && (
          <p className="mb-2 text-right text-[10px] tracking-[.1em] text-[#c7a76b]">
            {draft.length.toLocaleString()} / {MAX_LENGTH.toLocaleString()} CHARACTERS
          </p>
        )}
        <div className="flex items-center gap-2">
          <label htmlFor="aiden-chat-input" className="sr-only">
            Message AIDEN
          </label>
          <input
            id="aiden-chat-input"
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={MAX_LENGTH}
            disabled={pending}
            placeholder="Ask Aiden about Omar, the projects or the headquarters…"
            className="min-w-0 flex-1 border border-white/20 bg-[#101216] px-3 py-2.5 text-[13px] text-[#f2f0eb] outline-none placeholder:text-[#6f6b63] focus-visible:border-[#c7a76b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a76b] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={pending || !draft.trim()}
            aria-label="Send message to AIDEN"
            className="grid h-10 w-10 shrink-0 place-items-center border border-[#c7a76b] bg-[#c7a76b] text-[#17140e] transition hover:bg-[#d7bb84] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2f0eb] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#c7a76b]"
          >
            <Send size={15} aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2.5 text-[10px] leading-4 text-[#77736b]">
          Aiden provides information, analysis and workflow drafts. Omar retains principal authority; external actions require founder approval and verified capability.
        </p>
      </form>
    </section>
  );
}
