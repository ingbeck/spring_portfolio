import { useLanguage } from '../i18n/LanguageContext'

export default function Topbar() {
  const { lang, t, setLang } = useLanguage()

  return (
    <header className="topbar">
      <div className="wrap">
        <a className="brand" href="#top">
          <b>~/</b>ingo-becker
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#pipeline">{t.topbar.nav.pipeline}</a>
          <a href="#stack">{t.topbar.nav.stack}</a>
          <a href="#work">{t.topbar.nav.work}</a>
          <a href="#contact">{t.topbar.nav.contact}</a>
        </nav>
        <fieldset className="lang-switch">
          <legend className="sr-only">{t.topbar.langLabel}</legend>
          <button
            type="button"
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
          >
            EN
          </button>
          <button
            type="button"
            className={lang === 'de' ? 'active' : ''}
            onClick={() => setLang('de')}
            aria-pressed={lang === 'de'}
          >
            DE
          </button>
        </fieldset>
      </div>
    </header>
  )
}
