import { Check, Loader2 } from 'lucide-react';

export type TraceStage = {
  id: string;
  label: string;
  detail: string;
  status: 'pending' | 'active' | 'done';
};

/**
 * The live execution strip under the console. Every stage maps to work the
 * agent actually performed on this mission — retrieval, planning, synthesis and
 * verification — not a decorative animation.
 */
export default function Trace({ stages }: { stages: TraceStage[] }) {
  return (
    <ol className="flex flex-wrap items-stretch gap-px border-t border-white/12 bg-white/5" aria-label="Agent execution trace">
      {stages.map((stage, index) => (
        <li
          key={stage.id}
          className={
            'min-w-0 flex-1 basis-[160px] px-3 py-2 transition-colors duration-300 ' +
            (stage.status === 'active'
              ? 'bg-[#c7a76b]/12'
              : stage.status === 'done'
                ? 'bg-[#0f1114]'
                : 'bg-[#0b0d10]')
          }
        >
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={
                'grid h-4 w-4 shrink-0 place-items-center border text-[8px] ' +
                (stage.status === 'done'
                  ? 'border-[#c7a76b] bg-[#c7a76b] text-[#0b0d10]'
                  : stage.status === 'active'
                    ? 'border-[#c7a76b] text-[#c7a76b]'
                    : 'border-white/20 text-white/35')
              }
            >
              {stage.status === 'done' ? (
                <Check size={10} strokeWidth={3} />
              ) : stage.status === 'active' ? (
                <Loader2 size={10} className="animate-spin" />
              ) : (
                <span className="font-mono">{String(index + 1).padStart(2, '0')}</span>
              )}
            </span>
            <span
              className={
                'truncate font-mono text-[9px] tracking-[.14em] ' +
                (stage.status === 'pending' ? 'text-white/35' : 'text-[#e6e1d5]')
              }
            >
              {stage.label}
            </span>
          </div>
          <p className="mt-1 truncate font-mono text-[9px] text-[#8b867c]">{stage.detail}</p>
        </li>
      ))}
    </ol>
  );
}
