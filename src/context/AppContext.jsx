import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from '../i18n';

const AppContext = createContext(null);

function readStored(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch (error) {
    return fallback;
  }
}

function writeStored(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    /* Preferences simply won't persist in this browser. */
  }
}

function updateMeta(selector, content) {
  const node = document.querySelector(selector);
  if (node) node.setAttribute('content', content);
}

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => (readStored('lang', 'ar') === 'en' ? 'en' : 'ar'));
  const [theme, setTheme] = useState(() => (readStored('theme', 'dark') === 'light' ? 'light' : 'dark'));
  const t = translations[lang];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    writeStored('lang', lang);
    document.title = t.meta.title;
    updateMeta('meta[name="description"]', t.meta.description);
    updateMeta('meta[property="og:title"]', t.meta.title);
    updateMeta('meta[property="og:description"]', t.meta.description);
    updateMeta('meta[property="og:locale"]', t.meta.ogLocale);
  }, [lang, t]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    writeStored('theme', theme);
    updateMeta('meta[name="theme-color"]', theme === 'dark' ? '#070b0e' : '#f2f0e8');
  }, [theme]);

  const value = useMemo(
    () => ({
      lang,
      theme,
      t,
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      toggleLang: () => setLang((current) => (current === 'ar' ? 'en' : 'ar')),
      toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    }),
    [lang, theme, t]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return context;
}
