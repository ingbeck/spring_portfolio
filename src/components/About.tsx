import { useLanguage } from '../i18n/LanguageContext'

export default function About() {
  const { t } = useLanguage()
  const { facts } = t.about
  return (
    <section id="about">
      <div className="wrap about">
        <div>
          <p className="sec-label info">{t.about.secLabel}</p>
          <h2 className="rv">{t.about.h2}</h2>
          <p className="lede rv">{t.about.lede}</p>
          <p className="rv">{t.about.p2}</p>
          <p className="rv">{t.about.p3}</p>
        </div>
        <dl className="facts rv">
          <div>
            <dt>{facts.location.label}</dt>
            <dd>{facts.location.value}</dd>
          </div>
          <div>
            <dt>{facts.experience.label}</dt>
            <dd>{facts.experience.value}</dd>
          </div>
          <div>
            <dt>{facts.focus.label}</dt>
            <dd>{facts.focus.value}</dd>
          </div>
          <div>
            <dt>{facts.languages.label}</dt>
            <dd>{facts.languages.value}</dd>
          </div>
          <div>
            <dt>{facts.availability.label}</dt>
            <dd className="ok">{facts.availability.value}</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
