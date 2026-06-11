const PROJECTS = [
  {
    index: '01',
    title: 'PulsePay',
    kind: 'Payment orchestration platform',
    result: '11,000 TPS at peak with exactly-once ledger writes',
    tags: ['Spring Boot', 'Kafka', 'PostgreSQL'],
  },
  {
    index: '02',
    title: 'Freightline',
    kind: 'Logistics telemetry pipeline',
    result: 'Live tracking for 12,000 vehicles across Europe',
    tags: ['Spring Boot', 'Kubernetes', 'TimescaleDB'],
  },
  {
    index: '03',
    title: 'Mercury',
    kind: 'Headless commerce backend',
    result: 'p99 under 45 ms across 14 storefronts',
    tags: ['Kotlin', 'Spring WebFlux', 'Redis'],
  },
  {
    index: '04',
    title: 'Ledgerline',
    kind: 'Open-banking aggregation API',
    result: '2.4M accounts synced nightly, zero missed SLAs',
    tags: ['Java 21', 'Spring Batch', 'AWS'],
  },
]

export default function Projects() {
  return (
    <section className="section projects" id="work">
      <div className="container">
        <p className="section-label">04 — Selected work</p>
        <h2 className="section-title" data-reveal>
          Systems quietly doing their job, right now.
        </h2>

        <ul className="projects__list" data-reveal-group>
          {PROJECTS.map((project) => (
            <li className="project" key={project.index}>
              <a className="project__link" href="#contact" aria-label={`${project.title} — ${project.kind}`}>
                <span className="project__index">{project.index}</span>
                <span className="project__main">
                  <span className="project__title">{project.title}</span>
                  <span className="project__kind">{project.kind}</span>
                </span>
                <span className="project__result">{project.result}</span>
                <span className="project__tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </span>
                <span className="project__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="projects__note" data-reveal>
          Client names are confidential — happy to walk through architecture and
          numbers in a call.
        </p>
      </div>
    </section>
  )
}
