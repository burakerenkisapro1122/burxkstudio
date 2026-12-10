import { useState } from 'react'
import GameCard from './GameCard.jsx'
import { useI18n } from '../i18n/LanguageProvider.jsx'

export default function GameGrid({ games, onSelect }) {
  const { t } = useI18n()
  const [filter, setFilter] = useState('all')

  const counts = games.reduce(
    (acc, game) => {
      acc.all += 1
      if (game.status === 'released') acc.released += 1
      else acc.dev += 1
      return acc
    },
    { all: 0, released: 0, dev: 0 },
  )

  const filters = [
    { id: 'all', label: t.store.filters.all },
    { id: 'released', label: t.store.filters.released },
    { id: 'dev', label: t.store.filters.dev },
  ]

  const visible = games.filter((game) => {
    if (filter === 'all') return true
    if (filter === 'released') return game.status === 'released'
    return game.status !== 'released'
  })

  return (
    <section className="section section--store" id="games">
      <div className="container">
        <header className="section__head" data-reveal>
          <span className="eyebrow">{t.store.eyebrow}</span>
          <h2 className="section__title">
            {t.store.title}
            <span className="grad">.</span>
          </h2>
          <p className="section__lead">{t.store.lead}</p>
        </header>

        <div className="store-bar" data-reveal>
          <div className="store-tabs" role="group" aria-label={t.store.filters.all}>
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`store-tab ${filter === item.id ? 'is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span className="store-tab__count">{counts[item.id]}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {visible.length} {visible.length === 1 ? t.store.countOne : t.store.countMany}
          </p>
        </div>

        <div className="games">
          {visible.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} onOpen={() => onSelect(game)} />
          ))}
        </div>
      </div>
    </section>
  )
}
