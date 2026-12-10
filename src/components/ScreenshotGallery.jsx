import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useI18n } from '../i18n/LanguageProvider.jsx'

const FOCUSABLE = 'button:not([disabled]), [href]'

export default function ScreenshotGallery({ screenshots = [], label, onLightboxChange }) {
  const { t } = useI18n()
  const [index, setIndex] = useState(-1)

  const panelRef = useRef(null)
  const closeRef = useRef(null)
  const triggerRef = useRef(null)

  const open = index >= 0 && index < screenshots.length
  const current = open ? screenshots[index] : null

  useEffect(() => {
    onLightboxChange?.(open)
  }, [open, onLightboxChange])

  useEffect(() => () => onLightboxChange?.(false), [onLightboxChange])

  useEffect(() => {
    if (open) return undefined

    if (triggerRef.current) {
      triggerRef.current.focus()
      triggerRef.current = null
    }

    return undefined
  }, [open])

  useEffect(() => {
    if (!open) return undefined

    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setIndex(-1)
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setIndex((value) => (value + 1) % screenshots.length)
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setIndex((value) => (value - 1 + screenshots.length) % screenshots.length)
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
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, screenshots.length])

  if (screenshots.length === 0) {
    return (
      <div className="gallery-empty">
        <span className="gallery-empty__title">{t.modal.noScreenshots}</span>
        <span className="gallery-empty__note">{t.modal.noScreenshotsNote}</span>
      </div>
    )
  }

  const openAt = (event, i) => {
    triggerRef.current = event.currentTarget
    setIndex(i)
  }

  return (
    <>
      <div className="gallery">
        {screenshots.map((shot, i) => (
          <button
            type="button"
            className="gallery__item"
            key={shot.src}
            onClick={(event) => openAt(event, i)}
            aria-label={`${t.modal.openScreenshot}: ${shot.caption || shot.alt}`}
          >
            <img src={shot.src} alt={shot.alt} loading="lazy" />
            {shot.caption ? <span className="gallery__caption">{shot.caption}</span> : null}
          </button>
        ))}
      </div>

      {open
        ? createPortal(
            <div className="lightbox" role="presentation">
              <div className="lightbox__backdrop" onClick={() => setIndex(-1)} aria-hidden="true" />

              <div
                className="lightbox__panel"
                role="dialog"
                aria-modal="true"
                aria-label={label ?? t.modal.screenshots}
                ref={panelRef}
              >
                <div className="lightbox__bar">
                  <span className="lightbox__count" aria-hidden="true">
                    {index + 1} / {screenshots.length}
                  </span>
                  <button
                    type="button"
                    className="lightbox__btn"
                    onClick={() => setIndex(-1)}
                    aria-label={t.modal.closeLightbox}
                    ref={closeRef}
                  >
                    ✕
                  </button>
                </div>

                <img className="lightbox__img" src={current.src} alt={current.alt} />

                {current.caption ? <p className="lightbox__caption">{current.caption}</p> : null}

                {screenshots.length > 1 ? (
                  <>
                    <button
                      type="button"
                      className="lightbox__nav lightbox__nav--prev"
                      onClick={() => setIndex((value) => (value - 1 + screenshots.length) % screenshots.length)}
                      aria-label={t.modal.previousScreenshot}
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="lightbox__nav lightbox__nav--next"
                      onClick={() => setIndex((value) => (value + 1) % screenshots.length)}
                      aria-label={t.modal.nextScreenshot}
                    >
                      →
                    </button>
                  </>
                ) : null}
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
