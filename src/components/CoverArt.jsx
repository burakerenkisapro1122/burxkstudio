export default function CoverArt({ game, variant = 'card', className = '' }) {
  return (
    <span
      className={`cover cover--${variant} ${className}`}
      style={{
        '--c1': game.colors[0],
        '--c2': game.colors[1],
        '--c3': game.colors[2],
      }}
      aria-hidden="true"
    >
      <span className="cover__base" />
      <span className="cover__grid" />
      <span className="cover__orb cover__orb--one" />
      <span className="cover__orb cover__orb--two" />
      <span className="cover__mark">{game.mark}</span>
      <span className="cover__scanlines" />
    </span>
  )
}
