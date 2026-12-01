import { useI18n } from '../i18n/I18nContext.jsx';
import { useFetch } from '../lib/useFetch.js';

export default function Project() {
  const { t, tr } = useI18n();
  const partners = useFetch('/partners');
  return (
    <>
      <section className="page-head">
        <div className="container narrow">
          <span className="eyebrow">Besart Vllahinja B.I.</span>
          <h1>{t('project.title')}</h1>
          <p className="lead">{t('project.lead')}</p>
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <p>{t('project.p1')}</p>
          <p>{t('project.p2')}</p>
          <h2>{t('project.goals')}</h2>
          <ul className="goals">
            {['g1', 'g2', 'g3', 'g4'].map((g, i) => <li key={g}><span>0{i + 1}</span>{t(`project.${g}`)}</li>)}
          </ul>
          <h2>{t('home.partners')}</h2>
          <dl className="facts">
            {partners.data?.map((p) => (
              <div key={p.id}>
                <dt>{tr(p.role)}</dt>
                <dd><a href={p.website} target="_blank" rel="noreferrer">{p.name}</a></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
