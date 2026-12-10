import { useI18n } from '../i18n/LanguageProvider.jsx'

function Row({ items }) {
  return (
    <div className="marquee__row" aria-hidden="true">
      {items.map((item) => (
        <span className="marquee__item" key={item}>
          {item}
          <span className="marquee__sep">✦</span>
        </span>
      ))}
    </div>
  )
}

export default function Marquee() {
  const { t } = useI18n()

  return (
    <div className="marquee">
      <div className="marquee__track">
        <Row items={t.marquee} />
        <Row items={t.marquee} />
      </div>
    </div>
  )
}
