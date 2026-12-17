import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate, formatPrice } from '../repertoire.js';

export default function EventRow({ session }) {
  const showUrl = session.title === 'На дне'
    ? '/spectacles/na-dne'
    : '/spectacles/dachniki' + (session.ticketSession ? '?session=' + session.ticketSession + '#dates' : '');
  const ticketUrl = '/spectacles/dachniki/tickets' + (session.ticketSession ? '?session=' + session.ticketSession : '');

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
        <h2><Link className="poster-event-link" to={showUrl}>{session.title}</Link></h2>
        <p>{session.genre} · {session.age}</p>
        {session.pushkin && <span className="poster-badge">Пушкинская карта</span>}
      </div>
      <span className="poster-event-price">от {formatPrice(session.price)}</span>
      <Link to={ticketUrl} className="button">Купить билет</Link>
    </li>
  );
}
