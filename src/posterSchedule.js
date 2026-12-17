import { naDnePhoto, sessions, shows } from './repertoire.js';

const october = [
  ['2026-10-20', '19:00', 'На дне', 'Драма', '16+', 800, true, 'na-dne'],
  ['2026-10-21', '12:00', 'Снежная королева', 'Сказка', '6+', 500, false, 'snezhnaya-koroleva'],
  ['2026-10-23', '18:00', 'Мещане', 'Драма', '16+', 700, true, 'meshchane'],
  ['2026-10-24', '19:00', 'Дачники', 'Драма', '16+', 800, true, 'dachniki', 'oct-24-dachniki'],
  ['2026-10-27', '19:00', 'Егор Булычов', 'Драма', '16+', 800, false, 'egor-bulychov'],
  ['2026-10-28', '19:00', 'Старший сын', 'Комедия', '12+', 600, true, 'starshiy-syn'],
  ['2026-10-29', '19:00', 'Дачники', 'Драма', '16+', 800, true, 'dachniki', 'oct-29-dachniki'],
  ['2026-10-31', '18:00', 'Дачники', 'Драма', '16+', 800, true, 'dachniki', 'oct-31-dachniki'],
  ['2026-11-07', '19:00', 'Дачники', 'Драма', '16+', 800, true, 'dachniki', 'nov-07-dachniki'],
];

export const posterSchedule = [
  ...october.map(([date, time, title, genre, age, price, pushkin, image, ticketSession]) => ({
    id: title + date, date, time, title, genre, age, price, pushkin,
    image: image === 'na-dne' ? naDnePhoto : './photos/figma-' + image + '.png', ticketSession,
  })),
  ...sessions.filter((session) => session.date >= '2027-01-01').map((session) => {
    const show = shows.find((item) => item.id === session.showId);
    return { ...show, ...session };
  }),
];
