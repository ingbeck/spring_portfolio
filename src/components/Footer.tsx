import { useLanguage } from '../i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  return (
    <footer>
      <div className="wrap">
        <span>{t.footer.copyright(new Date().getFullYear())}</span>
        <span>
          {t.footer.shutdown} <a href="#top">{t.footer.scrollTop}</a>
        </span>
      </div>
    </footer>
  )
}
