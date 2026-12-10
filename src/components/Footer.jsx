import Logo from './Logo.jsx'
import { site } from '../config.js'
import { useI18n } from '../i18n/LanguageProvider.jsx'

export default function Footer() {
  const { t } = useI18n()

  const socials = [
    { label: 'itch.io', href: site.itchStudio, external: true },
    { label: 'Email', href: `mailto:${site.email}`, external: false },
  ]

  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__cta" data-reveal>
          <div>
            <span className="eyebrow">{t.footer.eyebrow}</span>
            <h2 className="footer__title">
              {t.footer.titleLead}
              <br />
              {t.footer.titleBreak}
              <span className="grad">.</span>
            </h2>
          </div>
          <a className="footer__mail" href={`mailto:${site.email}`}>
            {site.email}
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="footer__bar">
          <a className="footer__brand" href="#top">
            <Logo size={30} />
            <span className="footer__wordmark">{site.wordmarkLower}</span>
          </a>

          <nav className="footer__socials" aria-label={t.a11y.socials}>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                {...(social.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {social.label}
              </a>
            ))}
          </nav>

          <p className="footer__note">
            © {new Date().getFullYear()} {site.name}. {t.footer.note}
          </p>
        </div>
      </div>
    </footer>
  )
}
