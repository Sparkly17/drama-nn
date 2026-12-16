import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { demoScheduleStart, formatDate, formatPrice, sessions, shows, showPath } from '../repertoire.js';

const filters = [
  ['today', 'Сегодня'],
  ['tomorrow', 'Завтра'],
  ['weekend', 'Выходные'],
  ['date', 'Выбрать дату'],
];

const tomorrow = new Date(Date.parse(demoScheduleStart) + 86400000).toISOString().slice(0, 10);

export default function UpcomingShows() {
  const [filter, setFilter] = useState('today');
  const [date, setDate] = useState('');

  const visibleSessions = sessions.filter((session) => {
    if (filter === 'date' && date) return session.date === date;
    if (filter === 'tomorrow') return session.date === tomorrow;
    if (filter === 'weekend') return session.date >= demoScheduleStart && session.date <= tomorrow;
    return session.date >= demoScheduleStart;
  }).slice(0, 4);

  return (
    <section className="upcoming-shows" aria-labelledby="upcoming-title">
      <div className="container upcoming-content">
        <div className="section-heading">
          <h2 id="upcoming-title">Ближайшие спектакли</h2>
          <Link className="text-link" to="/afisha">Вся афиша <span aria-hidden="true">→</span></Link>
        </div>

        <div className="upcoming-filters" role="group" aria-label="Даты ближайших спектаклей">
          {filters.map(([value, label]) => (
            <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
          ))}
          {filter === 'date' && (
            <input type="date" aria-label="Дата спектакля" value={date} min={demoScheduleStart}
              max={sessions.at(-1).date} onChange={(event) => setDate(event.target.value)} />
          )}
        </div>

        {visibleSessions.length ? (
          <div className="show-grid">
            {visibleSessions.map((session) => {
              const show = shows.find((item) => item.id === session.showId);
              return (
                <article className="show-card" key={session.id}>
                  <div className="show-card-details">
                    <p className="card-date">
                      <time dateTime={session.date}>{formatDate(session.date, { day: '2-digit', month: '2-digit' })}</time>
                      <time dateTime={session.date + 'T' + session.time}>{session.time}</time>
                    </p>
                    <h3>{show.hasDetails ? <Link to={showPath(show.id)}>{show.title}</Link> : show.title}</h3>
                    <p className="card-meta">
                      {show.genre} · {session.age || show.age}
                      {(session.duration || show.duration) && ' · ' + (session.duration || show.duration)}
                      <br />{show.stage}
                    </p>
                    <p className="card-price">от {formatPrice(show.price)}</p>
                  </div>
                  <div className="show-card-media">
                    <div className="card-cover">
                      {show.image && <img src={session.date.slice(0, 7) === '2026-10' ? './photos/figma-home-' + show.id + '.png' : show.image} alt="" loading="lazy" />}
                      {show.hasDetails ? (
                        <Link to={'/spectacles/dachniki/tickets?session=' + session.id} aria-label={'Купить билет на спектакль «' + show.title + '»'}>
                          Купить билет
                        </Link>
                      ) : <button type="button" disabled>Купить билет</button>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : <p className="upcoming-empty" role="status">На выбранную дату спектаклей нет.</p>}
      </div>
    </section>
  );
}
