import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const showPage = '/spectacles/dachniki#dates';

export function PaymentSteps({ order }) {
  return (
    <div className="purchase-top">
      <Link to={showPage}>← К спектаклю</Link>
      <ol className="purchase-steps" aria-label="Этапы покупки">
        <li><Link to={order.seatUrl}><span aria-hidden="true">✓</span> Выбор мест</Link></li>
        <li aria-current="step"><span>2</span> Оформление и оплата</li>
      </ol>
    </div>
  );
}

export function BookingExpired({ order }) {
  const dialog = useRef(null);

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog ref={dialog} className="purchase-dialog" aria-labelledby="booking-status">
      <button type="button" className="seat-preview-close" aria-label="Закрыть" onClick={() => dialog.current.close()}>
        <img src="./purchase/close.svg" alt="" />
      </button>
      <h2 id="booking-status">Время брони закончилось</h2>
      <p>Места держались 15 минут, теперь они снова в продаже. Если они ещё свободны, выберите их заново.</p>
      <div className="purchase-actions">
        <Link to={showPage} className="button button-outline">К спектаклю</Link>
        <Link to={order.seatUrl} className="button" onClick={order.clearOrder}>Выбрать заново</Link>
      </div>
    </dialog>
  );
}
