// Foto e vendit, ose një "poster" i gjeneruar me ngjyrën e kategorisë kur mungon fotoja.
export default function PlaceImage({ place, className = '' }) {
  const cat = place.categories?.[0];
  if (place.image_url) {
    return <img className={`place-img ${className}`} src={place.image_url} alt={place.name} loading="lazy" />;
  }
  const color = cat?.color || '#1F3A5F';
  return (
    <div className={`place-img place-img--placeholder ${className}`} style={{ '--c': color }} aria-hidden="true">
      <span className="place-img__icon">{cat?.icon || '📍'}</span>
      <span className="place-img__initials">{place.name.split(/\s+/).slice(0, 2).map((w) => w[0]).join('')}</span>
    </div>
  );
}
