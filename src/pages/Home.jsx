import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import UpcomingShows from '../components/UpcomingShows.jsx';
import { naDnePhoto } from '../repertoire.js';

const visitors = [
  ['Пушкинская карта', '', '/afisha?pushkin=1'],
  ['Подарочный сертификат', 'Подарите вечер в театре'],
  ['Как добраться', 'Адрес, парковка и вход для маломобильных', '/#contacts'],
];

const news = [
  ['20 октября', 'Открыли продажи на декабрьские спектакли', 'meshchane'],
  ['15 октября', 'Театр вернулся с гастролей по Поволжью', 'dachniki'],
  ['9 октября', 'Стартовал фестиваль им. М. Горького', 'pattern'],
];

export default function Home() {
  const [certificateOpen, setCertificateOpen] = useState(false);

  useEffect(() => {
    document.title = 'Нижегородский театр драмы имени М. Горького';
  }, []);

  return (
    <div className="figma-home">
      <section className="home-featured">
        <img className="home-featured-photo" src={naDnePhoto} alt="" fetchPriority="high" />
        <div className="purchase-width home-featured-inner">
          <div className="home-featured-copy">
            <span className="home-premiere">ПРЕМЬЕРА</span>
            <h1>На дне</h1>
            <time dateTime="2026-10-20T19:00">20 октября, 19:00</time>
            <div className="actions">
              <Link to="/afisha" className="button">Купить билет</Link>
              <Link to="/spectacles/na-dne" className="button button-outline">Подробнее</Link>
            </div>
          </div>
          <img className="home-featured-indicator" src="./purchase/home-slider.svg" alt="" />
          <div className="home-featured-arrows">
            <button type="button" disabled aria-label="Предыдущий спектакль">←</button>
            <button type="button" disabled aria-label="Следующий спектакль">→</button>
          </div>
        </div>
      </section>

      <UpcomingShows />

      <section id="visitors" className="purchase-width home-visitors">
        <div className="section-heading">
          <h2>Посетителям</h2>
        </div>
        <div className="visitor-grid">
          {visitors.map(([title, description, href]) => (
            <article key={title} className="visitor-card">
              <h3>{title}</h3>
              {description && <p>{description}</p>}
              {href ? (
                <Link className="text-link" to={href} aria-label={title}>Подробнее <span aria-hidden="true">→</span></Link>
              ) : (
                <>
                  <button type="button" className="text-link certificate-details" aria-controls="certificate-info"
                    aria-expanded={certificateOpen} onClick={() => setCertificateOpen(!certificateOpen)}>
                    Подробнее <span aria-hidden="true">→</span>
                  </button>
                  <p id="certificate-info" hidden={!certificateOpen}>Попробуйте сертификат при оформлении заказа с тестовым кодом GIFT-4821-XXXX.</p>
                </>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="news" className="purchase-width home-news">
        <div className="section-heading">
          <h2>Новости</h2>
        </div>
        <div className="news-grid">
          {news.map(([date, title, image]) => (
            <article key={title}>
              <img src={image === 'pattern' ? './purchase/figma-news-pattern.png' : './photos/figma-' + image + '.png'} alt="" loading="lazy" />
              <p>{date}</p>
              <h3>{title}</h3>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
