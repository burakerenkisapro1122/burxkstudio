import { useI18n } from '../i18n/LanguageProvider.jsx'

const LANGS = ['en', 'tr']

export default function LanguageSwitch() {
  const { lang, setLang, t } = useI18n()

  return (
    <div className="lang" role="group" aria-label={t.a11y.language}>
      {LANGS.map((code) => (
        <button
          key={code}
          type="button"
          className={`lang__btn ${lang === code ? 'is-active' : ''}`}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
