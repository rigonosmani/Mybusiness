import Icon from './Icon.jsx';
import { asset } from '../lib/asset.js';

// Fotoja kryesore e vendit; kur mungon, një kartë me ikonën e kategorisë.
export default function PlaceImage({ place, index = 0, className = '', sizes }) {
  const src = place.images?.[index];
  if (src) {
    return <img className={`place-img ${className}`} src={asset(src)} alt={place.name} loading="lazy" decoding="async" sizes={sizes} />;
  }
  const cat = place.categories?.[0];
  return (
    <div className={`place-img place-img--empty ${className}`} style={{ '--c': cat?.color || 'var(--gold)' }} aria-hidden="true">
      <Icon name={cat?.icon || 'pin'} size={40} />
    </div>
  );
}
