import { createContext, useCallback, useContext, useMemo } from 'react';
import { DEFAULT_LANG, LANGS, translations } from './translations.js';

const I18nContext = createContext(null);

const lookup = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

export function I18nProvider({ lang, children }) {
  const current = LANGS.some((l) => l.code === lang) ? lang : DEFAULT_LANG;

  const t = useCallback(
    (key, vars) => {
      const s = lookup(translations[current], key) ?? lookup(translations.en, key) ?? lookup(translations.sq, key) ?? key;
      return vars && typeof s === 'string' ? s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : s;
    },
    [current],
  );

  // Teksti shumëgjuhësh nga databaza: {"sq": "...", "en": "..."}
  const tr = useCallback(
    (field) => {
      if (!field) return '';
      if (typeof field === 'string') return field;
      return field[current] || field.en || field.sq || Object.values(field)[0] || '';
    },
    [current],
  );

  const locale = LANGS.find((l) => l.code === current).locale;
  const path = useCallback((p = '') => `/${current}${p ? `/${p.replace(/^\//, '')}` : ''}`, [current]);

  const value = useMemo(() => ({ lang: current, locale, t, tr, path }), [current, locale, t, tr, path]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
