import { Minus, Plus } from 'lucide-react';

const button = 'grid size-12 shrink-0 place-items-center rounded-control border border-line-strong bg-surface text-accent transition-colors duration-150 enabled:hover:border-accent enabled:hover:bg-accent-wash disabled:cursor-not-allowed disabled:border-line disabled:text-line-strong';

/** An amount that changes in fixed steps, with targets big enough for a thumb. */
export function Stepper({ label, value, shown, step = 1, min = 0, max = Infinity, less, more, onChange }: { label: string; value: number; shown: string; step?: number; min?: number; max?: number; less: string; more: string; onChange: (value: number) => void }) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1">
      <button type="button" aria-label={less} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))} className={button}>
        <Minus size={18} aria-hidden />
      </button>
      <output aria-live="polite" className={`figures w-16 text-center text-lg font-semibold ${value === 0 ? 'text-ink-soft' : ''}`}>
        {shown}
      </output>
      <button type="button" aria-label={more} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))} className={button}>
        <Plus size={18} aria-hidden />
      </button>
    </div>
  );
}
