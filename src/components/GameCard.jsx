import GameMedia from './GameMedia.jsx'
import { useI18n } from '../i18n/LanguageProvider.jsx'

function statusTone(status) {
  if (status === 'released') return 'good'
  if (status === 'earlyAccess') return 'violet'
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
  const { lang, t } = useI18n()
  const text = game[lang] ?? game.en
  const isTeaser = game.status === 'inDevelopment'

  return (
    <article
      className={`card ${isTeaser ? 'card--teaser' : ''}`}
      style={{ '--d': `${index * 80}ms` }}
    >
      <button
        type="button"
        className="card__btn"
        onClick={onOpen}
        aria-label={`${t.store.openAria} ${game.title}`}
      >
        <span className="card__cover">
          <GameMedia game={game} />
          <span className="card__view">
            {isTeaser ? t.store.preview : t.store.view} <span aria-hidden="true">→</span>
          </span>
        </span>

        <span className="card__body">
          <span className="card__meta">
            <span className={`badge badge--${statusTone(game.status)}`}>
              {t.statuses[game.status] ?? game.status}
            </span>
            {!isTeaser ? <span className="card__genre">{text.genre}</span> : null}
            <span className="card__year">{game.releaseLabel}</span>
          </span>
          <span className="card__title">{game.title}</span>
          <span className="card__tagline">{text.tagline}</span>

          {text.tags?.length ? (
            <span className="card__tags">
              {text.tags.map((tag) => (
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
            {game.platforms.includes('PC') ? t.store.windows : game.platforms.join(' · ')}
          </span>
          {isTeaser ? (
            <span className="card__teaser-note">{t.store.teaserNote}</span>
          ) : (
            <span className={`card__price ${game.availability === 'free' ? 'is-free' : ''}`}>
              {t.availability[game.availability] ?? game.availability}
            </span>
          )}
        </span>
      </button>
    </article>
  )
}
