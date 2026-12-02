import { useI18n } from '../i18n/I18nContext.jsx';
import Icon from './Icon.jsx';

export default function CategoryFilter({ categories = [], value, onChange, counts = {}, dark = false }) {
  const { t, tr } = useI18n();
  return (
    <div className={`chips ${dark ? 'chips--dark' : ''}`} role="group" aria-label={t('common.filter')}>
      <button type="button" className={`chip ${!value ? 'is-active' : ''}`} aria-pressed={!value} onClick={() => onChange('')}>
        {t('common.all')}
        {counts.all != null && <small>{counts.all}</small>}
      </button>
      {categories.map((c) => (
        <button
          type="button"
          key={c.slug}
          className={`chip ${value === c.slug ? 'is-active' : ''}`}
          aria-pressed={value === c.slug}
          style={{ '--c': c.color }}
          onClick={() => onChange(value === c.slug ? '' : c.slug)}
        >
          <Icon name={c.icon} size={16} />
          {tr(c.name)}
          {counts[c.slug] != null && <small>{counts[c.slug]}</small>}
        </button>
      ))}
    </div>
  );
}
