import React, { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useOutletContext } from 'react-router-dom';
import { BookingExpired, PaymentSteps } from '../components/PaymentLayout.jsx';
import { formatPrice } from '../repertoire.js';
import { formatCountdown, purchasePath } from './Purchase.jsx';

export default function SbpPayment() {
  const order = useOutletContext();
  const navigate = useNavigate();
  const [checking, setChecking] = useState(false);
  const timeout = useRef(null);
  const seconds = Math.max(0, Math.ceil(((order.sbp?.deadline || 0) - order.now) / 1000));
  const checkoutUrl = purchasePath + '/checkout' + order.query;

  useEffect(() => {
    document.title = 'Оплата через СБП — Дачники';
    return () => window.clearTimeout(timeout.current);
  }, []);

  useEffect(() => {
    if (!seconds) window.clearTimeout(timeout.current);
  }, [seconds]);

  if (!order.seats.length) return <Navigate to={order.seatUrl} replace />;
  if (order.receipt) return <Navigate to={purchasePath + '/success' + order.query} replace />;
  if (!order.sbp) return <Navigate to={checkoutUrl} replace />;

  function checkPayment() {
    if (checking || Date.now() >= order.sbp.deadline) return;
    setChecking(true);
    timeout.current = window.setTimeout(() => {
      if (Date.now() >= order.sbp.deadline) return;
      order.setReceipt({ contacts: order.sbp.contacts, seats: order.seats, total: order.sbp.total });
      order.setSbp(null);
      navigate(purchasePath + '/success' + order.query, { replace: true });
    }, 850);
  }

  return (
    <section className="purchase-width sbp-page">
      <PaymentSteps order={order} />
      <div className="sbp-card">
        <h1>Оплата через СБП</h1>
        <p className="sbp-order">Демонстрационный заказ</p>
        <p className="sbp-total">{formatPrice(order.sbp.total)}</p>
        <img className="sbp-qr" src="./purchase/figma-sbp-qr.png" width="252" height="252" alt="Демонстрационный QR-код" />
        <p className="sbp-instructions">Демонстрационный QR-код. Нажмите кнопку ниже, чтобы проверить оплату в прототипе.</p>
        <p className="sbp-timer">
          <img src="./purchase/clock.svg" alt="" />
          {seconds ? 'Код действует ещё ' + formatCountdown(seconds) : 'Срок действия кода истёк'}
        </p>
        {seconds ? (
          <button type="button" className="button" onClick={checkPayment} disabled={checking}>
            {checking ? 'Проверяем оплату…' : 'Я оплатил(а) — проверить'}
          </button>
        ) : (
          <Link className="button" to={order.seconds ? checkoutUrl : order.seatUrl}>
            {order.seconds ? 'Вернуться к оформлению' : 'Выбрать заново'}
          </Link>
        )}
      </div>
      {!order.seconds && <BookingExpired order={order} />}
    </section>
  );
}
