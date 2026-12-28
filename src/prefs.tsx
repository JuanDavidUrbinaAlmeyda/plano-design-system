import { Moon, Sun } from 'lucide-react';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { WORDS, type Language } from './words.ts';

export type Mode = 'light' | 'dark';

const LANGUAGES: Language[] = ['en', 'es'];

/** The person's last choice, and before that whatever their browser says. Storage can be blocked, so it may only last one visit. */
function remembered<T extends string>(key: string, allowed: readonly T[], fallback: () => T): T {
  try {
    const saved = localStorage.getItem(key) as T | null;
    if (saved && allowed.includes(saved)) return saved;
  } catch {}
  return fallback();
}
function remember(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

const off = { available: false, language: 'en' as Language, mode: 'light' as Mode, setLanguage: (_: Language) => {}, setMode: (_: Mode) => {}, words: WORDS.en };
const Prefs = createContext(off);

/** Language and color mode. An app without this provider stays in English and light, and shows no switches. */
export function PrefsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(() => remembered('plano-language', LANGUAGES, () => (navigator.language.startsWith('es') ? 'es' : 'en')));
  const [mode, setMode] = useState(() => remembered<Mode>('plano-mode', ['light', 'dark'], () => (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')));
  document.documentElement.lang = language;
  document.documentElement.dataset.mode = mode;
  useEffect(() => {
    const cover = getComputedStyle(document.documentElement).getPropertyValue('--color-deep').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', cover);
  }, [mode]);
  const value = useMemo(
    () => ({
      available: true,
      language,
      mode,
      words: WORDS[language],
      setLanguage: (next: Language) => (remember('plano-language', next), setLanguage(next)),
      setMode: (next: Mode) => (remember('plano-mode', next), setMode(next)),
    }),
    [language, mode],
  );
  return <Prefs.Provider value={value}>{children}</Prefs.Provider>;
}

export const usePrefs = () => useContext(Prefs);

const ON = {
  deep: { group: 'border-deep-line', idle: 'text-on-deep-soft hover:text-on-deep', active: 'bg-deep-raised text-on-deep' },
  surface: { group: 'border-line', idle: 'text-ink-soft hover:text-ink', active: 'bg-accent-wash text-accent-strong' },
} as const;

/** The two switches: EN or ES, and light or dark. */
export function PrefsBar({ on = 'surface', className = '' }: { on?: keyof typeof ON; className?: string }) {
  const { language, mode, setLanguage, setMode, words } = usePrefs();
  const look = ON[on];
  const Icon = mode === 'dark' ? Sun : Moon;
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div role="group" aria-label={words.language} className={`flex rounded-control border p-0.5 ${look.group}`}>
        {LANGUAGES.map((l) => (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={l === language}
            aria-label={l === 'en' ? 'EN, English' : 'ES, Español'}
            onClick={() => setLanguage(l)}
            className={`h-8 min-w-9 rounded-[6px] text-xs font-semibold transition-colors duration-150 ${l === language ? look.active : look.idle}`}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        type="button"
        aria-pressed={mode === 'dark'}
        aria-label={words.darkMode}
        title={words.darkMode}
        onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
        className={`grid size-9 place-items-center rounded-control border transition-colors duration-150 ${look.group} ${look.idle}`}
      >
        <Icon size={16} aria-hidden />
      </button>
    </div>
  );
}
