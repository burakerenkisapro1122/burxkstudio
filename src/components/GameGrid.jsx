import { useState } from 'react'
import GameCard from './GameCard.jsx'

const filters = [
  { id: 'all', label: 'All games' },
  { id: 'released', label: 'Out now' },
  { id: 'dev', label: 'In development' },
]

export default function GameGrid({ games, onSelect }) {
  const [filter, setFilter] = useState('all')

  const visible = games.filter((game) => {
    if (filter === 'all') return true
    if (filter === 'released') return game.status === 'Released'
    return game.status !== 'Released'
  })

  return (
    <section className="section section--store" id="games">
      <div className="container">
        <header className="section__head" data-reveal>
          <span className="eyebrow">Store</span>
          <h2 className="section__title">
            Games<span className="grad">.</span>
          </h2>
          <p className="section__lead">
            One game out now, the next one in the works. Every title is built in
            Unreal Engine by a tiny independent team that cares about the details.
          </p>
        </header>

        <div className="store-bar" data-reveal>
          <div className="store-tabs" role="group" aria-label="Filter games">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`store-tab ${filter === item.id ? 'is-active' : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <span className="store-count">
            {visible.length} {visible.length === 1 ? 'title' : 'titles'}
          </span>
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
