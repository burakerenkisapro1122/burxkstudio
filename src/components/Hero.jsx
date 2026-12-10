import GameMedia from './GameMedia.jsx'
import { useI18n } from '../i18n/LanguageProvider.jsx'

export default function Hero({ featured, onSelect }) {
  const { lang, t } = useI18n()
  const text = featured[lang] ?? featured.en

  const primaryHref = featured.links?.direct || featured.storeUrl || '#games'
  const isExternal = primaryHref.startsWith('http')
  const primaryLabel =
    featured.links?.direct || featured.storeUrl ? t.hero.playFeatured : t.hero.explore

  const specs = [
    featured.engine,
    featured.platforms.includes('PC') ? t.store.windows : featured.platforms.join(' · '),
    text.genre,
    t.availability[featured.availability] ?? featured.availability,
  ]

  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="chip">
            <span className="chip__dot" />
            {t.hero.chip}
          </span>

          <h1 className="hero__title">
            {t.hero.titleLead}
            {t.hero.titleLead ? ' ' : ''}
            <span className="grad">{t.hero.titleAccent}</span>
            {t.hero.titleTail}
          </h1>

          <p className="hero__lead">{t.hero.lead}</p>

          <div className="hero__actions">
            <a
              className="btn btn--primary btn--lg"
              href={primaryHref}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {primaryLabel}
              <span aria-hidden="true">{isExternal ? '↗' : '↓'}</span>
            </a>
            <button type="button" className="btn btn--ghost btn--lg" onClick={() => onSelect(featured)}>
              {t.hero.details}
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <ul className="hero__specs" aria-label={t.hero.specsLabel}>
            {specs.map((spec) => (
              <li className="hero__spec" key={spec}>
                {spec}
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          className="hero__art"
          onClick={() => onSelect(featured)}
          aria-label={`${t.hero.openFeatured}: ${featured.title}`}
        >
          <GameMedia game={featured} variant="hero" />
          <span className="hero__art-meta">
            <span className="hero__art-info">
              <span className="hero__art-status">{t.statuses[featured.status] ?? featured.status}</span>
              <span aria-hidden="true">·</span>
              <span>{text.genre}</span>
              <span aria-hidden="true">·</span>
              <span>{featured.releaseLabel}</span>
            </span>
            <span className="hero__art-title">{featured.title}</span>
          </span>
        </button>
      </div>
    </section>
  )
}
