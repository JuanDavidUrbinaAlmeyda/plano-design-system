import type { Theme } from './sheets.ts';

export type Language = 'en' | 'es';

interface PlanoWords {
  skip: string;
  signOut: string;
  menu: string;
  sheet: string;
  of: string;
  number: string;
  revision: string;
  drawnBy: string;
  close: string;
  language: string;
  darkMode: string;
  sheets: Record<Theme, string>;
}

/** The few words Plano says by itself. Everything else comes from the app. */
export const WORDS: Record<Language, PlanoWords> = {
  en: {
    skip: 'Skip to content',
    signOut: 'Sign out',
    menu: 'Main',
    sheet: 'Sheet',
    of: 'of',
    number: 'No.',
    revision: 'Rev.',
    drawnBy: 'Drawn by',
    close: 'Close',
    language: 'Language',
    darkMode: 'Dark mode',
    sheets: { expenses: 'Travel expenses', indicators: 'Indicators', timesheets: 'Field timesheets', assistant: 'Voice assistant', portfolio: 'Portfolio' },
  },
  es: {
    skip: 'Ir al contenido',
    signOut: 'Salir',
    menu: 'Principal',
    sheet: 'Lámina',
    of: 'de',
    number: 'N.º',
    revision: 'Rev.',
    drawnBy: 'Dibujó',
    close: 'Cerrar',
    language: 'Idioma',
    darkMode: 'Modo oscuro',
    sheets: { expenses: 'Gastos de viaje', indicators: 'Indicadores', timesheets: 'Horas de campo', assistant: 'Asistente de voz', portfolio: 'Portafolio' },
  },
};
