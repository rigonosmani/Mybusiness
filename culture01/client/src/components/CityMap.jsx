import { useEffect, useMemo, useRef } from 'react';
import { MapContainer, Marker, Polyline, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { asset } from '../lib/asset.js';

// ---------------------------------------------------------------
// Harta e qytetit, e vizatuar nga të dhënat e OpenStreetMap
// (public/map/prishtina.json) me ngjyrat e markës. Nuk ka pllaka
// të jashtme, ndaj punon kudo dhe duket gjithmonë njësoj.
// ---------------------------------------------------------------

export const PRISHTINA = [42.6625, 21.1635];
const BOUNDS = [[42.56, 21.05], [42.73, 21.30]];

let basePromise;
const loadBase = () => {
  basePromise ||= fetch(asset('/map/prishtina.json')).then((r) => r.json());
  return basePromise;
};

const NEIGHBOURHOODS = [
  ['Qyteti i vjetër', 42.6688, 21.1668],
  ['Qendra', 42.6612, 21.1598],
  ['Dardania', 42.6478, 21.1570],
  ['Ulpiana', 42.6528, 21.1772],
  ['Arbëria', 42.6553, 21.1418],
  ['Kodra e Trimave', 42.6735, 21.1585],
  ['Bregu i Diellit', 42.6470, 21.1735],
  ['Gërmia', 42.6780, 21.2040],
  ['Lakrishtë', 42.6420, 21.1510],
];

// Pesha e vijave rritet me zmadhimin
const scale = (z) => 2 ** ((z - 14) * 0.55);
const STYLE = {
  green: { stroke: false, fillOpacity: 1, color: '--map-green' },
  water: { weight: 2.2, color: '--map-water' },
  rail: { weight: 1.4, color: '--map-rail', dashArray: '3 4' },
  buildings: { stroke: false, fillOpacity: 1, color: '--map-building' },
  minor: { weight: 1.1, color: '--map-road' },
  major: { weight: 2.2, color: '--map-road-major' },
  primary: { weight: 3.4, color: '--map-road-primary' },
};

function BaseLayers() {
  const map = useMap();
  useEffect(() => {
    let alive = true;
    let layers = [];
    const renderer = L.canvas({ padding: 0.4, tolerance: 0 });
    const css = getComputedStyle(map.getContainer());

    const restyle = () => {
      const k = scale(map.getZoom());
      layers.forEach(({ layer, key }) => {
        const s = STYLE[key];
        if (s.weight) layer.setStyle({ weight: s.weight * k });
      });
    };

    loadBase().then((data) => {
      if (!alive) return;
      layers = Object.keys(STYLE).filter((k) => data[k]?.length).map((key) => {
        const s = STYLE[key];
        const color = css.getPropertyValue(s.color).trim();
        const isArea = key === 'green' || key === 'buildings';
        const opts = { renderer, interactive: false, ...s, color, fillColor: color };
        const layer = (isArea ? L.polygon(data[key], opts) : L.polyline(data[key], opts)).addTo(map);
        layer.bringToBack?.();
        return { layer, key };
      });
      // rendi: zona → ujë → ndërtesa → rrugë
      layers.forEach(({ layer }) => layer.bringToFront());
      restyle();
    }).catch(() => { /* harta pa sfond – pikat shfaqen gjithsesi */ });

    map.on('zoomend', restyle);
    return () => {
      alive = false;
      map.off('zoomend', restyle);
      layers.forEach(({ layer }) => layer.remove());
    };
  }, [map]);
  return null;
}

function Labels() {
  const map = useMap();
  useEffect(() => {
    const markers = NEIGHBOURHOODS.map(([name, lat, lng]) => L.marker([lat, lng], {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({ className: 'map-label', html: `<span>${name}</span>`, iconSize: null }),
    }).addTo(map));
    return () => markers.forEach((m) => m.remove());
  }, [map]);
  return null;
}

function Camera({ points, selected, fit, initialZoom }) {
  const map = useMap();
  const first = useRef(true);
  useEffect(() => {
    if (selected?.lat != null) {
      map.flyTo([selected.lat, selected.lng], Math.max(map.getZoom(), 16), { duration: 0.7 });
      return;
    }
    if (fit && points.length > 1) {
      map.flyToBounds(points.map((p) => [p.lat, p.lng]), { padding: [60, 60], maxZoom: 16, duration: first.current ? 0 : 0.7 });
    } else if (!first.current && points.length === 0) {
      map.flyTo(PRISHTINA, initialZoom, { duration: 0.6 });
    }
    first.current = false;
  }, [map, points, selected, fit, initialZoom]);
  return null;
}

const pinIcon = (color, label, { active, dim, tour } = {}) => L.divIcon({
  className: `pin${active ? ' is-active' : ''}${dim ? ' is-dim' : ''}${tour ? ' is-tour' : ''}`,
  html: `<span style="--c:${color}">${label}</span>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  tooltipAnchor: [14, -10],
});

export default function CityMap({
  places = [],
  selected = null,
  onSelect,
  tour = null,
  height = 520,
  zoom = 15,
  center = PRISHTINA,
  fit = false,
  interactive = true,
  labels = true,
  className = '',
}) {
  const withCoords = useMemo(() => places.filter((p) => p.lat != null), [places]);
  const tourStops = tour?.stops?.filter((s) => s.lat != null) || [];
  const tourSet = useMemo(() => new Set(tourStops.map((s) => s.slug)), [tourStops]);
  const cameraPoints = tour ? tourStops : withCoords;

  return (
    <div className={`citymap ${className}`} style={{ height }}>
      <MapContainer
        center={withCoords.length === 1 ? [withCoords[0].lat, withCoords[0].lng] : center}
        zoom={withCoords.length === 1 ? 16 : zoom}
        minZoom={12}
        maxZoom={18}
        maxBounds={BOUNDS}
        maxBoundsViscosity={0.8}
        scrollWheelZoom={interactive}
        dragging={interactive}
        zoomControl={interactive}
        attributionControl
        preferCanvas
        style={{ height: '100%', width: '100%' }}
      >
        <BaseLayers />
        {labels && <Labels />}
        <Camera points={cameraPoints} selected={selected} fit={fit || Boolean(tour)} initialZoom={zoom} />

        {tourStops.length > 1 && (
          <>
            <Polyline positions={tourStops.map((s) => [s.lat, s.lng])} pathOptions={{ color: tour.color, weight: 9, opacity: 0.18, interactive: false }} />
            <Polyline positions={tourStops.map((s) => [s.lat, s.lng])} pathOptions={{ color: tour.color, weight: 2.5, dashArray: '6 7', interactive: false }} />
          </>
        )}

        {withCoords.map((p) => {
          const color = p.categories?.[0]?.color || '#FFC72C';
          const inTour = tourSet.has(p.slug);
          if (tour && !inTour) return null;
          const label = tour ? tourStops.findIndex((s) => s.slug === p.slug) + 1 : p.catalog_no ?? '';
          return (
            <Marker
              key={p.slug}
              position={[p.lat, p.lng]}
              icon={pinIcon(tour ? tour.color : color, label, { active: selected?.slug === p.slug, tour: Boolean(tour) })}
              eventHandlers={onSelect ? { click: () => onSelect(p) } : {}}
              keyboard={Boolean(onSelect)}
              title={p.name}
            >
              <Tooltip direction="top" className="pin-tip" opacity={1}>
                <b>{p.name}</b>
              </Tooltip>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
