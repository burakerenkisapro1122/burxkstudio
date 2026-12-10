import Logo from './Logo.jsx'
import { useI18n } from '../i18n/LanguageProvider.jsx'

const skills = ['Unreal Engine 5', 'C++', 'Blueprints', 'Blender', 'FMOD', 'World Building']

export default function About() {
  const { t } = useI18n()

  return (
    <section className="section about" id="about">
      <div className="container about__inner">
        <div className="about__visual" data-reveal>
          <div className="about__logo-tile">
            <Logo size={96} />
          </div>
          <div className="about__visual-glow" aria-hidden="true" />
        </div>

        <div className="about__copy" data-reveal style={{ '--d': '120ms' }}>
          <span className="eyebrow">{t.about.eyebrow}</span>
          <h2 className="section__title">
            {t.about.titleLead}
            <br />
            {t.about.titleBreak}
            <span className="grad">.</span>
          </h2>
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>

          <ul className="about__skills" aria-label={t.about.skillsLabel}>
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
