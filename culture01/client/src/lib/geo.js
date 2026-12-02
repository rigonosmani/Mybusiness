// Distanca dhe kohë ecjeje (përafërsisht, në vijë ajrore × 1.25 për rrugët e qytetit)
const R = 6371000;
export function distance(a, b) {
  const la = (a.lat * Math.PI) / 180;
  const lb = (b.lat * Math.PI) / 180;
  const x = (((b.lng - a.lng) * Math.PI) / 180) * Math.cos((la + lb) / 2);
  const y = lb - la;
  return R * Math.hypot(x, y);
}
export const walkMeters = (a, b) => distance(a, b) * 1.25;
export const walkMinutes = (m) => Math.max(1, Math.round(m / 80)); // ~4.8 km/h

export function routeLength(stops) {
  let m = 0;
  for (let i = 1; i < stops.length; i += 1) m += walkMeters(stops[i - 1], stops[i]);
  return m;
}

export const fmtDistance = (m) => (m < 1000 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toFixed(1)} km`);
export const fmtCoord = (lat, lng) => `${lat.toFixed(4)}° N · ${lng.toFixed(4)}° E`;
export const catalogNo = (n) => `Nr. ${String(n ?? 0).padStart(3, '0')}`;

export function nearest(place, places, count = 4) {
  return places
    .filter((p) => p.slug !== place.slug && p.lat != null)
    .map((p) => ({ ...p, meters: walkMeters(place, p) }))
    .sort((a, b) => a.meters - b.meters)
    .slice(0, count);
}
