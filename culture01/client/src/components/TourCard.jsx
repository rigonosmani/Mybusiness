import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { fmtDistance, routeLength, walkMinutes } from '../lib/geo.js';
import Icon from './Icon.jsx';

// Skicë e itinerarit: projeksion i thjeshtë i ndalesave në SVG.
function RouteSketch({ stops, color }) {
  if (stops.length < 2) return null;
  const lats = stops.map((s) => s.lat);
  const lngs = stops.map((s) => s.lng);
  const [minLat, maxLat, minLng, maxLng] = [Math.min(...lats), Math.max(...lats), Math.min(...lngs), Math.max(...lngs)];
  const k = Math.cos((minLat * Math.PI) / 180);
  const w = (maxLng - minLng) * k || 0.001;
  const h = maxLat - minLat || 0.001;
  const s = 220 / Math.max(w, h);
  const pts = stops.map((p) => [20 + ((p.lng - minLng) * k * s) + (220 - w * s) / 2, 20 + ((maxLat - p.lat) * s) + (220 - h * s) / 2]);
  return (
    <svg viewBox="0 0 260 260" className="route-sketch" aria-hidden="true">
      <path d="M0 65h260M0 130h260M0 195h260M65 0v260M130 0v260M195 0v260" className="route-sketch__grid" />
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth="2.5" strokeDasharray="5 6" strokeLinecap="round" />
      {pts.map(([x, y], i) => (
        <g key={stops[i].slug}>
          <circle cx={x} cy={y} r={i === 0 ? 9 : 6} fill={i === 0 ? color : 'var(--night)'} stroke={color} strokeWidth="2" />
          {i === 0 && <text x={x} y={y + 3.5} textAnchor="middle" className="route-sketch__start">1</text>}
        </g>
      ))}
    </svg>
  );
}

export default function TourCard({ tour }) {
  const { tr, t, path } = useI18n();
  const meters = routeLength(tour.stops);
  return (
    <Link to={path(`harta?itinerari=${tour.slug}`)} className="tour" style={{ '--c': tour.color }}>
      <RouteSketch stops={tour.stops} color={tour.color} />
      <div className="tour__body">
        <h3>{tr(tour.name)}</h3>
        <p>{tr(tour.description)}</p>
        <dl className="tour__meta">
          <div><dt><Icon name="pin" size={16} /></dt><dd>{tour.stops.length} {t('tours.stops')}</dd></div>
          <div><dt><Icon name="route" size={16} /></dt><dd>{fmtDistance(meters)}</dd></div>
          <div><dt><Icon name="clock" size={16} /></dt><dd>~{walkMinutes(meters)} min</dd></div>
        </dl>
        <span className="tour__cta">{t('tours.start')} <Icon name="arrow" size={18} /></span>
      </div>
    </Link>
  );
}
