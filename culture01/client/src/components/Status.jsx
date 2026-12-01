import { useI18n } from '../i18n/I18nContext.jsx';

export function Loading() {
  const { t } = useI18n();
  return <div className="status" role="status"><span className="spinner" /> {t('common.loading')}</div>;
}

export function ErrorBox({ error }) {
  const { t } = useI18n();
  return <div className="status status--error" role="alert">{error?.status === 404 ? t('common.notFound') : t('common.error')}</div>;
}
