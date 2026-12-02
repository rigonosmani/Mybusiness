import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { fmtCoord } from '../lib/geo.js';
import Logo from './Logo.jsx';

export default function Footer() {
  const { t, path } = useI18n();
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>{t('footer.tagline')}</p>
          <span className="mono">{fmtCoord(42.6629, 21.1655)}</span>
        </div>
        <nav aria-label={t('footer.explore')}>
          <h4>{t('footer.explore')}</h4>
          <Link to={path('harta')}>{t('nav.map')}</Link>
          <Link to={path('vendet')}>{t('nav.places')}</Link>
          <Link to={path('harta?tab=tours')}>{t('tours.title')}</Link>
          <Link to={path('ngjarjet')}>{t('nav.events')}</Link>
        </nav>
        <nav aria-label={t('footer.about')}>
          <h4>{t('footer.about')}</h4>
          <Link to={path('projekti')}>{t('nav.project')}</Link>
          <Link to={path('kontakt')}>{t('nav.contact')}</Link>
          <Link to={path('privatesia')}>{t('footer.privacy')}</Link>
        </nav>
      </div>
      <div className="wrap footer__bottom">
        <span>© {new Date().getFullYear()} Besart Vllahinja B.I. · {t('footer.rights')}</span>
        <span>{t('footer.osm')} © OpenStreetMap contributors</span>
      </div>
    </footer>
  );
}
