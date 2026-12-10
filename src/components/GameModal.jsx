import { useCallback, useEffect, useId, useRef } from 'react'
import GameMedia from './GameMedia.jsx'
import ScreenshotGallery from './ScreenshotGallery.jsx'
import { useI18n } from '../i18n/LanguageProvider.jsx'

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"]), input, select, textarea'

function statusTone(status) {
  if (status === 'released') return 'good'
  if (status === 'earlyAccess') return 'violet'
  return 'warm'
}

export default function GameModal({ game, onClose }) {
  const { lang, t } = useI18n()
  const text = game[lang] ?? game.en

  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const lightboxOpenRef = useRef(false)
  const titleId = useId()

  const hasDirect = Boolean(game.links?.direct)
  const hasStore = Boolean(game.storeUrl)
  const isReleased = game.status === 'released'

  const shots = (game.screenshots ?? []).map((shot) => ({
    src: shot.src,
    alt: shot.alt?.[lang] ?? shot.alt?.en ?? `${game.title} screenshot`,
    caption: shot.caption?.[lang] ?? shot.caption?.en ?? '',
  }))

  const requirementColumns = text.requirements?.minimum
    ? [
        { title: t.modal.minimum, items: text.requirements.minimum },
        ...(text.requirements.recommended
          ? [{ title: t.modal.recommended, items: text.requirements.recommended }]
          : []),
      ]
    : []

  const handleLightboxChange = useCallback((isOpen) => {
    lightboxOpenRef.current = isOpen
  }, [])

  useEffect(() => {
    const previouslyFocused = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        // The screenshot lightbox handles Esc itself while it is open.
        if (lightboxOpenRef.current) return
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
          aria-label={t.modal.close}
          ref={closeRef}
        >
          ✕
        </button>

        <div className="modal__banner">
          <GameMedia game={game} variant="banner" />
          <div className="modal__banner-grad" aria-hidden="true" />
          <div className="modal__banner-copy">
            <span className="eyebrow">{text.genre}</span>
            <h2 id={titleId}>{game.title}</h2>
          </div>
        </div>

        <div className="modal__body">
          <div className="modal__chips">
            <span className={`badge badge--${statusTone(game.status)}`}>
              {t.statuses[game.status] ?? game.status}
            </span>
            <span className="chip chip--sm">{game.engine}</span>
            <span className="chip chip--sm">{game.releaseLabel}</span>
            {game.platforms.map((platform) => (
              <span className="chip chip--sm" key={platform}>
                {platform}
              </span>
            ))}
            {isReleased ? (
              <span className="chip chip--sm">{t.availability[game.availability] ?? game.availability}</span>
            ) : null}
          </div>

          {text.tags?.length ? (
            <div className="modal__tags">
              {text.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <p className="modal__desc">{text.description}</p>

          {text.features?.length ? (
            <>
              <h3 className="modal__h3">{t.modal.features}</h3>
              <ul className="modal__features">
                {text.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">◆</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          {requirementColumns.length ? (
            <>
              <h3 className="modal__h3">{t.modal.requirements}</h3>
              <div className="sysreq">
                {requirementColumns.map((column) => (
                  <div className="sysreq__col" key={column.title}>
                    <h4>{column.title}</h4>
                    <dl className="sysreq__list">
                      {Object.entries(column.items).map(([key, value]) => (
                        <div className="sysreq__row" key={key}>
                          <dt>{t.sysreq[key] ?? key}</dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <p className="sysreq__note">{t.modal.requirementsNote}</p>
            </>
          ) : null}

          <h3 className="modal__h3">{t.modal.screenshots}</h3>
          <ScreenshotGallery
            screenshots={shots}
            label={`${game.title} — ${t.modal.screenshots}`}
            onLightboxChange={handleLightboxChange}
          />

          {hasDirect || hasStore ? (
            <div className="modal__actions">
              {hasDirect ? (
                <a
                  className="btn btn--primary"
                  href={game.links.direct}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span aria-hidden="true">↓</span>
                  {t.modal.direct}
                </a>
              ) : null}
              {hasStore ? (
                <a
                  className="btn btn--ghost"
                  href={game.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.modal.itch}
                  <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>
          ) : isReleased ? (
            <>
              <div className="modal__actions">
                <span className="btn btn--ghost is-disabled" aria-disabled="true">
                  {t.modal.itch}
                </span>
              </div>
              <p className="modal__note">{t.modal.downloadUnavailable}</p>
            </>
          ) : (
            <p className="modal__note">{t.modal.inDev}</p>
          )}
        </div>
      </div>
    </div>
  )
}
