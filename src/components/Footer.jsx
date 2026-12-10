import Logo from './Logo.jsx'
import { site } from '../config.js'

const socials = [
  { label: 'Steam', href: '#' },
  { label: 'YouTube', href: '#' },
  { label: 'Discord', href: '#' },
  { label: 'X', href: '#' },
]

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__cta" data-reveal>
          <div>
            <span className="eyebrow">Contact</span>
            <h2 className="footer__title">
              Got a project?
              <br />
              Let’s talk<span className="grad">.</span>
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

          <nav className="footer__socials" aria-label="Social links">
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
          </nav>

          <p className="footer__note">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
