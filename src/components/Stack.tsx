import { useLanguage } from '../i18n/LanguageContext'

export default function Stack() {
  const { t } = useLanguage()
  return (
    <section id="stack">
      <div className="wrap">
        <p className="sec-label info">{t.stack.secLabel}</p>
        <h2 className="rv">{t.stack.h2}</h2>
        <p className="sec-intro rv">{t.stack.intro}</p>

        <div className="yml rv">
          <div className="yml-bar" aria-hidden="true">
            <span className="dot" />
            <span className="dot" />
            <span className="dot" />
            <span className="fn">application.yml</span>
          </div>
          <pre>
            <code>
              <span className="k">developer</span>:{'\n'}
              {'  '}<span className="k">core</span>:      [<span className="s">java-21</span>, <span className="s">kotlin</span>, <span className="s">spring-boot-3</span>, <span className="s">spring-security</span>]{'\n'}
              {'  '}<span className="k">data</span>:      [<span className="s">postgresql</span>, <span className="s">redis</span>, <span className="s">kafka</span>, <span className="s">flyway</span>, <span className="s">jooq</span>]{'\n'}
              {'  '}<span className="k">api</span>:       [<span className="s">rest</span>, <span className="s">graphql</span>, <span className="s">grpc</span>, <span className="s">openapi-first</span>]{'\n'}
              {'  '}<span className="k">ops</span>:       [<span className="s">docker</span>, <span className="s">kubernetes</span>, <span className="s">github-actions</span>, <span className="s">grafana</span>, <span className="s">otel</span>]{'\n'}
              {'  '}<span className="k">frontend</span>:  [<span className="s">typescript</span>, <span className="s">react</span>, <span className="s">thymeleaf</span>, <span className="s">htmx</span>]{'\n'}
              {'  '}<span className="k">testing</span>:   [<span className="s">junit-5</span>, <span className="s">testcontainers</span>, <span className="s">gatling</span>, <span className="s">archunit</span>]{'\n'}
              {'  '}<span className="k">principles</span>:{'\n'}
              {'    '}<span className="k">contracts-first</span>: <span className="v">true</span>     <span className="c">{t.stack.comments.contracts}</span>{'\n'}
              {'    '}<span className="k">observability</span>:   <span className="v">always</span>   <span className="c">{t.stack.comments.observability}</span>{'\n'}
              {'    '}<span className="k">cleverness</span>:      <span className="v">budgeted</span> <span className="c">{t.stack.comments.cleverness}</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
