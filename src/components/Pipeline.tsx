import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NODES = [
  {
    ann: 'HTTPS · JSON',
    name: 'Client',
    text: 'Browser, mobile app, or another service. Contract defined first, in OpenAPI.',
    edge: true,
  },
  {
    ann: '@RestController',
    name: 'Web layer',
    text: 'Validation, auth, versioning. Thin by principle — no business logic lives here.',
    edge: false,
  },
  {
    ann: '@Service · @Transactional',
    name: 'Domain layer',
    text: 'Where the rules live. Pure, unit-tested, framework-agnostic where it counts.',
    edge: false,
  },
  {
    ann: '@Repository · JPA / jOOQ',
    name: 'Data layer',
    text: 'Indexed, profiled queries. Flyway-migrated schemas. No surprise N+1s.',
    edge: false,
  },
  {
    ann: 'PostgreSQL · Redis · Kafka',
    name: 'Persistence & events',
    text: 'The source of truth, the cache in front of it, and the events that fan out.',
    edge: true,
  },
]

export default function Pipeline() {
  const flowRef = useRef<HTMLDivElement>(null)
  const pulseRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const flow = flowRef.current
    const pulse = pulseRef.current
    if (!flow || !pulse) return

    // A glowing "request" travels through the layers while the section is in view
    const pulseTl = (axis: 'x' | 'y') => {
      const prop = axis === 'x' ? 'left' : 'top'
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.4, paused: true })
      tl.set(pulse, { [prop]: '0%' })
        .to(pulse, { opacity: 1, duration: 0.25 })
        .to(pulse, { [prop]: '100%', duration: 2.6, ease: 'power1.inOut' }, '<')
        .to(pulse, { opacity: 0, duration: 0.25 }, '-=0.3')
      return tl
    }

    const mm = gsap.matchMedia()
    mm.add('(min-width: 861px)', () => {
      const tl = pulseTl('x')
      const st = ScrollTrigger.create({
        trigger: flow,
        start: 'top 80%',
        end: 'bottom 10%',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      })
      return () => {
        tl.kill()
        st.kill()
      }
    })
    mm.add('(max-width: 860px)', () => {
      const tl = pulseTl('y')
      gsap.set(pulse, { left: '50%' })
      const st = ScrollTrigger.create({
        trigger: flow,
        start: 'top 80%',
        end: 'bottom 10%',
        onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
      })
      return () => {
        tl.kill()
        st.kill()
        gsap.set(pulse, { left: 0 })
      }
    })

    return () => mm.revert()
  }, [])

  return (
    <section id="pipeline">
      <div className="wrap">
        <p className="sec-label info">RequestLifecycle : tracing one request through my work</p>
        <h2 className="rv">Every millisecond of a request is a design decision.</h2>
        <p className="sec-intro rv">
          This is the path I obsess over. Clean layering isn't ceremony — it's what makes a
          system testable on Tuesday and debuggable at 3 a.m. on Saturday.
        </p>

        <div className="pipeline" ref={flowRef}>
          {NODES.map((node, i) => (
            <span style={{ display: 'contents' }} key={node.name}>
              {i > 0 && <div className="pl-link" aria-hidden="true" />}
              <div className="pl-node rv" data-kind={node.edge ? 'edge' : undefined}>
                <span className="ann">{node.ann}</span>
                <span className="nm">{node.name}</span>
                <p>{node.text}</p>
              </div>
            </span>
          ))}
          <div className="pl-track" aria-hidden="true">
            <span className="pl-pulse" ref={pulseRef} />
          </div>
        </div>

        <div className="pl-meta rv">
          <span>
            typical p99 <b>&lt; 50 ms</b>
          </span>
          <span>
            test coverage on domain code <b>&gt; 90%</b>
          </span>
          <span>
            every hop <b>traced &amp; metered</b>
          </span>
        </div>
      </div>
    </section>
  )
}
