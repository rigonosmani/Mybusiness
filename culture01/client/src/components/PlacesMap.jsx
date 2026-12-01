import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';

const PRISHTINA = [42.6629, 21.1655];

// Në demo, pllakat e hartës shërbehen bashkë me faqen (tiles/…); përndryshe nga OpenStreetMap.
const TILES = import.meta.env.VITE_TILE_URL || 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const DEMO = import.meta.env.VITE_DEMO === 'true';
const tileOpts = DEMO ? { minZoom: 12, maxZoom: 16 } : { maxZoom: 19 };

const pin = (color, icon) => L.divIcon({
  className: 'map-pin',
  html: `<span style="--c:${color}"><i>${icon || ''}</i></span>`,
  iconSize: [34, 42],
  iconAnchor: [17, 42],
  popupAnchor: [0, -38],
});

function FitBounds({ places, selected }) {
  const map = useMap();
  useEffect(() => {
    if (selected?.lat) {
      map.flyTo([selected.lat, selected.lng], 17, { duration: 0.6 });
    } else if (places.length > 1) {
      map.fitBounds(places.map((p) => [p.lat, p.lng]), { padding: [40, 40], maxZoom: 16 });
    }
  }, [map, places, selected]);
  return null;
}

export default function PlacesMap({ places = [], selected, height = 480, zoom = 14, interactive = true }) {
  const { tr, path, t } = useI18n();
  const withCoords = places.filter((p) => p.lat != null && p.lng != null);
  const center = withCoords.length === 1 ? [withCoords[0].lat, withCoords[0].lng] : PRISHTINA;

  return (
    <div className="map" style={{ height }}>
      <MapContainer center={center} zoom={withCoords.length === 1 ? 16 : zoom} scrollWheelZoom={interactive} style={{ height: '100%' }} {...(DEMO && { minZoom: 12, maxZoom: 16 })}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url={TILES}
          {...tileOpts}
        />
        {withCoords.length > 1 && <FitBounds places={withCoords} selected={selected} />}
        {withCoords.map((p) => {
          const c = p.categories?.[0];
          return (
            <Marker key={p.slug} position={[p.lat, p.lng]} icon={pin(c?.color || '#1F3A5F', c?.icon)}>
              <Popup>
                <strong>{p.name}</strong>
                {tr(p.summary) && <p style={{ margin: '4px 0' }}>{tr(p.summary)}</p>}
                <Link to={path(`vendet/${p.slug}`)}>{t('common.readMore')} →</Link>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
