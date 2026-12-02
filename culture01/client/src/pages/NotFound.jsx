import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';

export default function NotFound() {
  const { t, path } = useI18n();
  return (
    <section className="section center">
      <div className="wrap wrap--narrow">
        <p className="big-404">404</p>
        <h1>{t('common.notFound')}</h1>
        <Link to={path()} className="btn btn--night">{t('common.goHome')}</Link>
      </div>
    </section>
  );
}
