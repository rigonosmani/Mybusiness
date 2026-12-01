export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <svg viewBox="0 0 40 40" width="34" height="34" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="currentColor" className="logo__bg" />
        <path d="M20 7.5c-5.5 0-10 4.3-10 9.7C10 24.5 20 34 20 34s10-9.5 10-16.8c0-5.4-4.5-9.7-10-9.7z" fill="#E63946" />
        <circle cx="20" cy="17.5" r="4" fill="#F6F1E7" />
      </svg>
      <span className="logo__text">
        <strong>Culture<em>01</em></strong>
        <small>Harta Kulturore</small>
      </span>
    </span>
  );
}
