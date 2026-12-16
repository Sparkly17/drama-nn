import React from 'react';
import { Link } from 'react-router-dom';

const theatre = 'https://www.drama.nnov.ru';
const footerGroups = [
  ['Театр', [['История', '/about'], ['Труппа и коллектив', '/about'], ['Фестивали', '/about'], ['Вакансии', '/about'], ['Контакты', '/about']]],
  ['Посетителям', [['Как купить билет', '/bilety'], ['Возврат и обмен', '/bilety'], ['Пушкинская карта', '/bilety'], ['Подарочный сертификат', '/bilety'], ['Доступная среда', '/about']]],
  ['Медиа', [['Новости', '/novosti'], ['Пресса о нас', '/about/pressa'], ['Фото и видео', '/novosti']]],
  ['Официальная информация', [['Документы', '/about'], ['Независимая оценка качества', '/about']]],
];

export function PurchaseHeader({ seatPage, activePoster = true }) {
  return (
    <header className="purchase-header">
      <div className="purchase-width purchase-header-inner">
        <nav aria-label="Основная навигация">
          <Link className={seatPage && activePoster ? 'purchase-current' : undefined} to="/afisha">Афиша</Link>
          <Link to="/#visitors">Посетителям</Link>
          <Link to="/#contacts">Театр</Link>
          <Link to="/#news">Медиа</Link>
        </nav>
        {!seatPage && <Link className="purchase-logo" to="/" aria-label="На главную">ЛОГО</Link>}
        <div className="purchase-header-actions">
          <Link to="/afisha">Поиск</Link>
          <a href={theatre}>Версия для слабовидящих</a>
          <Link className="button" to="/afisha">Купить билет</Link>
        </div>
      </div>
    </header>
  );
}

export function PurchaseFooter({ compact = false, light = false }) {
  return (
    <footer id="contacts" className={'purchase-footer' + (compact ? ' purchase-footer-poster' : '') + (light ? ' home-footer' : '')}>
      <div className="purchase-width">
        <div className={'purchase-footer-grid' + (compact ? ' purchase-footer-compact' : '')}>
          {footerGroups.filter(([title]) => !compact || title !== 'Медиа').map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              {links.map(([label, path]) => <a key={label} href={theatre + path}>{label}</a>)}
            </div>
          ))}
        </div>
        {light ? (
          <div className="home-footer-base">
            <p>Нижегородский театр драмы им. М. Горького · ул. Большая Покровская, 13</p>
            <img src="./purchase/home-social.svg" alt="" />
          </div>
        ) : <Link to="/">Театр драмы</Link>}
      </div>
    </footer>
  );
}
