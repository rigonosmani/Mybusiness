import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';

export default function Header() {
  const { t, path } = useI18n();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const links = [
    ['harta', 'nav.map'], ['vendet', 'nav.places'], ['ngjarjet', 'nav.events'], ['projekti', 'nav.project'], ['kontakt', 'nav.contact'],
  ];

  return (
    <header className="header">
      <a href="#main" className="skip-link">{t('common.skip')}</a>
      <div className="header__inner">
        <Link to={path()} aria-label="culture01" className="header__logo"><Logo /></Link>
        <nav id="main-nav" className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map(([to, key]) => <NavLink key={key} to={path(to)}>{t(key)}</NavLink>)}
        </nav>
        <div className="header__actions">
          <LanguageSwitcher />
          <Link to={path('harta')} className="btn btn--gold btn--sm header__cta"><Icon name="map" size={16} /> {t('nav.openMap')}</Link>
          <button type="button" className="burger" aria-label={t('common.menu')} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </header>
  );
}
