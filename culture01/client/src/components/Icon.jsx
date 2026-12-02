// Ikona të vizatuara me dorë (24×24, vija 1.75) – zëvendësojnë emoji-t.
const paths = {
  monument: <><path d="M12 3l2 3v12h-4V6l2-3z" /><path d="M7 21h10M8.5 18h7" /></>,
  building: <><path d="M3 9l9-5 9 5" /><path d="M5 9v9M9.5 9v9M14.5 9v9M19 9v9" /><path d="M3 21h18M4 18h16" /></>,
  theatre: <><path d="M4 5h9v6a4.5 4.5 0 01-9 0V5z" /><path d="M11 9h9v6a4.5 4.5 0 01-9 0" /><path d="M6.5 8.5h.01M10.5 8.5h.01M7 12.5c.8.7 2.2.7 3 0M14 16c.8-.7 2.2-.7 3 0M13.5 12.5h.01M17.5 12.5h.01" /></>,
  dome: <><path d="M12 3v2" /><path d="M6 12a6 6 0 0112 0" /><path d="M5 12h14v9H5z" /><path d="M10 21v-4a2 2 0 014 0v4" /></>,
  brush: <><path d="M14 4l6 6-8.5 8.5a3 3 0 01-4.2 0l-1.8-1.8a3 3 0 010-4.2L14 4z" /><path d="M5.5 16.5L3 21l4.5-2.5" /><path d="M11 7l6 6" /></>,
  tree: <><path d="M12 21v-6" /><path d="M12 3l6 8h-3l4 5H5l4-5H6l6-8z" /></>,
  pin: <><path d="M12 21s7-6.3 7-11.5a7 7 0 10-14 0C5 14.7 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <path d="M19 12H5M11 6l-6 6 6 6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  walk: <><circle cx="13" cy="4.5" r="1.8" /><path d="M10 21l2-6 3 3v3M9 12l2-4 3 1 2 4M7.5 11l1.5-3" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  route: <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h7a3 3 0 000-6H9a3 3 0 010-6h7" /></>,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  map: <><path d="M9 4L3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4z" /><path d="M9 4v13M15 6.5v13" /></>,
  calendar: <><rect x="4" y="5.5" width="16" height="15" rx="2" /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" /></>,
  ticket: <><path d="M4 8a2 2 0 002-2h12a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H6a2 2 0 00-2-2v-2a2 2 0 000-4V8z" /><path d="M14 6v12" strokeDasharray="2 2" /></>,
  external: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" /></>,
  compass: <><circle cx="12" cy="12" r="8.5" /><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h10" />,
};

export default function Icon({ name, size = 20, className = '', title }) {
  const p = paths[name] || paths.pin;
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      {p}
    </svg>
  );
}
