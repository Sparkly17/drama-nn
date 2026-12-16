import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, formatPrice } from '../repertoire.js';

export default function EventRow({ session }) {
  const showUrl = session.ticketSession
    ? '/spectacles/dachniki?session=' + session.ticketSession + '#dates'
    : session.title === 'На дне' ? '/spectacles/na-dne' : null;

  return (
    <li className="poster-event">
      <time className="poster-event-date" dateTime={session.date + 'T' + session.time}>
        <strong>{Number(session.date.slice(-2))}</strong>
        <span>{formatDate(session.date, { month: 'short' }).replace('.', '')}, {formatDate(session.date, { weekday: 'short' })}</span>
      </time>
      <span className="poster-event-time">{session.time}</span>
      <div className="poster-event-image">
        {session.image && <img src={session.image} alt="" loading="lazy" />}
      </div>
      <div className="poster-event-info">
        <h2>{showUrl ? <Link to={showUrl}>{session.title}</Link> : session.title}</h2>
        <p>{session.genre} · {session.age}</p>
        {session.pushkin && <span className="poster-badge">Пушкинская карта</span>}
      </div>
      <span className="poster-event-price">от {formatPrice(session.price)}</span>
      {session.ticketSession ? (
        <Link to={'/spectacles/dachniki/tickets?session=' + session.ticketSession} className="button">Купить билет</Link>
      ) : <button className="button poster-ticket-disabled" type="button" disabled>Купить билет</button>}
    </li>
  );
}
