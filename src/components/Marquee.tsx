const ITEMS = [
  'Spring Boot',
  'Java 21',
  'Kotlin',
  'Kafka',
  'PostgreSQL',
  'Kubernetes',
  'React',
  'TypeScript',
  'GraphQL',
  'Redis',
  'Docker',
  'AWS',
]

export default function Marquee() {
  const track = ITEMS.map((item) => (
    <span className="marquee__item" key={item}>
      {item}
      <span className="marquee__dot" aria-hidden="true">
        ✦
      </span>
    </span>
  ))

  return (
    <div className="marquee" aria-label="Technologies I work with">
      <div className="marquee__track">
        <div className="marquee__group">{track}</div>
        <div className="marquee__group" aria-hidden="true">
          {track}
        </div>
      </div>
    </div>
  )
}
