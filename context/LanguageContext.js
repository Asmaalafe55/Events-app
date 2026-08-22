import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import en from '../locales/en.json';
import he from '../locales/he.json';
import ar from '../locales/ar.json';

const dictionaries = { en, he, ar };

export const LANGS = [
  { code: 'en', dir: 'ltr', native: 'English' },
  { code: 'he', dir: 'rtl', native: 'עברית' },
  { code: 'ar', dir: 'rtl', native: 'العربية' },
];

const LanguageContext = createContext(null);

const lookup = (dict, path) =>
  path.split('.').reduce((acc, key) => (acc && acc[key] != null ? acc[key] : null), dict);

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState('en');

  useEffect(() => {
    const saved = localStorage.getItem('events-lang');
    if (saved && dictionaries[saved]) {
      setLangState(saved);
    }
  }, []);

  const meta = LANGS.find((item) => item.code === lang) || LANGS[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    document.body.dir = meta.dir;
    localStorage.setItem('events-lang', lang);
  }, [lang, meta.dir]);

  const t = (key, vars = {}) => {
    const raw = lookup(dictionaries[lang], key) || lookup(dictionaries.en, key) || key;
    return Object.keys(vars).reduce(
      (text, name) => text.replaceAll(`{${name}}`, vars[name]),
      String(raw)
    );
  };

  const localize = (item, field) => {
    if (!item) return '';
    if (lang === 'he' && item[`${field}He`]) return item[`${field}He`];
    if (lang === 'ar' && item[`${field}Ar`]) return item[`${field}Ar`];
    return item[field] || '';
  };

  const value = useMemo(
    () => ({
      lang,
      dir: meta.dir,
      setLang: setLangState,
      t,
      localize,
      isRtl: meta.dir === 'rtl',
      dict: dictionaries[lang],
    }),
    [lang, meta.dir]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useI18n = () => useContext(LanguageContext) || {
  lang: 'en',
  dir: 'ltr',
  setLang: () => {},
  t: (key) => key,
  localize: (item, field) => item?.[field] || '',
  isRtl: false,
  dict: dictionaries.en,
};
