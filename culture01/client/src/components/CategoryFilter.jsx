import { useI18n } from '../i18n/I18nContext.jsx';

export default function CategoryFilter({ categories = [], value, onChange }) {
  const { t, tr } = useI18n();
  return (
    <div className="chips" role="tablist">
      <button type="button" className={`chip ${!value ? 'is-active' : ''}`} onClick={() => onChange('')}>
        {t('common.all')}
      </button>
      {categories.map((c) => (
        <button
          type="button"
          key={c.slug}
          className={`chip ${value === c.slug ? 'is-active' : ''}`}
          style={{ '--c': c.color }}
          onClick={() => onChange(c.slug)}
        >
          <span aria-hidden="true">{c.icon}</span> {tr(c.name)}
        </button>
      ))}
    </div>
  );
}
