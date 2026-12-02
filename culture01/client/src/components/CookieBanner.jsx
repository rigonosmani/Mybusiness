import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';

const read = () => { try { return localStorage.getItem('cookie-consent'); } catch { return 'n/a'; } };

export default function CookieBanner() {
  const { t } = useI18n();
  const [choice, setChoice] = useState(read);
  if (choice) return null;
  const save = (v) => { try { localStorage.setItem('cookie-consent', v); } catch { /* ignore */ } setChoice(v); };
  return (
    <div className="cookie" role="dialog" aria-live="polite" aria-label="Cookies">
      <p>{t('cookie.text')}</p>
      <div>
        <button type="button" className="btn btn--ghost-light btn--sm" onClick={() => save('denied')}>{t('cookie.deny')}</button>
        <button type="button" className="btn btn--gold btn--sm" onClick={() => save('accepted')}>{t('cookie.accept')}</button>
      </div>
    </div>
  );
}
