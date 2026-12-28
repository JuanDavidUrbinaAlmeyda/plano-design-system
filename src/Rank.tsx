import type { ReactNode } from 'react';

export interface RankItem {
  id: string;
  label: ReactNode;
  value: number;
  /** The value as it is read. */
  shown: string;
  note?: ReactNode;
}

/** A list with bars, the longest first. With `onPick`, each row is a switch that filters the page, and the rest step back. */
export function RankBars({ items, label, picked, onPick, target }: { items: RankItem[]; label: string; picked?: string | undefined; onPick?: (id: string) => void; target?: number | undefined }) {
  const top = Math.max(...items.map((i) => i.value), target ?? 0) || 1;
  return (
    <ul aria-label={label} className="-mx-2">
      {items.map((i) => {
        const quiet = picked !== undefined && picked !== i.id;
        const row = (
          <>
            <span className="flex items-baseline justify-between gap-4 text-sm">
              <span className="min-w-0 truncate font-semibold">{i.label}</span>
              <span className="figures font-semibold">{i.shown}</span>
            </span>
            <span aria-hidden className="relative mt-2 block h-2.5 rounded-r-[4px] bg-line/60">
              <span className={`absolute inset-y-0 left-0 rounded-r-[4px] transition-[width,background-color] duration-500 ease-settle ${quiet ? 'bg-accent/35' : 'bg-accent'}`} style={{ width: `${(Math.max(0, i.value) / top) * 100}%` }} />
              {target !== undefined && <span className="absolute -inset-y-1 w-0.5 bg-ink" style={{ left: `${(target / top) * 100}%` }} />}
            </span>
            {i.note && <span className="mt-1.5 block text-xs text-ink-soft">{i.note}</span>}
          </>
        );
        return (
          <li key={i.id}>
            {onPick ? (
              <button type="button" aria-pressed={picked === i.id} onClick={() => onPick(i.id)} className={`block w-full rounded-control px-2 py-2.5 text-left transition-colors duration-150 hover:bg-accent-wash ${picked === i.id ? 'bg-accent-wash' : ''}`}>
                {row}
              </button>
            ) : (
              <span className="block px-2 py-2.5">{row}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The shape of a series, next to its figure. The figure and the table carry the values. */
export function Sparkline({ values, target, className = '' }: { values: (number | null)[]; target?: number | null | undefined; className?: string }) {
  const known = values.filter((v): v is number => v !== null);
  if (known.length < 2) return null;
  const all = target == null ? known : [...known, target];
  const low = Math.min(...all);
  const span = Math.max(...all) - low || 1;
  const y = (v: number) => 34 - ((v - low) / span) * 28;
  const points = values.flatMap((v, i) => (v === null ? [] : [[(i / (values.length - 1)) * 116 + 2, y(v)] as const]));
  const [x, end] = points.at(-1)!;
  return (
    <svg aria-hidden viewBox="0 0 122 40" className={className} fill="none">
      {target != null && <path d={`M0 ${y(target)}H122`} strokeDasharray="6 4" className="stroke-ink-soft" strokeWidth="1" />}
      <polyline points={points.map((p) => p.join(',')).join(' ')} className="stroke-accent" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x} cy={end} r="4" className="fill-accent stroke-surface" strokeWidth="2" />
    </svg>
  );
}
