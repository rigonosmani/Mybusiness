import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  const { t, path } = useI18n();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo light />
          <p className="footer__tagline">{t('footer.tagline')}</p>
        </div>
        <div>
          <h4>{t('footer.explore')}</h4>
          <Link to={path('harta')}>{t('nav.map')}</Link>
          <Link to={path('vendet')}>{t('nav.places')}</Link>
          <Link to={path('ngjarjet')}>{t('nav.events')}</Link>
          <Link to={path('projekti')}>{t('nav.project')}</Link>
        </div>
        <div>
          <h4>{t('footer.legal')}</h4>
          <Link to={path('privatesia')}>{t('footer.privacy')}</Link>
          <Link to={path('kontakt')}>{t('nav.contact')}</Link>
        </div>
      </div>
      <div className="container footer__bottom">
        © {new Date().getFullYear()} Besart Vllahinja B.I · {t('footer.rights')}
      </div>
    </footer>
  );
}
