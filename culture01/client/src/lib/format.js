export const fmtDate = (iso, locale, opts = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Intl.DateTimeFormat(locale, { timeZone: 'Europe/Belgrade', ...opts }).format(new Date(iso));

export const fmtTime = (iso, locale) =>
  new Intl.DateTimeFormat(locale, { timeZone: 'Europe/Belgrade', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(iso));

export const monthName = (month, year, locale) =>
  new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(new Date(year, month - 1, 1));
