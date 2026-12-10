import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/LanguageProvider.jsx'

function PictureIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="9.5" r="1.4" fill="currentColor" />
      <path d="m5 17 4.5-5 3.5 4 2.5-3 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

/**
 * Renders the real cover image. If no file is configured (or the file is
 * missing), it shows an honest placeholder instead of fake artwork.
 */
export default function GameMedia({ game, variant = 'card', className = '' }) {
  const { lang, t } = useI18n()
  const [failed, setFailed] = useState(false)

  const src = game.coverImage
  const alt = game.coverAlt?.[lang] ?? game.coverAlt?.en ?? game.title

  useEffect(() => {
    setFailed(false)
  }, [src])

  const showImage = Boolean(src) && !failed

  return (
    <span className={`media media--${variant} ${className}`.trim()}>
      {showImage ? (
        <img
          className="media__img"
          src={src}
          alt={alt}
          loading={variant === 'hero' || variant === 'banner' ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="media__fallback" role="img" aria-label={alt}>
          <PictureIcon />
          <span className="media__fallback-note">{t.media.pending}</span>
        </span>
      )}
    </span>
  )
}
