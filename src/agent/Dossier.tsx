import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import type { Intent, Verification } from './knowledge';
import { intentLabel } from './knowledge';

export type DossierProps = {
  request: string;
  intent: Intent;
  answer: string;
  plan: string[];
  domains: string[];
  verification: Verification;
  elapsedMs: number;
  source?: string;
  reveal?: boolean;
  onRevealComplete?: () => void;
};

/** Renders inline markdown emphasis the model returns, without a markdown library. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*\n]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={index} className="font-semibold tracking-[.04em] text-[#f0e5cf]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

/** Renders the agent's answer body: paragraphs, bullet lines and numbered lines. */
function AnswerBody({ text, reveal, onRevealComplete }: { text: string; reveal: boolean; onRevealComplete?: () => void }) {
  const [shown, setShown] = useState(reveal ? '' : text);
  const completeRef = useRef(onRevealComplete);
  completeRef.current = onRevealComplete;

  useEffect(() => {
    if (!reveal) {
      setShown(text);
      return;
    }
    setShown('');
    let index = 0;
    const step = Math.max(2, Math.round(text.length / 70));
    const timer = window.setInterval(() => {
      index = Math.min(text.length, index + step);
      setShown(text.slice(0, index));
      if (index >= text.length) {
        window.clearInterval(timer);
        completeRef.current?.();
      }
    }, 26);
    return () => window.clearInterval(timer);
  }, [text, reveal]);

  const blocks = shown.split(/\n{2,}/).map((block) => block.trim()).filter(Boolean);

  return (
    <div className="space-y-3">
      {blocks.map((block, index) => {
        const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
        const isList = lines.length > 0 && lines.every((line) => /^([-•*]|\d+[.)])\s+/.test(line));

        if (isList) {
          return (
            <ul key={index} className="space-y-1.5">
              {lines.map((line, lineIndex) => (
                <li key={lineIndex} className="flex gap-2.5 text-[13px] leading-6 text-[#d9d5cb]">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-[#c7a76b]" aria-hidden="true" />
                  <span>
                    <RichText text={line.replace(/^([-•*]|\d+[.)])\s+/, '')} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} className="whitespace-pre-wrap text-[13px] leading-6 text-[#d9d5cb]">
            <RichText text={block} />
          </p>
        );
      })}
    </div>
  );
}

/**
 * The dossier is the agent's report for a single mission: the objective it
 * was given, the grounded findings, the sequence it worked through and the
 * verification verdict on its own answer.
 */
export default function Dossier({
  request,
  intent,
  answer,
  plan,
  domains,
  verification,
  elapsedMs,
  source,
  reveal = false,
  onRevealComplete,
}: DossierProps) {
  const verdictTone =
    verification.verdict === 'GROUNDED'
      ? { border: 'border-[#c7a76b]/45', text: 'text-[#d7bb84]', Icon: CheckCircle2 }
      : verification.verdict === 'BOUNDARY'
        ? { border: 'border-white/25', text: 'text-[#cfcabf]', Icon: ShieldAlert }
        : { border: 'border-[#c96b4a]/55', text: 'text-[#e08b63]', Icon: AlertTriangle };

  return (
    <article className="border border-white/15 bg-[#0c0e11]">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 bg-[#0a0c0f] px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 shrink-0 bg-[#c7a76b]" aria-hidden="true" />
          <span className="font-mono text-[9px] tracking-[.18em] text-[#c7a76b]">{intentLabel(intent)}</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[9px] text-[#8b867c]">
          <span>{elapsedMs}MS</span>
          {source ? <span className="hidden sm:inline">{source.toUpperCase()}</span> : null}
        </div>
      </header>

      <div className="space-y-5 px-4 py-4 sm:px-5">
        <section>
          <h4 className="font-mono text-[9px] tracking-[.18em] text-[#8b867c]">OBJECTIVE</h4>
          <p className="mt-1.5 text-[13px] leading-6 text-[#efece4]">{request}</p>
        </section>

        <section>
          <h4 className="font-mono text-[9px] tracking-[.18em] text-[#8b867c]">FINDINGS</h4>
          <div className="mt-1.5">
            <AnswerBody text={answer} reveal={reveal} onRevealComplete={onRevealComplete} />
            {reveal ? (
              <span className="mt-1 inline-block h-[13px] w-[6px] translate-y-[2px] bg-[#c7a76b] align-middle" aria-hidden="true" />
            ) : null}
          </div>
        </section>

        <section>
          <h4 className="font-mono text-[9px] tracking-[.18em] text-[#8b867c]">SEQUENCE WORKED</h4>
          <ol className="mt-2 grid gap-1.5 sm:grid-cols-2">
            {plan.map((step, index) => (
              <li key={step} className="flex gap-2.5 border border-white/10 bg-white/[.02] px-2.5 py-2">
                <span className="font-mono text-[9px] text-[#c7a76b]">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-[11px] leading-5 text-[#c6c2b9]">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className={'border p-3.5 ' + verdictTone.border}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-mono text-[9px] tracking-[.18em] text-[#8b867c]">VERIFICATION</h4>
            <span className={'flex items-center gap-1.5 font-mono text-[9px] tracking-[.16em] ' + verdictTone.text}>
              <verdictTone.Icon size={12} aria-hidden="true" />
              {verification.verdict}
            </span>
          </div>
          <ul className="mt-2.5 space-y-1.5">
            {verification.flags.map((flag) => (
              <li key={flag} className="flex gap-2 text-[11px] leading-5 text-[#e08b63]">
                <span aria-hidden="true">—</span>
                {flag}
              </li>
            ))}
            {verification.notes.map((note) => (
              <li key={note} className="flex gap-2 text-[11px] leading-5 text-[#b5b1a8]">
                <span aria-hidden="true">—</span>
                {note}
              </li>
            ))}
          </ul>
        </section>

        <footer className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/10 pt-3 font-mono text-[9px] tracking-[.12em] text-[#8b867c]">
          <span>GROUNDED ON</span>
          {domains.map((domain) => (
            <span key={domain} className="border border-white/15 px-1.5 py-0.5 text-[#b5b1a8]">
              {domain}
            </span>
          ))}
        </footer>
      </div>
    </article>
  );
}
