import { useEffect } from 'react';
import { Navigate, Outlet, useLocation, useParams } from 'react-router-dom';
import { I18nProvider } from '../i18n/I18nContext.jsx';
import { LANGS, DEFAULT_LANG } from '../i18n/translations.js';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import CookieBanner from './CookieBanner.jsx';

export default function Layout() {
  const { lang } = useParams();
  const { pathname } = useLocation();

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  if (!LANGS.some((l) => l.code === lang)) {
    return <Navigate to={`/${DEFAULT_LANG}${pathname}`} replace />;
  }

  return (
    <I18nProvider lang={lang}>
      {import.meta.env.VITE_DEMO === 'true' && (
        <div className="demo-bar">Demo · tekstet, fotot dhe koordinatat janë nga culture01.net · ngjarjet janë shembuj</div>
      )}
      <Header />
      <main id="main"><Outlet /></main>
      <Footer />
      <CookieBanner />
    </I18nProvider>
  );
}
