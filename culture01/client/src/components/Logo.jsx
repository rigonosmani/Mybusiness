// Shenja: një pikë në hartë e formuar nga "0" dhe "1" – Culture01.
export default function Logo({ compact = false }) {
  return (
    <span className="logo">
      <svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true">
        <circle cx="22" cy="22" r="21" fill="var(--gold)" />
        <circle cx="17" cy="22" r="8" fill="none" stroke="var(--night)" strokeWidth="4" />
        <path d="M30 13v18" stroke="var(--night)" strokeWidth="4" strokeLinecap="round" />
        <path d="M27 15.5l3-2.5" stroke="var(--night)" strokeWidth="4" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className="logo__text">
          <strong>culture01</strong>
          <small>Harta kulturore · Prishtinë</small>
        </span>
      )}
    </span>
  );
}
