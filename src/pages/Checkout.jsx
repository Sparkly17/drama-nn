import React, { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useOutletContext, useSearchParams } from 'react-router-dom';
import { formatPrice } from '../repertoire.js';
import { OrderSummary, purchasePath } from './Purchase.jsx';

const showPage = '/spectacles/dachniki#dates';
const paymentMethods = [
  ['sbp', 'СБП', 'Через приложение банка'],
  ['card', 'Банковская карта', 'Visa, Мир, Mastercard — по правилам сервиса'],
  ['pushkin', 'Пушкинская карта', 'Для 14–22 лет, только спектакли с меткой «ПК»'],
];
const promoCodes = {
  'ТЕАТР10': { amount: 500, label: 'Промокод ТЕАТР10', title: 'Промокод ТЕАТР10 применён' },
  'GIFT-4821-XXXX': { amount: 1000, label: 'Подарочный сертификат', title: 'Подарочный сертификат применён' },
};

export default function Checkout() {
  const order = useOutletContext();
  const navigate = useNavigate();
  const [search] = useSearchParams();
  const [method, setMethod] = useState('');
  const [errors, setErrors] = useState({});
  const [code, setCode] = useState('');
  const [promo, setPromo] = useState(null);
  const [promoError, setPromoError] = useState(false);
  const [status, setStatus] = useState('');
  const [expiredDismissed, setExpiredDismissed] = useState(false);
  const [expiryWarningDismissed, setExpiryWarningDismissed] = useState(false);
  const [triedDemoError, setTriedDemoError] = useState(false);
  const timeout = useRef(null);
  const dialog = useRef(null);
  const discount = Math.min(order.total, promo?.amount || 0);
  const expired = order.seconds === 0;
  const expiring = !expired && order.seconds <= 60;
  const showBookingNotice = expired ? !expiredDismissed : expiring && !expiryWarningDismissed;

  useEffect(() => {
    document.title = 'Оформление заказа — Дачники';
    return () => window.clearTimeout(timeout.current);
  }, []);

  useEffect(() => {
    if (showBookingNotice && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [showBookingNotice]);

  useEffect(() => {
    if (expired) window.clearTimeout(timeout.current);
  }, [expired]);

  if (!order.seats.length) return <Navigate to={order.seatUrl} replace />;

  function applyCode() {
    const value = code.trim().toUpperCase();
    const found = Object.hasOwn(promoCodes, value) ? promoCodes[value] : null;
    setPromo(found);
    setPromoError(!found);
  }

  function pay(event) {
    event.preventDefault();
    if (expired || status === 'pending') return;
    const values = new FormData(event.currentTarget);
    const issues = {};

    if (!String(values.get('name')).trim().includes(' ')) issues.name = 'Укажите имя и фамилию';
    if (!event.currentTarget.elements.email.validity.valid) issues.email = 'Введите корректный e-mail';
    if (String(values.get('phone')).replace(/\D/g, '').length < 10) issues.phone = 'Введите номер телефона';
    if (!method) issues.method = 'Выберите способ оплаты';
    if (!values.get('terms')) issues.terms = 'Подтвердите согласие с правилами';
    if (method === 'pushkin' && !values.get('pushkin')) issues.pushkin = 'Подтвердите условия Пушкинской карты';
    setErrors(issues);
    if (Object.keys(issues).length) {
      setStatus('');
      const firstField = Object.keys(issues)[0];
      event.currentTarget.querySelector('[name="' + firstField + '"]')?.focus();
      return;
    }
    setStatus('pending');
    timeout.current = window.setTimeout(() => {
      if (search.get('payment') === 'error' && !triedDemoError) {
        setTriedDemoError(true);
        setStatus('error');
      } else {
        order.setReceipt({ seats: order.seats, total: order.total - discount });
        navigate(purchasePath + '/success' + order.query, { replace: true });
      }
    }, 850);
  }

  function returnToSeats() {
    order.clearOrder();
    navigate(order.seatUrl);
  }

  function dismissNotice() {
    if (expired) setExpiredDismissed(true);
    else setExpiryWarningDismissed(true);
    dialog.current?.close();
  }

  return (
    <section className="purchase-width purchase-checkout">
      <div className="purchase-top">
        <h1>Оформление заказа</h1>
        <Link to={order.seatUrl}>← Вернуться на сайт театра</Link>
      </div>
      <form className="checkout-grid" onSubmit={pay} noValidate>
        <div className="checkout-fields">
          {status === 'error' && (
            <div className="checkout-message checkout-error" role="alert">
              <img src="./purchase/error.svg" alt="" />
              <div><strong>Оплата не прошла</strong><p>Попробуйте ещё раз или выберите другой способ оплаты. Время брони продолжает идти.</p></div>
            </div>
          )}
          <fieldset>
            <legend>Контактные данные</legend>
            <div className="checkout-contact">
              <label className="checkout-full">Имя и фамилия
                <input name="name" autoComplete="name" placeholder="Например, Анна Иванова" required aria-invalid={Boolean(errors.name)} />
                {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
              </label>
              <label>E-mail
                <input name="email" type="email" autoComplete="email" placeholder="name@example.ru" required aria-invalid={Boolean(errors.email)} />
                {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
                <span className="field-note">В демонстрации билеты на почту не отправляются.</span>
              </label>
              <label>Телефон
                <input name="phone" type="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" required aria-invalid={Boolean(errors.phone)} />
                {errors.phone && <span className="field-error" role="alert">{errors.phone}</span>}
              </label>
            </div>
          </fieldset>

          <fieldset className="checkout-methods">
            <legend>Способ оплаты</legend>
            {paymentMethods.map(([value, name, description]) => (
              <label className="checkout-method" key={value}>
                <input type="radio" name="method" value={value} checked={method === value} onChange={() => setMethod(value)} />
                <img src={'./purchase/radio-' + (method === value ? 'on' : 'off') + '.svg'} alt="" />
                <div><strong>{name}</strong><span>{description}</span></div>
              </label>
            ))}
            {errors.method && <span className="field-error" role="alert">{errors.method}</span>}
          </fieldset>

          <fieldset>
            <legend>Промокод или подарочный сертификат</legend>
            <div className="checkout-promo">
              <label>Код
                <input value={code} onChange={(event) => {
                  setCode(event.target.value);
                  setPromo(null);
                  setPromoError(false);
                }} placeholder="Введите код" aria-invalid={promoError} />
              </label>
              <button type="button" className="button button-outline" onClick={applyCode}>Применить</button>
            </div>
            {promoError && <p className="field-error" role="alert">Промокод или сертификат не найден или срок его действия истёк</p>}
            {promo && <div className="checkout-message checkout-applied" role="status">
              <img src="./purchase/check.svg" alt="" /><div><strong>{promo.title}</strong><p>Скидка {formatPrice(discount)} учтена в сумме заказа.</p></div>
            </div>}
          </fieldset>

          <div className="checkout-consents">
            <label><input type="checkbox" name="terms" />С правилами продажи и возврата билетов ознакомлен(а), даю согласие на обработку персональных данных с целью выполнения данного заказа.</label>
            {errors.terms && <span className="field-error" role="alert">{errors.terms}</span>}
            <label><input type="checkbox" name="pushkin" />С требованием о том, что билет, приобретённый по Пушкинской карте, является именным, ознакомлен(а) и обязуюсь его соблюдать.</label>
            {errors.pushkin && <span className="field-error" role="alert">{errors.pushkin}</span>}
            <label><input type="checkbox" name="newsletter" />Хочу получать новости театра и информацию о предстоящих спектаклях.</label>
          </div>
        </div>

        <OrderSummary order={order} checkout discount={discount} discountLabel={promo?.label}>
          <button type="submit" className={'button purchase-pay' + (status === 'pending' && !expired ? ' purchase-processing' : '')}
            disabled={expired || status === 'pending'}>
            {status === 'pending' && !expired
              ? <><img src="./purchase/spinner.svg" alt="" />Загрузка...</>
              : 'Оплатить ' + formatPrice(order.total - discount)}
          </button>
          <p className="purchase-checkout-notice">Демонстрационная оплата. Деньги не списываются.</p>
        </OrderSummary>
      </form>

      {showBookingNotice && (
        <dialog ref={dialog} className="purchase-dialog" onCancel={dismissNotice} aria-labelledby="booking-status">
          <button type="button" className="seat-preview-close" aria-label="Закрыть" onClick={dismissNotice}><img src="./purchase/close.svg" alt="" /></button>
          <h2 id="booking-status">{expired ? 'Время брони закончилось' : 'Время брони заканчивается'}</h2>
          <p>{expired ? 'Места держались 15 минут, теперь они снова в продаже. Если они ещё свободны, выберите их заново.' : 'До окончания брони осталась минута. Завершите оформление заказа.'}</p>
          <div className="purchase-actions">
            <Link to={showPage} className="button button-outline">К спектаклю</Link>
            {expired
              ? <button type="button" className="button" onClick={returnToSeats}>Выбрать заново</button>
              : <button type="button" className="button" onClick={dismissNotice}>Продолжить</button>}
          </div>
        </dialog>
      )}
    </section>
  );
}
