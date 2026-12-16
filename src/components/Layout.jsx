import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link to="/" className="brand" aria-label="Театр драмы имени Горького, главная">
          <span>театр<span className="brand-accent">.</span></span>
          <span>драмы</span>
        </Link>
        <nav className="navigation" aria-label="Основная навигация">
          <NavLink to="/afisha">Афиша</NavLink>
          <Link to="/#visitors">Посетителям</Link>
          <Link to="/#contacts">Контакты</Link>
        </nav>
        <Link to="/afisha" className="button header-ticket">Купить билет <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="contacts" className="site-footer">
      <div className="container footer-content">
        <div>
          <Link to="/" className="brand"><span>театр.</span><span>драмы</span></Link>
          <p>Нижегородский театр драмы<br />имени М. Горького</p>
        </div>
        <div>
          <h2>Посетителям</h2>
          <Link to="/afisha">Афиша</Link>
          <a href="https://www.drama.nnov.ru/bilety">Информация о билетах</a>
        </div>
        <div>
          <h2>Как добраться</h2>
          <p>Нижний Новгород,<br />ул. Большая Покровская, 13</p>
          <a href="https://www.drama.nnov.ru/">Официальный сайт театра ↗</a>
        </div>
      </div>
      <div className="container footer-note">Учебный проект · расписание и цены демонстрационные</div>
    </footer>
  );
}
