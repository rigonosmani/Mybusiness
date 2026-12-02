import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { api } from '../lib/api.js';
import Icon from './Icon.jsx';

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
      <div className="wrap newsletter__inner">
        <div>
          <span className="mono kicker">{t('home.newsletterKicker')}</span>
          <h2>{t('home.newsletterTitle')}</h2>
          <p>{t('home.newsletterText')}</p>
        </div>
        {state === 'done' ? (
          <p className="newsletter__ok">{t('contact.subscribed')}</p>
        ) : (
          <form onSubmit={submit} className="newsletter__form">
            <label htmlFor="nl-email" className="sr-only">{t('contact.email')}</label>
            <input id="nl-email" type="email" required placeholder="emri@shembull.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn btn--night" disabled={state === 'sending'}>{t('contact.subscribe')} <Icon name="arrow" size={18} /></button>
            {state === 'error' && <span className="form-error">{t('common.error')}</span>}
          </form>
        )}
      </div>
    </section>
  );
}
