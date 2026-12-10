import CoverArt from './CoverArt.jsx'

function statusTone(status) {
  if (status === 'Released') return 'good'
  if (status === 'Early Access') return 'violet'
  return 'warm'
}

function WindowsIcon() {
  return (
    <svg className="win-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="6.2" height="6.2" rx="0.4" fill="currentColor" />
      <rect x="8.8" y="1" width="6.2" height="6.2" rx="0.4" fill="currentColor" />
      <rect x="1" y="8.8" width="6.2" height="6.2" rx="0.4" fill="currentColor" />
      <rect x="8.8" y="8.8" width="6.2" height="6.2" rx="0.4" fill="currentColor" />
    </svg>
  )
}

export default function GameCard({ game, index, onOpen }) {
  return (
    <article className="card" style={{ '--d': `${index * 80}ms` }}>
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

          {game.tags?.length ? (
            <span className="card__tags">
              {game.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </span>
          ) : null}
        </span>

        <span className="card__foot">
          <span className="card__platform">
            <WindowsIcon />
            {game.platforms.includes('PC') ? 'Windows' : game.platforms.join(' · ')}
          </span>
          <span className={`card__price ${game.availability === 'Free' ? 'is-free' : ''}`}>
            {game.availability}
          </span>
        </span>
      </button>
    </article>
  )
}
