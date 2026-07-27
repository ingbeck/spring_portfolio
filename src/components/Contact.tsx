import { useLanguage } from '../i18n/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()
  const { curl } = t.contact
  return (
    <section id="contact">
      <div className="wrap contact-grid">
        <div>
          <p className="sec-label info">{t.contact.secLabel}</p>
          <h2 className="rv">{t.contact.h2}</h2>
          <p className="sec-intro rv" style={{ marginBottom: 0 }}>
            {t.contact.intro}
          </p>
          <div className="contact-links rv">
            <a className="btn btn-primary" href="mailto:hello@ingobecker.de">
              {t.contact.emailLabel}
            </a>
            <a className="btn btn-ghost" href="https://github.com" rel="noopener">
              {t.contact.githubLabel}
            </a>
            <a className="btn btn-ghost" href="https://linkedin.com" rel="noopener">
              {t.contact.linkedinLabel}
            </a>
          </div>
        </div>
        <div
          className="curl rv"
          role="img"
          aria-label="Example curl request to the contact endpoint returning 201 Created"
        >
          <span className="p">$</span> curl -X <span className="m">POST</span>{' '}
          <span className="u">https://ingobecker.de/contact</span> \{'\n'}
          <span className="p">{'  -H'}</span> 'Content-Type: application/json' \{'\n'}
          <span className="p">{'  -d'}</span> {`'{`}{'\n'}
          {`    "from":    "you",`}{'\n'}
          {`    "subject": "${curl.subject}",`}{'\n'}
          {`    "budget":  "${curl.budget}"`}{'\n'}
          {`  }'`}{'\n'}
          {'\n'}
          <span className="ok">HTTP/2 201 Created</span>{'\n'}
          <span className="p">{`{ "reply_within": "${curl.replyWithin}", "coffee": "${curl.coffee}" }`}</span>
        </div>
      </div>
    </section>
  )
}
