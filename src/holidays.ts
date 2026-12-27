// Works out which holiday (if any) a date falls in. It runs in the visitor's
// browser with their local date, so nothing needs redeploying each season.
// Preview any of them with ?holiday=<id>, or hide them with ?holiday=none.

export type Particles =
  | 'snow'
  | 'fireworks'
  | 'confetti'
  | 'petals'
  | 'hearts'
  | 'halloween'
  | 'crescents';

export interface Holiday {
  id: string;
  emoji: string;
  particles: Particles;
  en: string;
  es: string;
}

interface Rule extends Omit<Holiday, 'en' | 'es'> {
  active: (d: Date) => boolean;
  text: (d: Date) => Pick<Holiday, 'en' | 'es'>;
}

const DAY = 86_400_000;

/** Whole days since the epoch for a local date, unaffected by DST. */
const dayNumber = (y: number, month: number, day: number) =>
  Date.UTC(y, month - 1, day) / DAY;
const today = (d: Date) =>
  dayNumber(d.getFullYear(), d.getMonth() + 1, d.getDate());

/** True from one month/day to another, inclusive, within a single year. */
const between =
  (m1: number, d1: number, m2: number, d2: number) => (d: Date) => {
    const md = (d.getMonth() + 1) * 100 + d.getDate();
    return md >= m1 * 100 + d1 && md <= m2 * 100 + d2;
  };

/** Easter Sunday (Gregorian computus), as a day number. */
function easter(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const h =
    (19 * a + b - Math.floor(b / 4) - Math.floor((8 * b + 13) / 25) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return dayNumber(year, Math.floor(n / 31), (n % 31) + 1);
}

/** Islamic (Umm al-Qura) month and day; null if the browser lacks the calendar. */
function hijri(d: Date) {
  const format = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
    month: 'numeric',
    day: 'numeric',
  });
  if (!format.resolvedOptions().calendar.startsWith('islamic')) return null;
  const parts = format.formatToParts(d);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value);
  return { month: get('month'), day: get('day') };
}

const fixed = (en: string, es: string) => () => ({ en, es });

// Earlier rules win when two holidays overlap.
const RULES: Rule[] = [
  {
    id: 'newyear',
    emoji: '🎆',
    particles: 'fireworks',
    active: (d) => between(12, 27, 12, 31)(d) || between(1, 1, 1, 6)(d),
    text: (d) => {
      if (d.getMonth() === 0) {
        const y = d.getFullYear();
        return {
          en: `Happy New Year! Here's to great things in ${y}.`,
          es: `¡Feliz Año Nuevo! Por grandes cosas en ${y}.`,
        };
      }
      const next = d.getFullYear() + 1;
      const days = dayNumber(next, 1, 1) - today(d);
      return {
        en: `${days} ${days === 1 ? 'day' : 'days'} to ${next}. Happy New Year in advance!`,
        es: `Falta${days === 1 ? '' : 'n'} ${days} ${days === 1 ? 'día' : 'días'} para ${next}. ¡Feliz Año Nuevo por adelantado!`,
      };
    },
  },
  {
    id: 'christmas',
    emoji: '🎄',
    particles: 'snow',
    active: between(12, 10, 12, 26),
    text: fixed(
      'Merry Christmas! Wishing you joy, rest, and bug-free holidays.',
      '¡Feliz Navidad! Te deseo alegría, descanso y vacaciones sin errores.',
    ),
  },
  {
    id: 'easter',
    emoji: '🐣',
    particles: 'petals',
    // Good Friday through Easter Monday.
    active: (d) => {
      const offset = today(d) - easter(d.getFullYear());
      return offset >= -2 && offset <= 1;
    },
    text: fixed(
      'Happy Easter! Wishing you hope and new beginnings.',
      '¡Felices Pascuas! Te deseo esperanza y nuevos comienzos.',
    ),
  },
  {
    id: 'eid-al-fitr',
    emoji: '🌙',
    particles: 'crescents',
    active: (d) => {
      const h = hijri(d);
      return h?.month === 10 && h.day <= 3;
    },
    text: fixed(
      'Eid Mubarak! Wishing you peace and joy.',
      '¡Eid Mubarak! Te deseo paz y alegría.',
    ),
  },
  {
    id: 'eid-al-adha',
    emoji: '🕌',
    particles: 'crescents',
    active: (d) => {
      const h = hijri(d);
      return h?.month === 12 && h.day >= 10 && h.day <= 12;
    },
    text: fixed(
      'Eid al-Adha Mubarak! Blessings to you and yours.',
      '¡Feliz Eid al-Adha! Bendiciones para ti y los tuyos.',
    ),
  },
  {
    id: 'valentine',
    emoji: '💝',
    particles: 'hearts',
    active: between(2, 13, 2, 14),
    text: fixed(
      "Happy Valentine's Day! Spread a little love (and clean code).",
      '¡Feliz San Valentín! Reparte un poco de amor (y código limpio).',
    ),
  },
  {
    id: 'workers',
    emoji: '🛠️',
    particles: 'confetti',
    active: between(5, 1, 5, 1),
    text: fixed(
      "Happy Workers' Day! Here's to everyone who builds things.",
      '¡Feliz Día del Trabajo! Por todos los que construyen cosas.',
    ),
  },
  {
    id: 'programmers',
    emoji: '💻',
    particles: 'confetti',
    // The 256th day of the year.
    active: (d) => today(d) - dayNumber(d.getFullYear(), 1, 1) === 255,
    text: fixed(
      "Happy Programmer's Day! It's day 256, naturally.",
      '¡Feliz Día del Programador! Es el día 256, claro.',
    ),
  },
  {
    id: 'independence',
    emoji: '🇳🇬',
    particles: 'fireworks',
    active: between(10, 1, 10, 1),
    text: fixed(
      'Happy Independence Day, Nigeria!',
      '¡Feliz Día de la Independencia, Nigeria!',
    ),
  },
  {
    id: 'halloween',
    emoji: '🎃',
    particles: 'halloween',
    active: between(10, 29, 10, 31),
    text: fixed(
      'Happy Halloween! The only scary thing here is legacy code.',
      '¡Feliz Halloween! Aquí lo único que asusta es el código heredado.',
    ),
  },
];

export function getHoliday(
  date = new Date(),
  preview: string | null = null,
): Holiday | null {
  const rule = preview
    ? RULES.find((r) => r.id === preview)
    : RULES.find((r) => r.active(date));
  if (!rule) return null;
  const { id, emoji, particles } = rule;
  return { id, emoji, particles, ...rule.text(date) };
}

/** The holiday for this page load. */
export const HOLIDAY = getHoliday(
  new Date(),
  typeof window === 'undefined'
    ? null
    : new URLSearchParams(window.location.search).get('holiday'),
);
