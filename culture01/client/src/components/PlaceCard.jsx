import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext.jsx';
import PlaceImage from './PlaceImage.jsx';

export default function PlaceCard({ place }) {
  const { tr, path } = useI18n();
  return (
    <Link to={path(`vendet/${place.slug}`)} className="card place-card">
      <PlaceImage place={place} />
      <div className="card__body">
        <div className="tags">
          {place.categories?.map((c) => (
            <span key={c.slug} className="tag" style={{ '--c': c.color }}>{tr(c.name)}</span>
          ))}
        </div>
        <h3>{place.name}</h3>
        {tr(place.summary) && <p>{tr(place.summary)}</p>}
      </div>
    </Link>
  );
}
