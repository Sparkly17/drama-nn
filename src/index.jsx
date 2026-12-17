import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Poster from './pages/Poster.jsx';
import ShowPage from './pages/ShowPage.jsx';
import { Purchase, PurchaseSuccess, SeatsPage } from './pages/Purchase.jsx';
import Checkout from './pages/Checkout.jsx';
import SbpPayment from './pages/SbpPayment.jsx';
import { PurchaseHeader, PurchaseFooter } from './components/PurchaseLayout.jsx';
import '@fontsource-variable/inter';
import './stylesheets/purchase.scss';
import './stylesheets/poster.scss';
import './stylesheets/figma-pages.scss';
import './stylesheets/common.scss';
import './stylesheets/pages.scss';

function RouteLayout() {
  const { pathname, hash } = useLocation();
  const route = pathname.replace(/\/$/, '') || '/';

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  const isHome = route === '/';
  const isPurchase = route.startsWith('/spectacles/dachniki/tickets');
  const compactFooter = !isHome && !isPurchase;

  return (
    <div className={isHome ? 'purchase-layout home-layout' : 'purchase-layout'}>
      <PurchaseHeader activePoster={!isHome && !route.endsWith('/checkout') && !route.endsWith('/success') && !route.endsWith('/sbp')} />
      {isPurchase ? <Outlet /> : <main id="content" className="purchase-main"><Outlet /></main>}
      <PurchaseFooter compact={compactFooter} />
    </div>
  );
}

function NotFound() {
  return (
    <section className="container page-section">
      <h1>Страница не найдена</h1>
      <Link to="/afisha">Перейти к афише</Link>
    </section>
  );
}

const base = import.meta.env.BASE_URL;
if ([base, base.replace(/\/$/, '')].includes(window.location.pathname) && window.location.hash.startsWith('#/')) {
  const legacyPath = new URL(base + window.location.hash.slice(2), window.location.origin);
  const search = new URLSearchParams(window.location.search);
  legacyPath.searchParams.forEach((value, key) => search.set(key, value));
  legacyPath.search = search.toString();
  window.history.replaceState(window.history.state, '', legacyPath.pathname + legacyPath.search + legacyPath.hash);
}

createRoot(document.getElementById('app')).render(
  <BrowserRouter basename={base} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <Routes>
      <Route element={<RouteLayout />}>
        <Route index element={<Home />} />
        <Route path="afisha" element={<Poster />} />
        <Route path="spectacles/:showId" element={<ShowPage />} />
        <Route path="spectacles/dachniki/tickets" element={<Purchase />}>
          <Route index element={<SeatsPage />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="sbp" element={<SbpPayment />} />
          <Route path="success" element={<PurchaseSuccess />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
