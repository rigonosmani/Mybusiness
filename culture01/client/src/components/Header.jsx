import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import Logo from './Logo.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';

export default function Header() {
  const { t, path } = useI18n();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const links = [
    ['', 'nav.home', true], ['harta', 'nav.map'], ['vendet', 'nav.places'],
    ['ngjarjet', 'nav.events'], ['projekti', 'nav.project'], ['kontakt', 'nav.contact'],
  ];

  return (
    <header className="header">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="container header__inner">
        <Link to={path()} aria-label="Culture01"><Logo /></Link>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {links.map(([to, key, end]) => (
            <NavLink key={key} to={path(to)} end={end}>{t(key)}</NavLink>
          ))}
        </nav>
        <div className="header__actions">
          <LanguageSwitcher />
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
