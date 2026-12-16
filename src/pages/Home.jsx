import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import UpcomingShows from '../components/UpcomingShows.jsx';

const visitors = [
  ['Пушкинская карта', 'Билеты для 14–22 лет за счёт государства', '/afisha?pushkin=1'],
  ['Подарочный сертификат', 'Подарите вечер в театре', 'https://www.drama.nnov.ru/bilety'],
  ['Как добраться', 'Адрес, парковка и вход для маломобильных', '/#contacts'],
];

const news = [
  ['20 октября', 'Открыли продажи на декабрьские спектакли', 'meshchane'],
  ['15 октября', 'Театр вернулся с гастролей по Поволжью', 'dachniki'],
  ['9 октября', 'Стартовал фестиваль им. М. Горького', 'snezhnaya-koroleva'],
];

export default function Home() {
  useEffect(() => {
    document.title = 'Нижегородский театр драмы имени М. Горького';
  }, []);

  return (
    <div className="figma-home">
      <section className="purchase-width home-featured">
        <div className="home-featured-copy">
          <span className="home-premiere">ПРЕМЬЕРА</span>
          <h1>На дне</h1>
          <p>Максим Горький · Драма · 16+ · 2 ч 40 мин</p>
          <time dateTime="2026-10-24T19:00">24 октября, 19:00</time>
          <div className="actions">
            <Link to="/afisha" className="button">Купить билет</Link>
            <button type="button" className="button button-outline home-static-button" disabled>Подробнее</button>
          </div>
        </div>
        <img className="home-featured-placeholder" src="./purchase/home-photo.svg" alt="" />
        <img className="home-featured-indicator" src="./purchase/home-slider.svg" alt="" />
        <div className="home-featured-arrows">
          <button type="button" disabled aria-label="Предыдущий спектакль">←</button>
          <button type="button" disabled aria-label="Следующий спектакль">→</button>
        </div>
      </section>

      <UpcomingShows />

      <section id="visitors" className="purchase-width home-visitors">
        <h2>Посетителям</h2>
        <div className="visitor-grid">
          {visitors.map(([title, description, href]) => (
            <article key={title} className="visitor-card">
              <img src="./purchase/home-visitor.svg" alt="" />
              <h3>{title}</h3>
              <p>{description}</p>
              {href.startsWith('/') ?
                <Link className="text-link" to={href} aria-label={title}>Подробнее <span aria-hidden="true">→</span></Link> :
                <a className="text-link" href={href} aria-label={title}>Подробнее <span aria-hidden="true">→</span></a>}
            </article>
          ))}
        </div>
      </section>

      <section id="news" className="purchase-width home-news">
        <div className="section-heading">
          <h2>Новости</h2>
          <a className="text-link" href="https://www.drama.nnov.ru/novosti">Все новости →</a>
        </div>
        <div className="news-grid">
          {news.map(([date, title, image]) => (
            <article key={title}>
              <img src={'./photos/figma-' + image + '.png'} alt="" loading="lazy" />
              <p>{date}</p>
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
