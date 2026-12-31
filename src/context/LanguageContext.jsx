import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../data/translations';
import { expandedContent } from '../data/expandedContent';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('mpi_lang');
    return saved === 'en' ? 'en' : 'hi';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function toggleLanguage(nextLang) {
    const target = nextLang || (lang === 'en' ? 'hi' : 'en');
    setLang(target);
    localStorage.setItem('mpi_lang', target);
  }

  const mergedTranslations = {
    ...translations[lang],
    ...expandedContent[lang],
  };

  return (
    <LanguageContext.Provider
      value={{ lang, setLang: toggleLanguage, t: mergedTranslations }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
