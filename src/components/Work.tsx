import { useLanguage } from '../i18n/LanguageContext'

export default function Work() {
  const { t } = useLanguage()
  const SERVICES = t.work.services
  return (
    <section id="work">
      <div className="wrap">
        <p className="sec-label info">{t.work.secLabel}</p>
        <h2 className="rv">{t.work.h2}</h2>
        <p className="sec-intro rv">
          {t.work.introBefore}
          <b>{t.work.introBold}</b>
        </p>

        <div className="services">
          {SERVICES.map((svc) => (
            <article className="svc rv" key={svc.id}>
              <span className="svc-status">{svc.status}</span>
              <h3>{svc.title}</h3>
              <p>{svc.text}</p>
              <div className="svc-metrics">
                {svc.metrics.map((m) => (
                  <div key={m.id}>
                    {m.label}
                    <b>{m.value}</b>
                  </div>
                ))}
              </div>
              <span className="svc-stack">{svc.stack}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
