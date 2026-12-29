import type { ReactNode } from 'react';

const ON = {
  surface: { off: 'border-line-strong bg-surface', knob: 'bg-line-strong', on: 'border-accent bg-accent', knobOn: 'bg-on-accent' },
  deep: { off: 'border-on-deep-soft bg-transparent', knob: 'bg-on-deep-soft', on: 'border-spark bg-spark', knobOn: 'bg-on-spark' },
} as const;

/** On or off, at once. The label says what is on, never "on/off". */
export function Switch({ checked, onChange, children, on = 'surface', className = '' }: { checked: boolean; onChange: (checked: boolean) => void; children: ReactNode; on?: keyof typeof ON; className?: string }) {
  const look = ON[on];
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={`inline-flex min-h-11 items-center gap-3 rounded-control text-sm font-semibold ${className}`}>
      <span aria-hidden className={`relative h-6 w-11 shrink-0 rounded-full border-2 transition-colors duration-150 ${checked ? look.on : look.off}`}>
        <span className={`absolute top-0.5 left-0.5 size-4 rounded-full transition-[transform,background-color] duration-150 ease-settle ${checked ? `translate-x-5 ${look.knobOn}` : look.knob}`} />
      </span>
      {children}
    </button>
  );
}
