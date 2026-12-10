import GameCard from './GameCard.jsx'

export default function GameGrid({ games, onSelect }) {
  return (
    <section className="section" id="games">
      <div className="container">
        <header className="section__head" data-reveal>
          <span className="eyebrow">Portfolio</span>
          <h2 className="section__title">
            Games<span className="grad">.</span>
          </h2>
          <p className="section__lead">
            One game out now, the next one in the works. Every title is built in
            Unreal Engine by a tiny independent team that cares about the details.
          </p>
        </header>

        <div className="games">
          {games.map((game, index) => (
            <GameCard key={game.id} game={game} index={index} onOpen={() => onSelect(game)} />
          ))}
        </div>
      </div>
    </section>
  )
}
