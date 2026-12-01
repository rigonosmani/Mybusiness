import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase.js';
import { api } from '../lib/api.js';
import Logo from '../components/Logo.jsx';

const TYPES = ['ekspozite', 'teater', 'koncert', 'festival', 'film', 'tjeter'];
const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/ë/g, 'e').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const emptyEvent = { title_sq: '', title_en: '', desc_sq: '', desc_en: '', type: 'tjeter', starts_at: '', ends_at: '', place_id: '', venue_name: '', price: '', ticket_url: '', image_url: '' };

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setErr(error.message);
  };
  return (
    <form className="form admin-login" onSubmit={submit}>
      <Logo />
      <h1>Paneli i administrimit</h1>
      <label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></label>
      <label>Fjalëkalimi<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
      {err && <p className="form-error">{err}</p>}
      <button className="btn btn--block">Hyr</button>
    </form>
  );
}

export default function Admin() {
  const [session, setSession] = useState(null);
  const [tab, setTab] = useState('events');
  const [events, setEvents] = useState([]);
  const [places, setPlaces] = useState([]);
  const [messages, setMessages] = useState([]);
  const [form, setForm] = useState(emptyEvent);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  const token = session?.access_token;
  const load = useCallback(async () => {
    if (!token) return;
    try {
      const [e, p, m] = await Promise.all([
        api('/admin/events', { token }), api('/admin/places', { token }), api('/admin/messages', { token }),
      ]);
      setEvents(e); setPlaces(p); setMessages(m);
    } catch (err) { setMsg(err.message); }
  }, [token]);
  useEffect(() => { load(); }, [load]);

  if (!supabase) return <div className="container section"><p>Vendos VITE_SUPABASE_URL dhe VITE_SUPABASE_ANON_KEY në client/.env</p></div>;
  if (!session) return <div className="container section narrow"><Login /></div>;

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const iso = (v) => (v ? new Date(v).toISOString() : null);

  const createEvent = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      await api('/admin/events', {
        method: 'POST', token,
        body: {
          slug: `${slugify(form.title_sq)}-${form.starts_at.slice(0, 10)}`,
          title: { sq: form.title_sq, ...(form.title_en && { en: form.title_en }) },
          description: { sq: form.desc_sq, ...(form.desc_en && { en: form.desc_en }) },
          type: form.type,
          starts_at: iso(form.starts_at),
          ends_at: iso(form.ends_at),
          place_id: form.place_id || null,
          venue_name: form.venue_name || null,
          price: form.price || null,
          ticket_url: form.ticket_url || null,
          image_url: form.image_url || null,
        },
      });
      setForm(emptyEvent);
      setMsg('✓ Ngjarja u shtua');
      load();
    } catch (err) {
      setMsg(`${err.message} ${err.details ? JSON.stringify(err.details) : ''}`);
    }
  };

  const removeEvent = async (id) => {
    if (!window.confirm('Ta fshij këtë ngjarje?')) return;
    await api(`/admin/events/${id}`, { method: 'DELETE', token });
    load();
  };

  const togglePublished = async (kind, item) => {
    await api(`/admin/${kind}/${item.id}`, { method: 'PATCH', token, body: { published: !item.published } });
    load();
  };

  const markHandled = async (m) => {
    await api(`/admin/messages/${m.id}`, { method: 'PATCH', token, body: { handled: !m.handled } });
    load();
  };

  return (
    <div className="admin container section">
      <div className="admin__head">
        <Link to="/sq"><Logo /></Link>
        <div className="segmented">
          {[['events', 'Ngjarjet'], ['places', 'Vendet'], ['messages', `Mesazhet (${messages.filter((m) => !m.handled).length})`]].map(([k, l]) => (
            <button key={k} className={tab === k ? 'is-active' : ''} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>
        <button className="btn btn--ghost btn--sm" onClick={() => supabase.auth.signOut()}>Dil</button>
      </div>
      {msg && <p className="status">{msg}</p>}

      {tab === 'events' && (
        <div className="admin__cols">
          <form className="form card admin__form" onSubmit={createEvent}>
            <h2>Shto ngjarje</h2>
            <label>Titulli (SQ)<input required value={form.title_sq} onChange={set('title_sq')} /></label>
            <label>Titulli (EN)<input value={form.title_en} onChange={set('title_en')} /></label>
            <label>Përshkrimi (SQ)<textarea rows={3} value={form.desc_sq} onChange={set('desc_sq')} /></label>
            <label>Përshkrimi (EN)<textarea rows={3} value={form.desc_en} onChange={set('desc_en')} /></label>
            <div className="form__row">
              <label>Lloji<select value={form.type} onChange={set('type')}>{TYPES.map((x) => <option key={x}>{x}</option>)}</select></label>
              <label>Çmimi<input value={form.price} onChange={set('price')} placeholder="Falas / 5 €" /></label>
            </div>
            <div className="form__row">
              <label>Fillon<input type="datetime-local" required value={form.starts_at} onChange={set('starts_at')} /></label>
              <label>Mbaron<input type="datetime-local" value={form.ends_at} onChange={set('ends_at')} /></label>
            </div>
            <label>Vendi
              <select value={form.place_id} onChange={set('place_id')}>
                <option value="">— tjetër (shkruaje më poshtë) —</option>
                {places.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </label>
            {!form.place_id && <label>Emri i vendit<input value={form.venue_name} onChange={set('venue_name')} /></label>}
            <label>Linku i biletave<input type="url" value={form.ticket_url} onChange={set('ticket_url')} /></label>
            <label>URL e fotos<input type="url" value={form.image_url} onChange={set('image_url')} /></label>
            <button className="btn btn--block">Ruaj ngjarjen</button>
          </form>
          <table className="table">
            <thead><tr><th>Data</th><th>Titulli</th><th>Vendi</th><th /></tr></thead>
            <tbody>
              {events.map((e) => (
                <tr key={e.id} className={e.published ? '' : 'is-muted'}>
                  <td>{new Date(e.starts_at).toLocaleString('sq-AL')}</td>
                  <td>{e.title.sq}</td>
                  <td>{e.place?.name || e.venue_name}</td>
                  <td className="nowrap">
                    <button className="link-btn" onClick={() => togglePublished('events', e)}>{e.published ? 'Fshih' : 'Publiko'}</button>
                    {' · '}
                    <button className="link-btn danger" onClick={() => removeEvent(e.id)}>Fshij</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'places' && (
        <table className="table">
          <thead><tr><th>Emri</th><th>Kategoritë</th><th>Koordinatat</th><th /></tr></thead>
          <tbody>
            {places.map((p) => (
              <tr key={p.id} className={p.published ? '' : 'is-muted'}>
                <td><Link to={`/sq/vendet/${p.slug}`}>{p.name}</Link>{p.featured && ' ★'}</td>
                <td>{p.categories.map((c) => c.slug).join(', ')}</td>
                <td className="small">{p.lat?.toFixed(4)}, {p.lng?.toFixed(4)}</td>
                <td><button className="link-btn" onClick={() => togglePublished('places', p)}>{p.published ? 'Fshih' : 'Publiko'}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === 'messages' && (
        <div className="event-list">
          {messages.length === 0 && <p className="muted">Asnjë mesazh.</p>}
          {messages.map((m) => (
            <div key={m.id} className={`card message ${m.handled ? 'is-muted' : ''}`}>
              <div className="message__head">
                <strong>{m.name}</strong> · <a href={`mailto:${m.email}`}>{m.email}</a>
                <span className="muted small"> · {new Date(m.created_at).toLocaleString('sq-AL')}</span>
              </div>
              {m.subject && <h3>{m.subject}</h3>}
              <p>{m.message}</p>
              <button className="link-btn" onClick={() => markHandled(m)}>{m.handled ? 'Shëno si të pa trajtuar' : 'Shëno si të trajtuar'}</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
