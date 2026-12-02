import { useI18n } from '../i18n/I18nContext.jsx';

export default function Privacy() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="wrap wrap--narrow prose">
        <h1>{t('footer.privacy')}</h1>
        <p>Culture01 ruan vetëm të dhënat që ju na i dërgoni vullnetarisht (formulari i kontaktit dhe abonimi në newsletter). Të dhënat ruhen në Supabase (BE) dhe nuk ndahen me palë të treta.</p>
        <p>Përdorim vetëm cookies funksionale dhe localStorage për të ruajtur gjuhën dhe pëlqimin tuaj për cookies. Për fshirjen e të dhënave, na kontaktoni.</p>
        <p className="muted small">Ky tekst është shabllon – rishikojeni me juristin tuaj para publikimit.</p>
      </div>
    </section>
  );
}
