import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { posterSchedule } from '../posterSchedule.js';
import EventRow from './EventRow.jsx';

const filters = [
  ['today', 'Сегодня'],
  ['tomorrow', 'Завтра'],
  ['weekend', 'Выходные'],
  ['date', 'Выбрать дату'],
];

const upcoming = posterSchedule.filter((session) => session.date < '2027-01-01');

export default function UpcomingShows() {
  const [filter, setFilter] = useState('today');
  const [date, setDate] = useState('');
  const [limit, setLimit] = useState(5);

  const visible = upcoming.filter((session) => {
    if (filter === 'date' && date) return session.date === date;
    if (filter === 'tomorrow') return session.date === '2026-10-21';
    if (filter === 'weekend') return ['2026-10-24', '2026-10-31', '2026-11-07'].includes(session.date);
    return true;
  });

  return (
    <section className="purchase-width home-upcoming" aria-labelledby="upcoming-title">
      <div className="section-heading">
        <h2 id="upcoming-title">Ближайшие события</h2>
        <Link className="text-link" to="/afisha">Вся афиша →</Link>
      </div>
      <div className="upcoming-filters" role="group" aria-label="Даты ближайших спектаклей">
        {filters.map(([value, label]) => (
          <button type="button" key={value} aria-pressed={filter === value} onClick={() => {
            setFilter(value);
            setLimit(5);
          }}>{label}</button>
        ))}
        {filter === 'date' && (
          <input type="date" aria-label="Дата спектакля" value={date} min={upcoming[0].date}
            max={upcoming.at(-1).date} onChange={(event) => setDate(event.target.value)} />
        )}
      </div>
      {visible.length ? (
        <ul className="poster-results-list">
          {visible.slice(0, limit).map((session) => <EventRow key={session.id} session={session} />)}
        </ul>
      ) : <p className="upcoming-empty" role="status">На выбранную дату спектаклей нет.</p>}
      {visible.length > limit && (
        <button type="button" className="button button-outline home-more" onClick={() => setLimit(limit + 5)}>Показать ещё</button>
      )}
    </section>
  );
}
