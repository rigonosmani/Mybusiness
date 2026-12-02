import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import { catalogNo } from '../lib/geo.js';
import PlaceImage from './PlaceImage.jsx';

export default function PlaceCard({ place, size = 'md' }) {
  const { tr, path } = useI18n();
  const cat = place.categories?.[0];
  return (
    <Link to={path(`vendet/${place.slug}`)} className={`pcard pcard--${size}`}>
      <div className="pcard__media">
        <PlaceImage place={place} />
        <span className="pcard__no">{catalogNo(place.catalog_no)}</span>
      </div>
      <div className="pcard__body">
        <span className="pcard__cat" style={{ '--c': cat?.color }}>{cat && tr(cat.name)}</span>
        <h3>{place.name}</h3>
        {tr(place.subtitle) && tr(place.subtitle) !== place.name && <p>{tr(place.subtitle)}</p>}
      </div>
    </Link>
  );
}
