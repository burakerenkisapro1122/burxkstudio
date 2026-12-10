import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import LanguageSwitch from './LanguageSwitch.jsx'
import { site } from '../config.js'
import { useI18n } from '../i18n/LanguageProvider.jsx'

export default function Navbar({ featured }) {
  const { t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const ctaHref = featured?.links?.direct || featured?.storeUrl || '#games'
  const isExternal = ctaHref.startsWith('http')

  const links = [
    { href: '#games', label: t.nav.games },
    { href: '#about', label: t.nav.studio },
    { href: '#contact', label: t.nav.contact },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
          <Logo size={38} />
          <span className="nav__wordmark">
            <strong>{site.wordmarkTop}</strong>
            <span>{site.wordmarkBottom}</span>
          </span>
        </a>

        <div className="nav__actions">
          <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label={t.a11y.mainNav}>
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a
              className="btn btn--primary nav__cta"
              href={ctaHref}
              onClick={() => setOpen(false)}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {t.nav.play}
            </a>
          </nav>

          <LanguageSwitch />

          <button
            type="button"
            className={`nav__burger ${open ? 'is-open' : ''}`}
            aria-label={t.a11y.menu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
