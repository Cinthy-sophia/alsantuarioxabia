import { createContext, useContext } from 'react';

export type Lang = 'es' | 'en';

export type Localized = { es: string; en: string };

export const LanguageContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: 'es',
  setLang: () => {},
});

export const useLang = () => useContext(LanguageContext);
