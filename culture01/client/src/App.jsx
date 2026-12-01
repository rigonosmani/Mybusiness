import { Navigate, Route, Routes } from 'react-router-dom';
import { DEFAULT_LANG, LANGS } from './i18n/translations.js';
import { I18nProvider } from './i18n/I18nContext.jsx';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Places from './pages/Places.jsx';
import PlaceDetail from './pages/PlaceDetail.jsx';
import MapPage from './pages/MapPage.jsx';
import Events from './pages/Events.jsx';
import EventDetail from './pages/EventDetail.jsx';
import Project from './pages/Project.jsx';
import Contact from './pages/Contact.jsx';
import Privacy from './pages/Privacy.jsx';
import NotFound from './pages/NotFound.jsx';
import Admin from './pages/Admin.jsx';

function preferredLang() {
  try {
    const saved = localStorage.getItem('lang');
    if (LANGS.some((l) => l.code === saved)) return saved;
  } catch { /* ignore */ }
  const nav = navigator.language?.slice(0, 2);
  return LANGS.some((l) => l.code === nav) ? nav : DEFAULT_LANG;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={`/${preferredLang()}`} replace />} />
      <Route path="/admin" element={<I18nProvider lang="sq"><Admin /></I18nProvider>} />
      <Route path="/:lang" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="harta" element={<MapPage />} />
        <Route path="vendet" element={<Places />} />
        <Route path="vendet/:slug" element={<PlaceDetail />} />
        <Route path="ngjarjet" element={<Events />} />
        <Route path="ngjarjet/:slug" element={<EventDetail />} />
        <Route path="projekti" element={<Project />} />
        <Route path="kontakt" element={<Contact />} />
        <Route path="privatesia" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
