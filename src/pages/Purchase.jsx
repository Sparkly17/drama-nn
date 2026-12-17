import RelatedShows from '../components/RelatedShows.jsx';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Navigate, Outlet, useOutletContext, useSearchParams } from 'react-router-dom';
import { formatDate, formatPrice } from '../repertoire.js';
import { boxLabels, purchaseSeats, rowLabels } from '../purchaseHall.js';

const showPath = '/spectacles/dachniki';
export const purchasePath = showPath + '/tickets';
const bookingLength = 15 * 60 * 1000;
const ticketPlural = new Intl.PluralRules('ru');

const dates = [
  ['oct-24-dachniki', '2026-10-24', '19:00'],
  ['oct-26', '2026-10-26', '19:00'],
  ['oct-29-dachniki', '2026-10-29', '19:00'],
  ['oct-31-dachniki', '2026-10-31', '18:00'],
  ['nov-07-dachniki', '2026-11-07', '19:00'],
];
const seatViewPhotos = {
  161: 'amphitheatre-6-15',
  233: 'amphitheatre-9-9',
  250: 'balcony-1-10',
  291: 'balcony-3-51',
  341: 'mezzanine-8-1',
  394: 'benoir-2-3',
  457: 'parterre-2-11',
  558: 'parterre-7-20',
  574: 'parterre-7-4',
  690: 'parterre-13-8',
};

const regions = [
  ['Партер', 438, 98, 34],
  ['Ложи бенуара', 438, 356, 47],
  ['Балкон', 438, 449, 34],
  ['Амфитеатр', 438, 534, 42],
  ['Ложи бельэтажа', 42, 235, 32],
  ['Ложи бельэтажа', 824, 235, 32],
];
const zoneDetails = {
  'Партер': ['Нижний ярус перед сценой. В центре вид открывается прямо на сцену.', 'parterre-7-4'],
  'Ложи бенуара': ['Боковые ложи рядом с партером. Сцена видна под углом.', 'benoir-2-3'],
  'Балкон': ['Места выше партера. Сцену видно сверху.', 'balcony-1-10'],
  'Амфитеатр': ['Приподнятые ряды в глубине зала. Отсюда хорошо видна сцена целиком.', 'amphitheatre-6-15'],
  'Ложи бельэтажа': ['Ложи на уровне бельэтажа. На сцену смотришь сверху и сбоку.', 'mezzanine-8-1'],
};
const seatColors = ['#907AE0', '#2E73D2', '#3FA7A0', '#C3DB57', '#E691DF', '#DE4F6D'];
const priceLevels = [700, 800, 900, 1100, 1300, 1500];

function seatStatus(seat, availability) {
  if (availability === 'occupied') return 'occupied';
  if (availability === 'mixed' && !Object.hasOwn(seatViewPhotos, seat.id)) {
    return seat.price === 700 ? 'unavailable' : 'occupied';
  }
  return 'available';
}

function formatSeatCount(count) {
  const label = { one: 'место', few: 'места', many: 'мест' }[ticketPlural.select(count)];
  return count + ' ' + label;
}

function asset(name) {
  return './purchase/' + name + '.svg';
}

export function seatTitle(seat) {
  return [seat.section, seat.row !== '—' && 'ряд ' + seat.row, 'место ' + seat.number].filter(Boolean).join(' · ');
}

export function Purchase() {
  const [search] = useSearchParams();
  const date = dates.find(([id]) => id === search.get('session')) || dates[0];
  const availability = search.get('availability');
  return <PurchaseOrder key={date[0] + ':' + availability} date={date} search={search} availability={availability} />;
}

function PurchaseOrder({ date, search, availability }) {
  const [seats, setSeats] = useState([]);
  const [deadline, setDeadline] = useState(0);
  const [now, setNow] = useState(Date.now);
  const [sbp, setSbp] = useState(null);
  const [receipt, setReceipt] = useState(null);
  const dateLabel = formatDate(date[1], { day: 'numeric', month: 'long' }) + ', ' +
    formatDate(date[1], { weekday: 'short' }) + ' · ' + date[2];

  useEffect(() => {
    if (!deadline || receipt) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [deadline, receipt]);

  function selectSeat(seat) {
    if (seatStatus(seat, availability) !== 'available') return;
    if (!seats.length || receipt || Date.now() >= deadline) {
      const currentTime = Date.now();
      setNow(currentTime);
      setDeadline(currentTime + (import.meta.env.DEV && search.get('booking') === 'short' ? 12000 : bookingLength));
      setSeats([seat]);
      setSbp(null);
      setReceipt(null);
    } else if (!seats.some((item) => item.id === seat.id)) {
      setSeats([...seats, seat]);
    }
  }

  function removeSeat(id) {
    setSeats((items) => items.filter((item) => item.id !== id));
  }

  function clearOrder() {
    setSeats([]);
    setDeadline(0);
    setSbp(null);
    setReceipt(null);
  }

  const seconds = Math.max(0, Math.ceil((deadline - now) / 1000));
  function seatUrlFor(id) {
    const params = new URLSearchParams({ session: id });
    if (availability === 'mixed' || availability === 'occupied') params.set('availability', availability);
    return purchasePath + '?' + params;
  }

  const order = {
    seats, availability, seatUrlFor, date, dateLabel, selectSeat, removeSeat, clearOrder, receipt, setReceipt,
    deadline, now, sbp, setSbp, seconds, total: seats.reduce((sum, seat) => sum + seat.price, 0),
    query: '?' + search.toString(),
    seatUrl: seatUrlFor(date[0]),
  };
  return <main className="purchase-main"><Outlet context={order} /></main>;
}

export function formatCountdown(seconds) {
  return String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
}

export function BookingTimer({ seconds }) {
  const time = formatCountdown(seconds);
  const warning = seconds > 0 && seconds <= 120;
  return (
    <div className={'booking-timer' + (seconds === 0 ? ' booking-expired' : warning ? ' booking-warning' : '')}>
      <img src={asset('clock')} alt="" />
      {seconds === 0 ? 'Время брони истекло' : warning ? 'Осталось ' + time + ' — завершите оплату' : 'Бронь: ' + time}
    </div>
  );
}

export function OrderSummary({ order, checkout = false, loading = false, discount = 0, discountLabel, children }) {
  const ticketCount = order.seats.length;
  const ticketLabel = { one: 'билет', few: 'билета', many: 'билетов' }[ticketPlural.select(ticketCount)] || 'билета';
  return (
    <aside className={'purchase-summary' + (checkout ? ' purchase-summary-checkout' : '')}>
      {checkout && <BookingTimer seconds={order.seconds} />}
      <h2>Ваш заказ</h2>
      <p className="purchase-show-name">Дачники</p>
      <p className="purchase-date-label">{order.dateLabel}</p>
      {order.seats.length ? (
        <ul className="purchase-items">
          {order.seats.map((seat) => (
            <li key={seat.id}>
              <span>{seatTitle(seat)}</span><span>{formatPrice(seat.price)}</span>
              {!checkout && <button type="button" aria-label={'Убрать: ' + seatTitle(seat)} onClick={() => order.removeSeat(seat.id)}>
                <img src={asset('close')} alt="" />
              </button>}
            </li>
          ))}
        </ul>
      ) : loading ? <div className="purchase-loading-divider" /> : <p className="purchase-empty">{order.availability === 'occupied' ? 'На этот сеанс нет свободных мест' : 'Нажмите на свободное место на схеме'}</p>}
      {checkout && <p className="purchase-fee"><span>Сервисный сбор</span><span>0 ₽</span></p>}
      {discount > 0 && <p className="purchase-fee"><span>{discountLabel}</span><span>−{formatPrice(discount)}</span></p>}
      {order.seats.length > 0 && (
        <p className="purchase-total"><span>{checkout ? 'К оплате' : 'Итого · ' + ticketCount + ' ' + ticketLabel}</span><strong>{formatPrice(order.total - discount)}</strong></p>
      )}
      {children}
    </aside>
  );
}

function SeatMap({ order, active, onSeat, onZone }) {
  const [zoom, setZoom] = useState(1);
  const [tooltip, setTooltip] = useState(null);
  const viewport = useRef(null);

  function showTooltip(seat, element) {
    const bounds = viewport.current.getBoundingClientRect();
    const target = element.getBoundingClientRect();
    setTooltip({
      seat,
      left: Math.max(12, Math.min(target.left - bounds.left - 100, bounds.width - 287)),
      top: target.bottom - bounds.top + 6,
    });
  }

  function changeZoom(value) {
    setTooltip(null);
    setZoom(value);
    if (value === 1) viewport.current?.scrollTo(0, 0);
  }

  return (
    <div className="purchase-map">
      <div className="purchase-map-viewport" ref={viewport} onScroll={() => setTooltip(null)}>
        <svg viewBox="0 0 888 684" role="group" className="purchase-map-plan" style={{ width: zoom * 100 + '%' }} aria-label="Интерактивная схема зала">
          <image href={asset('stage')} x="248.2" y="17.8" width="377.4" height="43.2615" />
          <text x="437" y="32" fill="#fff" textAnchor="middle" className="map-stage-name">СЦЕНА</text>
          <text x="190" y="42" className="map-small-label">Левая сторона</text>
          <text x="632" y="42" className="map-small-label">Правая сторона</text>
          {regions.map(([name, x, y, iconOffset]) => (
            <g key={name + x} className="map-zone">
              {name === 'Ложи бельэтажа'
                ? <text x={x} y={y} textAnchor="middle"><tspan x={x}>ЛОЖИ</tspan><tspan x={x} dy="9">БЕЛЬЭТАЖА</tspan></text>
                : <text x={x} y={y} textAnchor="middle">{name.toUpperCase()}</text>}
              <g role="button" tabIndex={0} aria-label={'О зоне «' + name + '»'} className="map-zone-info"
                onClick={() => onZone(name)} onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onZone(name); }
                }}>
                <rect x={x + iconOffset - 10} y={y - 14} width="20" height="20" rx="4" fill="transparent" />
                <image href={asset('info')} x={x + iconOffset - 6} y={y - 10} width="12" height="12" />
              </g>
            </g>
          ))}
          {rowLabels.map(([row, x, y]) => <text key={row + ':' + x} x={x} y={y} className="map-row-number" textAnchor="middle">{row}</text>)}
          {boxLabels.map(([label, x, y, filled], index) => (
            <g key={index}>
              <rect x={x - 5} y={y - 5} width="10" height="10" rx="1" fill={filled ? '#22356e' : '#f9fbfe'} stroke={filled ? '#22356e' : '#cbd5e5'} strokeWidth=".55" />
              <text x={x} y={y + 2} className="map-small-label" textAnchor="middle" style={{ fill: filled ? '#fff' : undefined }}>{label}</text>
            </g>
          ))}
          {purchaseSeats.map((seat) => {
            const status = seatStatus(seat, order.availability);
            if (status !== 'available') {
              return <circle key={seat.id} className={'map-seat-' + status} cx={seat.x} cy={seat.y} r="3.98"
                role="img" aria-label={seatTitle(seat) + (status === 'occupied' ? ' · Занято' : ' · Недоступно')} />;
            }

            const selected = order.seats.some((item) => item.id === seat.id);
            const dot = seat.dot === '6' ? '5' : seat.dot;
            const radius = selected ? 5.69231 : 3.98462;
            const label = seatTitle(seat) + ' · ' + formatPrice(seat.price);
            return (
              <g key={seat.id} role="button" tabIndex={0} aria-label={label} aria-pressed={selected}
                className={'map-seat' + (active?.id === seat.id || selected ? ' map-seat-active' : '')}
                onPointerEnter={(event) => showTooltip(seat, event.currentTarget)}
                onPointerLeave={() => setTooltip(null)}
                onFocus={(event) => showTooltip(seat, event.currentTarget)}
                onBlur={() => setTooltip(null)}
                onClick={(event) => { setTooltip(null); onSeat(seat, event.currentTarget, event.detail > 0 ? event : null); }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSeat(seat, event.currentTarget); }
                }}>

                <circle cx={seat.x} cy={seat.y} r="7" className="map-seat-ring" />
                <circle cx={seat.x} cy={seat.y} r={radius} fill={seatColors[dot]} />
              </g>
            );
          })}
        </svg>
      </div>
      {tooltip && !active && (
        <div className="map-tooltip" aria-hidden="true" style={{ left: tooltip.left, top: tooltip.top }}>
          <p>{seatTitle(tooltip.seat)}</p>
          <strong>{formatPrice(tooltip.seat.price)}</strong>
          <span>{tooltip.seat.section === 'Партер' ? 'Близко к сцене' : tooltip.seat.section}</span>
        </div>
      )}
      <span className="map-zoom-label">{zoom === 1 ? 'Весь зал' : Math.round(zoom * 100) + '%'}</span>
      <div className="map-zoom-controls" aria-label="Масштаб схемы">
        <button type="button" aria-label="Приблизить" onClick={() => changeZoom(Math.min(2, zoom + .25))}>+</button>
        <button type="button" aria-label="Отдалить" onClick={() => changeZoom(Math.max(1, zoom - .25))}>−</button>
        <button type="button" aria-label="Показать весь зал" onClick={() => changeZoom(1)}>⤢</button>
      </div>
    </div>
  );
}

function positionSeatPreview(panel, anchor) {
  const edge = 12;
  const gap = 16;
  const maxWidth = 380;
  const minSideWidth = 140;
  const viewport = window.visualViewport;
  const viewportLeft = viewport?.offsetLeft || 0;
  const viewportTop = viewport?.offsetTop || 0;
  const viewportWidth = viewport?.width || document.documentElement.clientWidth;
  const viewportHeight = viewport?.height || window.innerHeight;
  const leftEdge = viewportLeft + edge;
  const topEdge = viewportTop + edge;
  const rightEdge = viewportLeft + viewportWidth - edge;
  const bottomEdge = viewportTop + viewportHeight - edge;
  const target = anchor.trigger.getBoundingClientRect();
  const x = Math.max(leftEdge, Math.min(target.left + anchor.offsetX, rightEdge));
  const y = Math.max(topEdge, Math.min(target.top + anchor.offsetY, bottomEdge));

  const leftSpace = x - gap - leftEdge;
  const rightSpace = rightEdge - x - gap;
  const placeRight = rightSpace >= maxWidth || rightSpace >= leftSpace;
  const sideWidth = placeRight ? rightSpace : leftSpace;
  const placeBeside = sideWidth >= minSideWidth;
  const spaceAbove = y - gap - topEdge;
  const spaceBelow = bottomEdge - y - gap;
  const placeBelow = spaceBelow >= spaceAbove;
  const width = Math.min(maxWidth, placeBeside ? sideWidth : rightEdge - leftEdge);
  const heightLimit = placeBeside ? bottomEdge - topEdge : Math.max(spaceBelow, spaceAbove);

  panel.classList.toggle('seat-preview-compact', width < 260);
  panel.style.width = width + 'px';
  panel.style.maxHeight = heightLimit + 'px';

  const height = panel.getBoundingClientRect().height;
  const left = placeBeside
    ? placeRight ? x + gap : x - gap - width
    : Math.max(leftEdge, Math.min(x - width / 2, rightEdge - width));
  const top = placeBeside
    ? Math.max(topEdge, Math.min(y - 24, bottomEdge - height))
    : placeBelow ? y + gap : y - gap - height;

  panel.style.left = left + 'px';
  panel.style.top = top + 'px';
}

export function SeatsPage() {
  const reservation = useOutletContext();
  const order = reservation.seconds === 0 || reservation.receipt ? { ...reservation, seats: [], total: 0 } : reservation;
  const [loadedDate, setLoadedDate] = useState(null);
  const loading = loadedDate !== order.date[0];
  const [preview, setPreview] = useState(null);
  const seat = preview?.seat;
  const seatPhoto = seatViewPhotos[seat?.id];
  const previewPanel = useRef(null);
  const [zone, setZone] = useState('');
  const [guide, setGuide] = useState(false);
  const closeTarget = useRef(null);
  const closeButton = useRef(null);
  const freeSeats = purchaseSeats.filter((seat) => seatStatus(seat, order.availability) === 'available');
  const prices = priceLevels.map((price, index) => ({
    price, count: freeSeats.filter((seat) => seat.price === price).length, icon: 'legend-' + index,
  }));

  const shownDates = dates.filter(([id]) => id !== 'oct-26' || order.date[0] === id);

  useEffect(() => {
    document.title = 'Выбор мест — Дачники';
  }, []);

  useLayoutEffect(() => {
    if (!preview) return;
    const panel = previewPanel.current;
    const viewport = window.visualViewport;
    const reposition = (event) => {
      if (event?.target === panel) return;
      positionSeatPreview(panel, preview);
    };

    panel.scrollTop = 0;
    reposition();
    closeButton.current?.focus({ preventScroll: true });
    window.addEventListener('resize', reposition);
    window.addEventListener('scroll', reposition, true);
    viewport?.addEventListener('resize', reposition);
    viewport?.addEventListener('scroll', reposition);

    return () => {
      window.removeEventListener('resize', reposition);
      window.removeEventListener('scroll', reposition, true);
      viewport?.removeEventListener('resize', reposition);
      viewport?.removeEventListener('scroll', reposition);
    };
  }, [preview]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoadedDate(order.date[0]), 650);
    return () => window.clearTimeout(timer);
  }, [order.date]);

  function openSeat(item, trigger, pointer) {
    const bounds = trigger.getBoundingClientRect();
    setZone('');
    closeTarget.current = trigger;
    setPreview({
      seat: item,
      trigger,
      offsetX: pointer ? pointer.clientX - bounds.left : bounds.width / 2,
      offsetY: pointer ? pointer.clientY - bounds.top : bounds.height / 2,
    });
  }

  function closeSeat() {
    setPreview(null);
    closeTarget.current?.focus({ preventScroll: true });
  }

  return (
    <section className="purchase-width purchase-seat-page">
      <div className="purchase-top">
        <Link to={showPath + '#dates'}>← К спектаклю</Link>
        <ol className="purchase-steps" aria-label="Этапы покупки">
          <li aria-current="step"><span>1</span> Выбор мест</li>
          <li><span>2</span> Оплата билета</li>
        </ol>
      </div>
      <h1>Выбор мест</h1>
      <p className="purchase-subtitle">Дачники</p>
      <div className="purchase-dates" aria-label="Сеансы спектакля">
        {shownDates.map(([id, date, time]) => (
          <Link key={id} to={order.seatUrlFor(id)} aria-current={order.date[0] === id ? 'true' : undefined}>
            <strong>{formatDate(date, { day: 'numeric', month: 'short' }).replace('.', '').replace('нояб', 'ноя')}</strong>
            <span>{formatDate(date, { weekday: 'short' })}, {time}</span>
          </Link>
        ))}
      </div>
      <div className="purchase-seat-grid">
        <div className="purchase-seat-left">
          <div className="purchase-legend" role="group" aria-label="Свободные места и цены">
            <div className="purchase-legend-count">
              <strong>{freeSeats.length - order.seats.length} из {purchaseSeats.length}</strong><span>мест свободно</span>
            </div>
            <ul className="purchase-legend-prices">
              {prices.map(({ price, count, icon }) => (
                <li key={price}><span className="purchase-legend-icon"><img src={asset(icon)} alt="" /></span><div>
                  <strong>{formatPrice(price)}</strong>
                  <span>{formatSeatCount(count - order.seats.filter((item) => item.price === price).length)}</span>
                </div></li>
              ))}
              <li><span className="purchase-legend-icon"><span className="occupied-legend-dot" aria-hidden="true" /></span>
                <strong>Занято</strong>
              </li>
              <li><span className="purchase-legend-icon"><span className="unavailable-legend-dot" aria-hidden="true" /></span><strong>Недоступно</strong></li>
              <li><span className="purchase-legend-icon"><img src={asset('dot-6')} alt="" /></span><strong>Выбрано</strong></li>
            </ul>
          </div>
          <div className="purchase-map-area">
            {loading ? (
              <div className="purchase-map purchase-map-loading" role="status">
                <img src={asset('spinner')} alt="" />
                <span>Загружаем схему зала и свободные места…</span>
              </div>
            ) : <SeatMap order={order} active={seat} onSeat={openSeat} onZone={(name) => {
              setPreview(null);
              setZone(zone === name ? '' : name);
            }} />}
            {!loading && zone && <div className="map-zone-note" role="status">
              <button type="button" className="seat-preview-close" aria-label="Закрыть пояснение зоны" onClick={() => setZone('')}><img src={asset('close')} alt="" /></button>
              <h2>{zone}</h2>
              <p className="seat-preview-hint">{zoneDetails[zone][0]}</p>
              <img className="seat-preview-view" src={'./photos/seat-views/' + zoneDetails[zone][1] + '.webp'} alt={'Вид на сцену из зоны «' + zone + '»'} />
            </div>}
            {seat && (
              <section ref={previewPanel} className="seat-preview" aria-labelledby="seat-preview-title"
                onKeyDown={(event) => { if (event.key === 'Escape') closeSeat(); }}>
                <button className="seat-preview-close" ref={closeButton} type="button" aria-label="Закрыть карточку места" onClick={closeSeat}>
                  <img src={asset('close')} alt="" />
                </button>
                <h2 id="seat-preview-title">{seatTitle(seat)}</h2>
                <p className="purchase-date-label">{seat.section}{seat.section === 'Партер' && seat.number >= 9 && seat.number <= 12 ? ', у центрального прохода' : ''}</p>
                {seatPhoto ? (
                  <figure className="seat-preview-figure">
                    <img className="seat-preview-view" src={'./photos/seat-views/' + seatPhoto + '.webp'} alt={'Вид на сцену: ' + seatTitle(seat)} />
                  </figure>
                ) : <p className="seat-preview-unavailable">Для этого места пока нет изображения.</p>}
                <strong className="seat-preview-price">{formatPrice(seat.price)}</strong>
                <p className="seat-preview-caption">Чем хорошо это место</p>
                <ul>
                  {(seat.section === 'Партер'
                    ? ['Близко к сцене — видно мимику актёров', 'Вид на сцену из партера', 'Ряды 1–7 — ближе всего к сцене']
                    : ['Вид на сцену из выбранной зоны']).map((line) => <li key={line}><img src={asset('plus')} alt="" />{line}</li>)}
                </ul>
                <p className="seat-preview-caption">Нюансы</p>
                <p className="seat-preview-hint"><img src={asset('info')} alt="" />Вид на сцену зависит от ряда и расположения места.</p>
                <div className="purchase-actions">
                  <button type="button" className="button button-outline" onClick={closeSeat}>Отмена</button>
                  <button type="button" className="button" onClick={() => {
                    if (order.seats.some((item) => item.id === seat.id)) order.removeSeat(seat.id);
                    else order.selectSeat(seat);
                    closeSeat();
                  }}>{order.seats.some((item) => item.id === seat.id) ? 'Убрать место' : 'Выбрать место'}</button>
                </div>
              </section>
            )}
          </div>
        </div>
        <OrderSummary order={order} loading={loading}>
          {!loading && (order.seats.length > 0 && order.seconds > 0
            ? <Link className="button purchase-pay" to={purchasePath + '/checkout' + order.query}>Продолжить</Link>
            : <button className="button purchase-pay purchase-inactive" disabled type="button">Перейти к оплате</button>)}
        </OrderSummary>
      </div>
      <button className="purchase-guide" type="button" aria-expanded={guide} onClick={() => setGuide(!guide)}>Как выбрать место?</button>
      {guide && <p className="purchase-guide-text">Выберите место на схеме, посмотрите его цену и добавьте в заказ. Масштаб можно изменить кнопками рядом со схемой.</p>}
    </section>
  );
}

const visitorInfo = [
  ['Как добраться', 'ул. Большая Покровская, 13', '/#contacts'],
  ['Гардероб и буфет', 'Двери открываются за час, буфет работает до третьего звонка', '/#visitors'],
  ['Возврат и обмен', 'Вернуть или обменять билет можно по ссылке из письма'],
];

export function PurchaseSuccess() {
  const order = useOutletContext();
  useEffect(() => { document.title = 'Билеты оформлены — Дачники'; }, []);
  if (!order.receipt) return <Navigate to={order.seatUrl} replace />;

  const [, date, time] = order.date;
  const day = formatDate(date, { day: 'numeric', month: 'long' }) + ', ' + formatDate(date, { weekday: 'short' });

  return (
    <section className="purchase-width purchase-success">
      <div className="purchase-success-heading">
        <img src={asset('figma-success')} alt="" />
        <h1>Билеты куплены!</h1>
        <p>Отправили билеты на почту {order.receipt.contacts.email}.<br />Отправили билеты в SMS на номер {order.receipt.contacts.phone}.</p>
      </div>
      <div className="purchase-receipt">
        <div className="purchase-ticket-info">
          <h2>Дачники</h2>
          <p>Максим Горький · 16+</p>
          <dl>
            <div><dt>Дата</dt><dd>{day}</dd></div>
            <div><dt>Начало</dt><dd>{time}</dd></div>
            <div><dt>Места</dt><dd>{order.receipt.seats.map(seatTitle).join(', ')}</dd></div>
          </dl>
        </div>
        <div className="purchase-ticket-code">
          <img src="./purchase/figma-ticket-qr.svg" alt="" width="160" height="160" />
          <p>Демонстрационный билет</p>
        </div>
      </div>
      <div className="purchase-success-links">
        <button type="button" className="button button-outline" disabled>Скачать PDF</button>
        <button type="button" className="button button-outline" disabled>Добавить в календарь</button>
        <button type="button" className="button button-outline" disabled>↗ Поделиться билетом</button>
        <Link to="/" className="button">Вернуться на главную</Link>
      </div>
      <section>
        <h2>Перед спектаклем</h2>
        <div className="visitor-grid">
          {visitorInfo.map(([title, description, href]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              {href && <Link to={href}>Подробнее →</Link>}
            </article>
          ))}
        </div>
      </section>
      <RelatedShows />
    </section>
  );
}
