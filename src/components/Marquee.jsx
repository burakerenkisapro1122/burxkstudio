import { marqueeItems } from '../data/games.js'

function Row() {
  return (
    <div className="marquee__row" aria-hidden="true">
      {marqueeItems.map((item) => (
        <span className="marquee__item" key={item}>
          {item}
          <span className="marquee__sep">✦</span>
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee__track">
        <Row />
        <Row />
      </div>
    </div>
  )
}
