import CoverArt from './CoverArt.jsx'

function statusTone(status) {
  if (status === 'Released') return 'good'
  if (status === 'Early Access') return 'violet'
  return 'warm'
}

export default function GameCard({ game, index, onOpen }) {
  return (
    <article className="card" data-reveal style={{ '--d': `${index * 90}ms` }}>
      <button
        type="button"
        className="card__btn"
        onClick={onOpen}
        aria-label={`Open details for ${game.title}`}
      >
        <span className="card__cover">
          <CoverArt game={game} />
          <span className="card__view">
            View game <span aria-hidden="true">→</span>
          </span>
        </span>

        <span className="card__body">
          <span className="card__meta">
            <span className={`badge badge--${statusTone(game.status)}`}>{game.status}</span>
            <span className="card__genre">{game.genre}</span>
            <span className="card__year">{game.year}</span>
          </span>
          <span className="card__title">{game.title}</span>
          <span className="card__tagline">{game.tagline}</span>
        </span>
      </button>
    </article>
  )
}
