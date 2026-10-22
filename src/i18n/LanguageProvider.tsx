import { useEffect, useState } from 'react';
import { LanguageContext, type Lang } from './lang';

// La web siempre abre en español; la elección del visitante no se guarda entre visitas
export default function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('es');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}
