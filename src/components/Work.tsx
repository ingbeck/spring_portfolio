const SERVICES = [
  {
    status: 'UP · since 2023',
    title: 'Checkout platform, fashion e-commerce',
    text: 'Rebuilt a monolith checkout into Spring Boot services with Kafka-backed order events. Survived two Black Fridays without a single dropped order.',
    metrics: [
      { label: 'peak load', value: '1,400 req/s' },
      { label: 'p99 latency', value: '38 ms' },
      { label: 'uptime, 12 mo', value: '99.98%' },
      { label: 'team size', value: '4 devs' },
    ],
    stack: 'spring-boot · kafka · postgres · redis · react',
  },
  {
    status: 'UP · since 2024',
    title: 'Payments reconciliation engine',
    text: 'Batch + streaming engine matching PSP settlements against ledger entries for a fintech. Found €240k of silent mismatches in its first month.',
    metrics: [
      { label: 'records / night', value: '9.2 M' },
      { label: 'match rate', value: '99.97%' },
      { label: 'batch window', value: '−68%' },
      { label: 'audit trail', value: 'complete' },
    ],
    stack: 'spring-batch · jooq · postgres · grafana',
  },
  {
    status: 'UP · since 2022',
    title: 'Live logistics tracking API',
    text: 'Real-time shipment tracking over WebSockets and REST for a freight network — position updates, ETAs, and webhooks for 30+ integrators.',
    metrics: [
      { label: 'concurrent streams', value: '18k' },
      { label: 'update latency', value: '< 200 ms' },
      { label: 'integrators', value: '30+' },
      { label: 'sdk languages', value: '3' },
    ],
    stack: 'spring-webflux · kafka · redis · typescript',
  },
]

export default function Work() {
  return (
    <section id="work">
      <div className="wrap">
        <p className="sec-label info">ServiceRegistry : 3 of 14 services shown</p>
        <h2 className="rv">Selected systems, reported like services.</h2>
        <p className="sec-intro rv">
          Numbers from production, because that's where software either works or doesn't.{' '}
          <b>All client names withheld; metrics are real.</b>
        </p>

        <div className="services">
          {SERVICES.map((svc) => (
            <article className="svc rv" key={svc.title}>
              <span className="svc-status">{svc.status}</span>
              <h3>{svc.title}</h3>
              <p>{svc.text}</p>
              <div className="svc-metrics">
                {svc.metrics.map((m) => (
                  <div key={m.label}>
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
