import EventRow from '../components/EventRow.jsx';
import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { formatDate } from '../repertoire.js';
import { posterSchedule } from '../posterSchedule.js';

const initialDate = '2026-10-20';
const pageSize = 6;
const filters = [
  ['genre', 'Жанр', ['Драма', 'Комедия', 'Водевиль', 'Буффонада', 'Сказка', 'Трагедия', 'Мюзикл', 'Музыкально-поэтическая композиция'].map((name) => [name, name])],
  ['age', 'Возраст', [['6+', '6+'], ['12+', '12+'], ['16+', '16+'], ['18+', '18+']]],
  ['price', 'Цена', [['600', 'До 600 ₽'], ['800', 'До 800 ₽'], ['1000', 'До 1 000 ₽']]],
];

function addDays(date, days) {
  const utc = new Date(date);
  utc.setUTCDate(utc.getUTCDate() + days);
  return utc.toISOString().slice(0, 10);
}

function PosterFilter({ id, label, options, value, open, onToggle, onApply, onClose }) {
  const [draft, setDraft] = useState(value);
  const slot = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!slot.current?.contains(event.target)) onClose();
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open, onClose]);

  function toggle() {
    setDraft(value);
    onToggle();
  }

  return (
    <div className="poster-filter-slot" ref={slot} onKeyDown={(event) => {
      if (event.key === 'Escape') {
        event.currentTarget.querySelector('button').focus();
        onClose();
      }
    }}>
      <button type="button" className={'poster-filter poster-filter-' + id} aria-expanded={open} aria-controls={'poster-panel-' + id} onClick={toggle}>
        {label}{value && <span className="poster-filter-count">1</span>}
      </button>
      {open && (
        <div className="poster-filter-panel" id={'poster-panel-' + id}>
          {options.map(([option, name]) => (
            <label key={option}>
              <input type="checkbox" checked={draft === option} onChange={(event) => setDraft(event.target.checked ? option : '')} />
              {name}
            </label>
          ))}
          <div className="poster-filter-actions">
            <button type="button" onClick={() => setDraft('')}>Сбросить</button>
            <button className="button" type="button" onClick={() => { onApply(draft); onClose(); }}>Показать</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Poster() {
  const [search, setSearch] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [start, setStart] = useState(initialDate);
  const [day, setDay] = useState('');
  const [premieres, setPremieres] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  const [values, setValues] = useState({});
  const [openFilter, setOpenFilter] = useState('');
  const pushkin = search.get('pushkin') === '1';

  useEffect(() => {
    document.title = 'Афиша — Театр драмы имени М. Горького';
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  const calendar = Array.from({ length: 14 }, (_, index) => addDays(start, index));
  const end = calendar.at(-1);
  const daysWithShows = new Set(posterSchedule.map((session) => session.date));
  const visible = posterSchedule.filter((session) =>
    session.date >= start && session.date <= end &&
    (!day || session.date === day) &&
    (!premieres || session.premiere) &&
    (!values.genre || session.genre === values.genre) &&
    (!values.age || session.age === values.age) &&
    (!values.price || session.price <= Number(values.price)) &&
    (!pushkin || session.pushkin)
  );
  const month = formatDate(start, { month: 'long', year: 'numeric' }).replace(/\s*г\.$/, '');
  const count = visible.length;
  const countLabel = { one: 'спектакль', few: 'спектакля', many: 'спектаклей' }[new Intl.PluralRules('ru').select(count)];

  function shiftDates(change) {
    setStart(addDays(start, change));
    setDay('');
    setLimit(pageSize);
  }

  function changePushkin(checked) {
    setSearch(checked ? { pushkin: '1' } : {}, { replace: true });
    setLimit(pageSize);
  }

  function clearFilters() {
    setDay('');
    setPremieres(false);
    setValues({});
    changePushkin(false);
  }

  return (
    <section className="purchase-width poster-page">
      <p className="poster-breadcrumb"><Link to="/">Главная</Link> / Афиша</p>
      <h1>Афиша</h1>
      <div className="poster-tabs" role="group" aria-label="Тип спектаклей">
        <button type="button" aria-pressed={!premieres} onClick={() => { setPremieres(false); setLimit(pageSize); }}>Все спектакли</button>
        <button type="button" aria-pressed={premieres} onClick={() => { setPremieres(true); setLimit(pageSize); }}>Премьеры</button>
      </div>
      <div className="poster-calendar">
        <div className="poster-calendar-head">
          <strong>{month}</strong>
          <div className="poster-calendar-arrows">
            <button type="button" aria-label="Предыдущие даты" onClick={() => shiftDates(-14)}><img src="./purchase/afisha-prev.svg" alt="" /></button>
            <button type="button" aria-label="Следующие даты" onClick={() => shiftDates(14)}><img src="./purchase/afisha-next.svg" alt="" /></button>
          </div>
        </div>
        <div className="poster-calendar-days" aria-label="Дни спектаклей">
          {calendar.map((date) => (
            <button key={date} type="button" aria-pressed={day === date} disabled={!daysWithShows.has(date)}
              aria-label={formatDate(date, { day: 'numeric', month: 'long', weekday: 'long' })}
              onClick={() => { setDay(day === date ? '' : date); setLimit(pageSize); }}>
              <strong>{Number(date.slice(-2))}</strong><span>{formatDate(date, { weekday: 'short' })}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="poster-filters">
        {filters.map(([id, label, options]) => (
          <PosterFilter key={id} id={id} label={label} options={options} value={values[id] || ''}
            open={openFilter === id} onToggle={() => setOpenFilter(openFilter === id ? '' : id)}
            onClose={() => setOpenFilter((current) => current === id ? '' : current)}
            onApply={(value) => { setValues({ ...values, [id]: value }); setLimit(pageSize); }} />
        ))}
        <label className="poster-pushkin">
          <input type="checkbox" role="switch" checked={pushkin} onChange={(event) => changePushkin(event.target.checked)} />
          <span aria-hidden="true" /> По Пушкинской карте
        </label>
        <p className="poster-results" aria-live="polite">{loading ? 'Загружаем афишу…' : count ? 'Найдено ' + count + ' ' + countLabel : 'Ничего не найдено'}</p>
      </div>
      {(day || Object.values(values).some(Boolean) || pushkin) && (
        <div className="poster-active-filters" aria-label="Применённые фильтры">
          {day && <button type="button" onClick={() => setDay('')}>{formatDate(day, { day: 'numeric', month: 'long' })} ×</button>}
          {filters.map(([id, , options]) => values[id] && (
            <button type="button" key={id} onClick={() => setValues({ ...values, [id]: '' })}>
              {options.find(([value]) => value === values[id])?.[1]} ×
            </button>
          ))}
          {pushkin && <button type="button" onClick={() => changePushkin(false)}>По Пушкинской карте ×</button>}
          <button type="button" onClick={clearFilters}>Сбросить всё</button>
        </div>
      )}
      {loading ? (
        <ul className="poster-results-list poster-skeleton" aria-hidden="true">
          {Array.from({ length: pageSize }, (_, index) => (
            <li className="poster-event" key={index}>
              <span className="poster-event-date"><i /><i /></span>
              <i className="poster-event-time" />
              <i className="poster-event-image" />
              <span className="poster-event-info"><i /><i /></span>
              <i className="poster-event-price" />
              <i className="poster-skeleton-ticket" />
            </li>
          ))}
        </ul>
      ) : visible.length ? (
        <ul className="poster-results-list">
          {visible.slice(0, limit).map((session) => (
            <EventRow key={session.id} session={session} />
          ))}
        </ul>
      ) : (
        <div className="poster-empty">
          <h2>Ничего не нашли</h2>
          <p>На выбранные даты нет спектаклей с такими фильтрами. Измените даты или сбросьте фильтры.</p>
          <div>
            <button className="button" type="button" onClick={clearFilters}>Сбросить фильтры</button>
            <button className="button button-outline" type="button" onClick={() => { clearFilters(); setStart(initialDate); }}>Вся афиша</button>
          </div>
        </div>
      )}
      {!loading && limit < count && (
        <button className="button button-outline poster-more" type="button" onClick={() => setLimit(limit + pageSize)}>Показать ещё</button>
      )}
    </section>
  );
}
