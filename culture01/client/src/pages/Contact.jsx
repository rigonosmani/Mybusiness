import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext.jsx';
import { api } from '../lib/api.js';

const empty = { name: '', email: '', subject: '', message: '', website: '' };

export default function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrors({});
    try {
      await api('/contact', { method: 'POST', body: form });
      setStatus('done');
      setForm(empty);
    } catch (err) {
      setErrors(err.details || {});
      setStatus('error');
    }
  };

  return (
    <>
      <section className="pagehead">
        <div className="wrap wrap--narrow">
          <h1>{t('contact.title')}</h1>
          <p className="lead">{t('contact.text')}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap wrap--narrow">
          {status === 'done' ? (
            <div className="status status--ok">{t('contact.success')}</div>
          ) : (
            <form className="form" onSubmit={submit} noValidate>
              <div className="form__row">
                <label htmlFor="c-name">{t('contact.name')}
                  <input id="c-name" required minLength={2} value={form.name} onChange={set('name')} />
                  {errors.name && <span className="form-error">{errors.name[0]}</span>}
                </label>
                <label htmlFor="c-email">{t('contact.email')}
                  <input id="c-email" type="email" required value={form.email} onChange={set('email')} />
                  {errors.email && <span className="form-error">{errors.email[0]}</span>}
                </label>
              </div>
              <label htmlFor="c-subject">{t('contact.subject')}
                <input id="c-subject" value={form.subject} onChange={set('subject')} />
              </label>
              <label htmlFor="c-message">{t('contact.message')}
                <textarea id="c-message" required rows={6} value={form.message} onChange={set('message')} />
                {errors.message && <span className="form-error">{errors.message[0]}</span>}
              </label>
              {/* honeypot */}
              <input className="hp" tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} aria-hidden="true" />
              {status === 'error' && !Object.keys(errors).length && <p className="form-error">{t('common.error')}</p>}
              <button className="btn btn--night btn--lg" disabled={status === 'sending'}>
                {status === 'sending' ? t('contact.sending') : t('contact.send')}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
