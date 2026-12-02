// Formatimi i datave. Disa shfletues nuk kanë të dhëna ICU për shqipen,
// prandaj për 'sq' kemi emrat e muajve dhe ditëve si rezervë.
const TZ = 'Europe/Belgrade';
const SQ = {
  months: ['janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor', 'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor'],
  monthsShort: ['jan', 'shk', 'mar', 'pri', 'maj', 'qer', 'kor', 'gus', 'sht', 'tet', 'nën', 'dhj'],
  days: ['e diel', 'e hënë', 'e martë', 'e mërkurë', 'e enjte', 'e premte', 'e shtunë'],
  daysShort: ['Die', 'Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht'],
};
const supported = (locale) => {
  try { return Intl.DateTimeFormat.supportedLocalesOf([locale]).length > 0; } catch { return false; }
};
const useSq = (locale) => locale.startsWith('sq') && !supported(locale);

// Pjesët e datës në zonën kohore të Prishtinës
function parts(d) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: TZ, year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date(d)).map((x) => [x.type, x.value]));
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  return { y: +p.year, m: +p.month - 1, d: +p.day, wd, hh: p.hour, mm: p.minute };
}

export function fmtDate(iso, locale, opts = { day: 'numeric', month: 'long', year: 'numeric' }) {
  if (!useSq(locale)) return new Intl.DateTimeFormat(locale, { timeZone: TZ, ...opts }).format(new Date(iso));
  const p = parts(iso);
  const out = [];
  if (opts.weekday) out.push(opts.weekday === 'short' ? SQ.daysShort[p.wd] : SQ.days[p.wd]);
  const dm = [];
  if (opts.day) dm.push(opts.day === '2-digit' ? String(p.d).padStart(2, '0') : p.d);
  if (opts.month) dm.push(opts.month === 'short' ? SQ.monthsShort[p.m] : SQ.months[p.m]);
  if (opts.year) dm.push(p.y);
  if (dm.length) out.push(dm.join(' '));
  return out.join(', ');
}

export const fmtTime = (iso, locale) => {
  if (useSq(locale)) { const p = parts(iso); return `${p.hh}:${p.mm}`; }
  return new Intl.DateTimeFormat(locale, { timeZone: TZ, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(iso));
};

export const monthName = (month, year, locale) => {
  if (useSq(locale)) return `${SQ.months[month - 1]} ${year}`;
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(new Date(year, month - 1, 1));
};
