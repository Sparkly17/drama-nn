import React, { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { formatPrice } from '../repertoire.js';

const showSessions = [
  ['oct-24-dachniki', '2026-10-24', '24 октября, сб', '19:00', 'Осталось 194 места', 700],
  ['oct-29-dachniki', '2026-10-29', '29 октября, чт', '19:00', 'Осталось 120 мест', 800],
  ['oct-31-dachniki', '2026-10-31', '31 октября, сб', '18:00', 'Осталось 8 мест', 1200],
  ['nov-07-dachniki', '2026-11-07', '7 ноября, сб', '19:00', 'Много мест', 800],
];

const cast = [
  ['Иван Петров', 'Режиссёр'],
  ['Анна Смирнова', 'Художник'],
  ['Михаил Орлов', 'Роль'],
  ['Елена Кузнецова', 'Роль'],
  ['Дмитрий Волков', 'Роль'],
  ['Сергей Белов', 'Роль'],
];

const related = [
  ['Мещане', 'Драма · 16+', 'meshchane'],
  ['На дне', 'Драма · 16+', 'na-dne'],
  ['Егор Булычов', 'Драма · 16+', 'egor-bulychov'],
  ['Старший сын', 'Комедия · 12+', 'starshiy-syn'],
];

export default function ShowPage() {
  const { showId } = useParams();
  const [search] = useSearchParams();
  const isDachniki = showId === 'dachniki';
  const dateId = search.get('session') || showSessions[0][0];

  useEffect(() => {
    document.title = (isDachniki ? 'Дачники' : 'Спектакль не найден') + ' — Театр драмы имени М. Горького';
  }, [isDachniki]);

  if (!isDachniki) {
    return (
      <section className="container page-section">
        <h1>Спектакль не найден</h1>
        <Link to="/afisha">Вернуться к афише</Link>
      </section>
    );
  }

  return (
    <div className="figma-show">
      <section className="show-featured">
        <img src="./photos/figma-dachniki-hero.png" alt="" fetchPriority="high" />
        <div className="purchase-width show-featured-content">
          <p className="show-breadcrumb"><Link to="/">Главная</Link> / <Link to="/afisha">Афиша</Link> / Дачники</p>
          <div className="show-featured-title">
            <p>Максим Горький</p>
            <h1>Дачники</h1>
            <ul className="show-badges">
              <li>Драма</li><li>16+</li><li>2 ч 40 мин</li><li>Пушкинская карта</li>
            </ul>
            <div className="actions">
              <Link className="button" to={'/spectacles/dachniki/tickets?session=' + dateId}>Купить билет</Link>
              <a className="button button-outline" href="#/spectacles/dachniki#show-gallery">▸ Трейлер</a>
            </div>
          </div>
        </div>
      </section>
      <div className="purchase-width show-content">
        <section className="show-overview">
          <div>
            <h2>О спектакле</h2>
            <p>Здесь будет аннотация спектакля от театра: о чём постановка и почему её стоит увидеть. В прототипе — демонстрационный текст. Длительность, премьера и состав — тоже демонстрационные данные.</p>
          </div>
          <dl>
            {[['Жанр', 'Драма'], ['Длительность', '2 ч 40 мин, 1 антракт'], ['Возраст', '16+'], ['Премьера', '12 сентября 2025'], ['Режиссёр', 'Иван Петров']].map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>

        <section id="dates">
          <div className="section-heading"><h2>Ближайшие даты</h2><Link to="/afisha">Все даты →</Link></div>
          <ul className="show-date-list">
            {showSessions.map(([id, date, label, time, availability, price]) => (
              <li key={id}>
                <time dateTime={date + 'T' + time}>{label}</time><strong>{time}</strong>
                <span className="show-availability">{availability}</span>
                <span>от {formatPrice(price)}</span>
                <Link className="button button-outline" to={'/spectacles/dachniki/tickets?session=' + id}>Выбрать места</Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="show-cast">
          <div className="section-heading"><h2>Создатели и состав</h2><a href="#/spectacles/dachniki#show-cast">Весь состав →</a></div>
          <ul className="show-cast-list">
            {cast.map(([name, role], index) => (
              <li key={name}>
                <img src={'./photos/figma-dachniki-cast-' + (index + 1) + '.png'} alt="" loading="lazy" />
                <strong>{name}</strong><span>{role}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="show-gallery">
          <h2>Фото и видео</h2>
          <div className="show-gallery">
            <div className="show-gallery-main"><img src="./photos/figma-dachniki-gallery.png" alt="Фото постановки «Дачники»" loading="lazy" /><span>▸ Видео</span></div>
            <img src="./photos/figma-dachniki.png" alt="Актёры на сцене" loading="lazy" />
            <div className="show-gallery-close-up"><img src="./photos/figma-dachniki.png" alt="Крупный план артиста" loading="lazy" /></div>
          </div>
        </section>

        <section>
          <h2>Похожие спектакли</h2>
          <div className="show-related">
            {related.map(([title, description, image]) => (
              <article key={title}>
                <img src={'./photos/figma-' + image + '.png'} alt="" loading="lazy" />
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
