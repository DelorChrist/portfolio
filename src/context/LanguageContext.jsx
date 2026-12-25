import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'fr';
    const saved = window.localStorage.getItem('sb-portfolio-lang');
    return saved === 'en' || saved === 'fr' ? saved : 'fr';
  });

  useEffect(() => {
    window.localStorage.setItem('sb-portfolio-lang', lang);
    document.documentElement.lang = lang;
    document.title =
      lang === 'fr'
        ? 'Delor Christ | Développeur Full-Stack & Data / IA'
        : 'Delor Christ | Full-Stack & Data / AI Developer';
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'fr' ? 'en' : 'fr'));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
