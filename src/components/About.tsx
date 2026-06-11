export default function About() {
  return (
    <section id="about">
      <div className="wrap about">
        <div>
          <p className="sec-label info">AboutHandler : human behind the services</p>
          <h2 className="rv">Fullstack, with the center of gravity in the backend.</h2>
          <p className="lede rv">
            Most outages I've debugged weren't caused by exotic bugs. They were caused by
            systems nobody could reason about. So I build the other kind.
          </p>
          <p className="rv">
            That means contracts before code, migrations before features, and dashboards
            before launch. On the frontend I keep the same discipline: typed APIs end to end,
            honest loading states, interfaces that tell users the truth about what the system
            is doing.
          </p>
          <p className="rv">
            Based in Köln, working remote-first across the EU. Available for backend-heavy
            product teams and complicated migrations other people politely decline.
          </p>
        </div>
        <dl className="facts rv">
          <div>
            <dt>location</dt>
            <dd>Köln, Germany (CET)</dd>
          </div>
          <div>
            <dt>experience</dt>
            <dd>10 years on the JVM</dd>
          </div>
          <div>
            <dt>focus</dt>
            <dd>Spring Boot · APIs · data</dd>
          </div>
          <div>
            <dt>languages</dt>
            <dd>DE · EN</dd>
          </div>
          <div>
            <dt>availability</dt>
            <dd className="ok">● open from Aug 2026</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
