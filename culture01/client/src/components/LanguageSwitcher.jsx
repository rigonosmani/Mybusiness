import { useLocation, useNavigate } from 'react-router-dom';
import { LANGS } from '../i18n/translations.js';
import { useI18n } from '../i18n/I18nContext.jsx';

export default function LanguageSwitcher() {
  const { lang } = useI18n();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();

  const change = (code) => {
    try { localStorage.setItem('lang', code); } catch { /* private mode */ }
    navigate(pathname.replace(/^\/[a-z]{2}(?=\/|$)/, `/${code}`) + search);
  };

  return (
    <label className="lang-switch">
      <span className="sr-only">Language</span>
      <select value={lang} onChange={(e) => change(e.target.value)}>
        {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label} · {l.name}</option>)}
      </select>
    </label>
  );
}
