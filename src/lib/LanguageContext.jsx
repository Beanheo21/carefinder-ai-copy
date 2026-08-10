/**
 * Lightweight i18n — English/Spanish toggle for safety-critical content.
 * Not a full i18n framework: just a persisted language flag plus a `t()`
 * lookup against src/i18n/strings.js, and a helper to localize the
 * first-aid guide data. Scoped deliberately to the highest-stakes content
 * (emergency banners, 911 call guide, first-aid steps, safety disclaimer)
 * rather than the entire app.
 */
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { STRINGS } from '@/i18n/strings';

const STORAGE_KEY = 'careguide_language';
const LanguageContext = createContext(null);

function loadLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
  } catch { /* no-op */ }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(loadLanguage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch { /* no-op */ }
  }, [language]);

  const t = useCallback((key) => {
    const entry = STRINGS[key];
    if (!entry) return key;
    return entry[language] ?? entry.en ?? key;
  }, [language]);

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => (prev === 'en' ? 'es' : 'en'));
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
