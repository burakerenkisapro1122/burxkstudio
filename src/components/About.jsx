import Logo from './Logo.jsx'

const skills = ['Unreal Engine 5', 'C++', 'Blueprints', 'Blender', 'FMOD', 'World Building']

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about__inner">
        <div className="about__visual" data-reveal>
          <div className="about__logo-tile">
            <Logo size={96} />
            <span className="about__est">EST. 2019</span>
          </div>
          <div className="about__visual-glow" aria-hidden="true" />
        </div>

        <div className="about__copy" data-reveal style={{ '--d': '120ms' }}>
          <span className="eyebrow">The studio</span>
          <h2 className="section__title">
            Independent
            <br />
            by design<span className="grad">.</span>
          </h2>
          <p>
            Burxk Studio is a small independent team building games we wish existed.
            No publishers, no focus groups — just a stubborn belief that atmosphere,
            tight controls and respect for the player can carry a whole experience.
          </p>
          <p>
            Every project starts with a feeling and ends with a world you can touch.
            We prototype fast, cut hard, and polish until it feels right.
          </p>

          <ul className="about__skills" aria-label="Tools and skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>

          <blockquote className="about__quote">
            “Make the game you want to stay up all night playing.”
            <cite>— Burxk</cite>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
