export default function Stack() {
  return (
    <section id="stack">
      <div className="wrap">
        <p className="sec-label info">ConfigLoader : profile 'production' active</p>
        <h2 className="rv">Configuration over guesswork.</h2>
        <p className="sec-intro rv">
          Ten years on the JVM, the last seven of them deep in the Spring ecosystem. The
          frontend column is real, not decorative — I ship the whole vertical.
        </p>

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
              {'    '}<span className="k">contracts-first</span>: <span className="v">true</span>     <span className="c"># the API spec is the meeting</span>{'\n'}
              {'    '}<span className="k">observability</span>:   <span className="v">always</span>   <span className="c"># if it isn't measured, it isn't done</span>{'\n'}
              {'    '}<span className="k">cleverness</span>:      <span className="v">budgeted</span> <span className="c"># boring code, interesting systems</span>
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
