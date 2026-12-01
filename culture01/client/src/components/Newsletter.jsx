import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { api } from '../lib/api.js';

export default function Newsletter() {
  const { t, lang } = useI18n();
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');

  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      await api('/subscribe', { method: 'POST', body: { email, lang } });
      setState('done');
    } catch {
      setState('error');
    }
  };

  return (
    <section className="newsletter">
      <div className="container newsletter__inner">
        <div>
          <h2>{t('home.newsletterTitle')}</h2>
          <p>{t('home.newsletterText')}</p>
        </div>
        {state === 'done' ? (
          <p className="newsletter__ok">✓ {t('contact.subscribed')}</p>
        ) : (
          <form onSubmit={submit} className="newsletter__form">
            <input type="email" required placeholder="email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-label={t('contact.email')} />
            <button className="btn" disabled={state === 'sending'}>{t('contact.subscribe')}</button>
            {state === 'error' && <span className="form-error">{t('common.error')}</span>}
          </form>
        )}
      </div>
    </section>
  );
}
