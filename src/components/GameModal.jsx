import { useEffect, useId, useRef } from 'react'
import CoverArt from './CoverArt.jsx'

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input, select, textarea'

function statusTone(status) {
  if (status === 'Released') return 'good'
  if (status === 'Early Access') return 'violet'
  return 'warm'
}

export default function GameModal({ game, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const titleId = useId()

  const hasDirect = Boolean(game.links?.direct)
  const hasItch = Boolean(game.links?.itch)

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !panelRef.current) return

      const nodes = Array.from(panelRef.current.querySelectorAll(FOCUSABLE)).filter(
        (node) => node.offsetParent !== null,
      )
      if (nodes.length === 0) return

      const first = nodes[0]
      const last = nodes[nodes.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = overflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [onClose])

  return (
    <div className="modal" role="presentation">
      <div className="modal__backdrop" onClick={onClose} aria-hidden="true" />

      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={panelRef}
      >
        <button
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label="Close game details"
          ref={closeRef}
        >
          ✕
        </button>

        <div className="modal__banner">
          <CoverArt game={game} variant="banner" />
          <div className="modal__banner-grad" aria-hidden="true" />
          <div className="modal__banner-copy">
            <span className="eyebrow">{game.genre}</span>
            <h2 id={titleId}>{game.title}</h2>
          </div>
        </div>

        <div className="modal__body">
          <div className="modal__chips">
            <span className={`badge badge--${statusTone(game.status)}`}>{game.status}</span>
            <span className="chip chip--sm">{game.engine}</span>
            <span className="chip chip--sm">{game.year}</span>
            {game.platforms.map((platform) => (
              <span className="chip chip--sm" key={platform}>
                {platform}
              </span>
            ))}
          </div>

          {game.tags?.length ? (
            <div className="modal__tags">
              {game.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <p className="modal__desc">{game.description}</p>

          <h3 className="modal__h3">Key features</h3>
          <ul className="modal__features">
            {game.features.map((feature) => (
              <li key={feature}>
                <span aria-hidden="true">◆</span>
                {feature}
              </li>
            ))}
          </ul>

          {game.requirements ? (
            <>
              <h3 className="modal__h3">System requirements</h3>
              <div className="sysreq">
                {[
                  { title: 'Minimum', items: game.requirements.minimum },
                  ...(game.requirements.recommended
                    ? [{ title: 'Recommended', items: game.requirements.recommended }]
                    : []),
                ].map((column) => (
                  <div className="sysreq__col" key={column.title}>
                    <h4>{column.title}</h4>
                    <ul>
                      {column.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          ) : null}

          <h3 className="modal__h3">Screenshots</h3>
          <div className="shots">
            {[0, 1, 2].map((index) => (
              <div
                className="shot"
                key={index}
                style={{
                  '--c1': game.colors[0],
                  '--c2': game.colors[1],
                  '--c3': game.colors[2],
                  '--angle': `${35 + index * 55}deg`,
                }}
              >
                <span className="shot__label">Screenshot {index + 1}</span>
              </div>
            ))}
          </div>

          {hasDirect || hasItch ? (
            <div className="modal__actions">
              {hasDirect && (
                <a className="btn btn--primary" href={game.links.direct} target="_blank" rel="noreferrer">
                  <span aria-hidden="true">↓</span>
                  Direct download
                </a>
              )}
              {hasItch && (
                <a className="btn btn--ghost" href={game.links.itch} target="_blank" rel="noreferrer">
                  Download on itch.io
                </a>
              )}
            </div>
          ) : (
            <p className="modal__note">
              {game.status === 'Released'
                ? 'Download links are being added — check back soon.'
                : 'This game is still in development. Details will appear here when it is ready.'}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
