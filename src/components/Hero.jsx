import CoverArt from './CoverArt.jsx'

export default function Hero({ featured, onSelect }) {
  const hasDirect = Boolean(featured.links?.direct)

  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="chip">
            <span className="chip__dot" />
            Independent game studio · Unreal Engine 5
          </span>

          <h1 className="hero__title">
            Worlds built in
            <span className="grad"> Unreal.</span>
          </h1>

          <p className="hero__lead">
            Burxk Studio crafts bold, cinematic games with tight mechanics and worlds
            you can get lost in. Small team. Big worlds. Zero compromises.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href="#games">
              Explore games
              <span aria-hidden="true">↓</span>
            </a>
            {hasDirect ? (
              <a
                className="btn btn--ghost btn--lg"
                href={featured.links.direct}
                target="_blank"
                rel="noreferrer"
              >
                <span className="btn__play" aria-hidden="true">
                  ↓
                </span>
                Download {featured.title}
              </a>
            ) : (
              <button type="button" className="btn btn--ghost btn--lg" onClick={() => onSelect(featured)}>
                View featured game
                <span aria-hidden="true">→</span>
              </button>
            )}
          </div>

          <dl className="hero__stats">
            <div>
              <dt>Projects</dt>
              <dd>02</dd>
            </div>
            <div>
              <dt>Engine</dt>
              <dd>UE5</dd>
            </div>
            <div>
              <dt>Since</dt>
              <dd>2019</dd>
            </div>
          </dl>
        </div>

        <button
          type="button"
          className="hero__art"
          onClick={() => onSelect(featured)}
          aria-label={`Featured game: ${featured.title}`}
        >
          <span className="hero__art-label">Out now</span>
          <CoverArt game={featured} />
          <span className="hero__art-meta">
            <span className="hero__art-title">{featured.title}</span>
            <span className="hero__art-genre">{featured.genre}</span>
          </span>
        </button>
      </div>
    </section>
  )
}
