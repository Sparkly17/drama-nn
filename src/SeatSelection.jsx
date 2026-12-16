import React, { useState } from 'react'
import { boxes, isOccupied, rowLabels, seats, sections, tiers } from './hall.js'
import './styles.css'

const sessions = [
  ['24 окт, сб · 19:00', '24 октября, сб · 19:00'],
  ['29 окт, чт · 19:00', '29 октября, чт · 19:00'],
  ['31 окт, сб · 18:00', '31 октября, сб · 18:00'],
  ['7 ноя, сб · 19:00', '7 ноября, сб · 19:00'],
]

const money = (value) => `${value.toLocaleString('ru-RU')} ₽`
const seatName = ({ section, row, number }) =>
  `${section}, ${section === 'Ложи бенуара' || section === 'Бельэтаж' ? 'ложа' : 'ряд'} ${row}, место ${number}`
const position = (x, y) => ({ left: `${x / 7.8}%`, top: `${y / 7.36}%` })

function Hall({ session, selected, toggle }) {
  const [detail, setDetail] = useState(null)
  return (
    <div className="map-scroll" tabIndex={0} aria-label="Схема зала. На узком экране прокручивается по горизонтали">
      <div className="hall">
        <div className="stage">Сцена</div>
        {sections.map(({ name, x, y }) => (
          <button key={x + ':' + y} type="button" className="section center" style={position(x, y)}
            aria-expanded={detail?.x === x && detail?.y === y}
            onClick={() => setDetail(detail?.x === x && detail?.y === y ? null : { name, x, y })}>
            {name} <span aria-hidden="true">i</span>
          </button>
        ))}
        {boxes.map(({ section, row, x, y, width, labelSide }) => (
          <div key={section + row} className="box center" style={{ ...position(x, y), width: `${width / 7.8}%` }} aria-hidden="true">
            <span className={labelSide}>{row}</span>
          </div>
        ))}
        {rowLabels.map(({ row, x, y }) => <span key={row} className="row center" style={position(x, y)} aria-hidden="true">{row}</span>)}
        {seats.map((seat) => {
          const occupied = isOccupied(seat, session)
          const pressed = selected.includes(seat.id)
          const label = `${seatName(seat)} · ${occupied ? 'занято' : money(seat.price)}`
          return (
            <button type="button" key={seat.id} className="seat center" style={{ ...position(seat.x, seat.y), '--seat-color': seat.color }}
              title={label} aria-label={label} aria-pressed={pressed} disabled={occupied}
              onClick={() => toggle(seat.id)} />
          )
        })}
        {detail && <div className="section-detail center" style={position(Math.max(100, Math.min(680, detail.x)), detail.y + 26)}>
          {detail.name} · {Array.from(new Set(seats.filter((seat) => seat.section === detail.name).map((seat) => seat.price))).map(money).join(' / ')}
        </div>}
        <span className="entrance">вход</span>
      </div>
    </div>
  )
}

export default function SeatSelection() {
  const [session, setSession] = useState(0)
  const [selections, setSelections] = useState({})
  const [help, setHelp] = useState(false)
  const [checkout, setCheckout] = useState(false)
  const selected = selections[session] ?? []
  const order = selected.map((id) => seats[id])
  const total = order.reduce((sum, seat) => sum + seat.price, 0)

  function toggle(id) {
    setSelections((previous) => {
      const current = previous[session] ?? []
      return { ...previous, [session]: current.includes(id) ? current.filter((value) => value !== id) : [...current, id] }
    })
  }

  return (
    <main>
      <header className="top">
        {checkout ? <button className="back" onClick={() => setCheckout(false)}>← <span>К выбору мест</span></button> :
          <span className="production">На дне</span>}
        <ol className="steps" aria-label="Этапы покупки">
          {['Места', 'Оформление', 'Оплата'].map((step, index) => (
            <li key={step} aria-current={index === Number(checkout) ? 'step' : undefined}><span>{index + 1}</span>{step}</li>
          ))}
        </ol>
      </header>
      <h1>{checkout ? 'Оформление заказа' : 'Выбор мест'}</h1>
      <p className="subtitle">На дне · Большая сцена</p>
      {!checkout && <div className="sessions" role="group" aria-label="Дата и время спектакля">
        {sessions.map(([short], index) => (
          <button type="button" key={short} aria-pressed={session === index} onClick={() => setSession(index)}>{short}</button>
        ))}
      </div>}
      <div className={checkout ? 'layout checkout' : 'layout'}>
        {!checkout ? <section aria-label="Выбор мест в зале" className="selection">
          <div className="toolbar">
            <ul className="legend" aria-label="Цены и статусы мест">
              {tiers.map(({ color, price }) => <li key={price}><i style={{ background: color }} />{money(price)}</li>)}
              <li><i className="occupied" />Занято</li>
            </ul>
            <button type="button" className="help" aria-expanded={help} aria-controls="help-text" onClick={() => setHelp(!help)}>Как выбрать место?</button>
          </div>
          <div className="map-area">
            <p className="help-text" id="help-text" hidden={!help}>Нажмите на свободное место, чтобы добавить его в заказ. Повторное нажатие снимет выбор. Стоимость зависит от цвета места.</p>
            <Hall key={session} session={session} selected={selected} toggle={toggle} />
          </div>
        </section> : <p className="checkout-note">Выбранные места и стоимость указаны в заказе. Оформление и оплата появятся после подключения билетной системы театра.</p>}
        <aside className="order" aria-labelledby="order-title">
          <h2 id="order-title">Ваш заказ</h2>
          <div className="show">На дне</div>
          <div className="date">{sessions[session][1]} · Большая сцена</div>
          <div className="order-items">
            {order.length ? <ul>
              {order.map((seat) => <li key={seat.id}>
                <span>{seatName(seat)}</span><span className="price">{money(seat.price)}</span>
                {!checkout && <button type="button" className="remove" aria-label={`Убрать: ${seatName(seat)}`} onClick={() => toggle(seat.id)}>×</button>}
              </li>)}
            </ul> : <p className="empty">Выберите места на схеме зала</p>}
          </div>
          <div className="total" aria-live="polite"><span>Итого</span><strong>{money(total)}</strong></div>
          {!checkout && <button type="button" className="primary" disabled={!order.length} onClick={() => setCheckout(true)}>Перейти к оформлению</button>}
          <p className="order-note">Можно оплатить Пушкинской картой</p>
        </aside>
      </div>
    </main>
  )
}
