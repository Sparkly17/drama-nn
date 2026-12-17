export const naDnePhoto = './photos/generated-na-dne-stage.webp';

export const shows = [
  {
    id: 'na-dne',
    title: 'На дне',
    author: 'Максим Горький',
    genre: 'Драма',
    age: '12+',
    duration: '3 ч 10 мин',
    stage: 'Большая сцена',
    price: 800,
    pushkin: true,
    image: naDnePhoto,
    description: 'В ночлежке встречаются люди, которых судьба оставила за порогом привычной жизни. Появление странника Луки заставляет каждого из них по-своему ответить на вопрос: что важнее человеку — правда или надежда?',
    credits: [['Режиссёр-постановщик', 'Валерий Саркисов'], ['Художник по костюмам', 'Андрей Климов']],
    cast: [['Сергей Блохин', 'Сатин'], ['Юрий Котов', 'Актёр'], ['Анатолий Фирстов', 'Лука'], ['Александр Сучков', 'Барон']],
  },
  {
    id: 'meshchane',
    title: 'Мещане',
    author: 'Максим Горький',
    genre: 'Драма',
    age: '16+',
    duration: '2 ч 30 мин',
    stage: 'Большая сцена',
    price: 700,
    pushkin: false,
    image: './photos/figma-meshchane.png',
  },
  {
    id: 'dachniki',
    title: 'Дачники',
    author: 'Максим Горький',
    genre: 'Комедия',
    age: '16+',
    duration: '2 ч 50 мин',
    stage: 'Малая сцена',
    price: 600,
    pushkin: false,
    hasDetails: true,
    image: './photos/figma-dachniki.png',
    description: 'Летом за городом собирается компания знакомых. Разговоры на даче постепенно обнажают разногласия о том, что каждый из них хочет от жизни.',
  },
  {
    id: 'egor-bulychov',
    title: 'Егор Булычов',
    author: 'Максим Горький',
    genre: 'Драма',
    age: '18+',
    duration: '2 ч 20 мин',
    stage: 'Большая сцена',
    price: 900,
    pushkin: false,
    image: './photos/figma-egor-bulychov.png',
  },
  {
    id: 'tri-sestry',
    title: 'Три сестры',
    author: 'Антон Чехов',
    genre: 'Драма',
    age: '12+',
    stage: 'Большая сцена',
    price: 900,
    pushkin: true,
    image: './photos/generated-tri-sestry.webp',
    description: 'Ольга, Маша и Ирина мечтают вернуться в Москву. Пока они строят планы, жизнь в провинциальном городе меняет их отношения и представления о будущем.',
  },
  {
    id: 'zhenitba',
    title: 'Женитьба',
    author: 'Николай Гоголь',
    genre: 'Комедия',
    age: '12+',
    stage: 'Большая сцена',
    price: 800,
    pushkin: true,
    image: './photos/generated-zhenitba.webp',
    description: 'Сваха собирает претендентов на руку Агафьи Тихоновны. Подколёсин почти решается жениться, но чем ближе свадьба, тем труднее сделать последний шаг.',
  },
  {
    id: 'pavel',
    title: 'Павел I',
    author: 'Дмитрий Мережковский',
    genre: 'Драма',
    age: '16+',
    stage: 'Большая сцена',
    price: 1000,
    pushkin: true,
    image: './photos/generated-pavel.webp',
    description: 'Историческая драма о последних днях Павла I. При дворе, где личное переплетается с государственным, император всё меньше знает, кому может доверять.',
  },
  {
    id: 'bestoloch',
    title: 'Бестолочь',
    author: 'Марк Камолетти',
    genre: 'Комедия',
    age: '16+',
    stage: 'Большая сцена',
    price: 900,
    pushkin: false,
    image: './photos/generated-bestoloch.webp',
    description: 'Попытка устроить вечер по собственному плану превращается в череду недоразумений. Пока гости пытаются сохранить секреты, хозяйка положения меняется с каждой новой дверью.',
  },
];

export const demoScheduleStart = '2026-10-24';

export const sessions = [
  { id: 'oct-24', showId: 'na-dne', date: demoScheduleStart, time: '19:00', age: '16+', duration: '2 ч 40 мин' },
  { id: 'oct-25', showId: 'meshchane', date: '2026-10-25', time: '18:00' },
  { id: 'oct-26', showId: 'dachniki', date: '2026-10-26', time: '19:00' },
  { id: 'oct-27', showId: 'egor-bulychov', date: '2026-10-27', time: '19:00' },
  { id: 's1', showId: 'na-dne', date: '2027-01-09', time: '18:30' },
  { id: 's2', showId: 'tri-sestry', date: '2027-01-10', time: '18:00' },
  { id: 's3', showId: 'zhenitba', date: '2027-01-15', time: '18:30' },
  { id: 's4', showId: 'pavel', date: '2027-01-16', time: '18:00' },
  { id: 's5', showId: 'bestoloch', date: '2027-01-17', time: '18:00' },
  { id: 's6', showId: 'na-dne', date: '2027-01-22', time: '18:30' },
  { id: 's7', showId: 'pavel', date: '2027-01-22', time: '19:00' },
  { id: 's8', showId: 'tri-sestry', date: '2027-02-05', time: '18:30' },
  { id: 's9', showId: 'na-dne', date: '2027-02-06', time: '18:00' },
  { id: 's10', showId: 'zhenitba', date: '2027-02-13', time: '18:00' },
];

export function showPath(id) {
  return '/spectacles/' + id;
}

export function formatDate(date, options) {
  return new Intl.DateTimeFormat('ru-RU', { ...options, timeZone: 'UTC' }).format(new Date(date));
}

export function formatPrice(price) {
  return price.toLocaleString('ru-RU') + ' ₽';
}
