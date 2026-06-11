const SERVICES = [
  {
    index: '01',
    title: 'API & Microservice Architecture',
    description:
      'Domain-driven services with crisp contracts — REST, GraphQL and gRPC on Spring Boot and Spring Cloud, designed to be split, scaled and understood.',
    tags: ['Spring Boot', 'Spring Cloud', 'DDD', 'OpenAPI'],
  },
  {
    index: '02',
    title: 'Event-Driven Systems',
    description:
      'Kafka pipelines, transactional outboxes and exactly-once processing. Systems that absorb spikes instead of paging you at 3 a.m.',
    tags: ['Kafka', 'RabbitMQ', 'CQRS', 'Outbox pattern'],
  },
  {
    index: '03',
    title: 'Performance & Reliability',
    description:
      'JVM tuning, load testing and observability with real SLOs. p99 latencies you can publish and dashboards that tell the truth.',
    tags: ['Grafana', 'Prometheus', 'Gatling', 'GraalVM'],
  },
  {
    index: '04',
    title: 'Fullstack Delivery',
    description:
      'React and TypeScript frontends wired to the backends I build — plus the CI/CD and Kubernetes setup to ship it all continuously.',
    tags: ['React', 'TypeScript', 'Kubernetes', 'GitHub Actions'],
  },
]

export default function Expertise() {
  return (
    <section className="section expertise" id="expertise">
      <div className="container">
        <p className="section-label">02 — Expertise</p>
        <h2 className="section-title" data-reveal>
          Four things I do exceptionally well.
        </h2>

        <div className="expertise__grid" data-reveal-group>
          {SERVICES.map((service) => (
            <article className="card" key={service.index}>
              <span className="card__index">{service.index}</span>
              <h3 className="card__title">{service.title}</h3>
              <p className="card__description">{service.description}</p>
              <ul className="card__tags">
                {service.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
