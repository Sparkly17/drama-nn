import React from 'react';
import { Link } from 'react-router-dom';

const footerGroups = [
  ['Театр', [['История', '/about'], ['Труппа и коллектив', '/about'], ['Фестивали', '/about'], ['Вакансии', '/about'], ['Контакты', '/about']]],
  ['Посетителям', [['Как купить билет', '/afisha'], ['Возврат и обмен', '/bilety'], ['Пушкинская карта', '/afisha?pushkin=1'], ['Подарочный сертификат', '/bilety'], ['Доступная среда', '/about']]],
  ['Медиа', [['Новости', '/#news'], ['Пресса о нас', '/about/pressa'], ['Фото и видео', '/spectacles/dachniki#show-gallery']]],
  ['Официальная информация', [['Документы', '/about'], ['Независимая оценка качества', '/about']]],
];

export function PurchaseHeader({ activePoster = true }) {
  return (
    <header className="purchase-header">
      <div className="purchase-width purchase-header-inner">
        <nav aria-label="Основная навигация">
          <Link className={activePoster ? 'purchase-current' : undefined} to="/afisha">Афиша</Link>
          <Link to="/#visitors">Посетителям</Link>
          <Link to="/#contacts">Театр</Link>
        </nav>
        <Link className="purchase-logo" to="/" aria-label="На главную"><img src="./purchase/figma-theatre-logo.svg" alt="" width="102" height="62" /></Link>
        <div className="purchase-header-actions">
          <Link to="/afisha">Поиск</Link>
          <Link className="button" to="/afisha">Купить билет</Link>
        </div>
      </div>
    </header>
  );
}

export function PurchaseFooter({ compact = false }) {
  return (
    <footer id="contacts" className={'purchase-footer' + (compact ? ' purchase-footer-poster' : '')}>
      <div className="purchase-width">
        <div className={'purchase-footer-grid' + (compact ? ' purchase-footer-compact' : '')}>
          {footerGroups.filter(([title]) => !compact || title !== 'Медиа').map(([title, links]) => (
            <div key={title}>
              <h2>{title}</h2>
              {links.map(([label, path]) => ['/about', '/bilety', '/about/pressa'].includes(path) ? <span key={label}>{label}</span> : <Link key={label} to={path}>{label}</Link>)}
            </div>
          ))}
        </div>
        <p className="purchase-footer-copy">© Нижегородский государственный академический театр драмы</p>
      </div>
    </footer>
  );
}
