import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 9, suffix: '+', label: 'Years building backends' },
  { value: 46, suffix: '', label: 'Services running in production' },
  { value: 11, suffix: 'k', label: 'Peak transactions per second' },
  { value: 99.99, suffix: '%', label: 'Uptime across critical systems', decimals: 2 },
]

export default function About() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stat__value').forEach((el) => {
        const value = parseFloat(el.dataset.value ?? '0')
        const decimals = parseInt(el.dataset.decimals ?? '0', 10)
        const counter = { current: 0 }
        gsap.to(counter, {
          current: value,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
          onUpdate: () => {
            el.textContent = counter.current.toFixed(decimals) + (el.dataset.suffix ?? '')
          },
        })
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="section about" id="about" ref={rootRef}>
      <div className="container">
        <p className="section-label">01 — About</p>

        <div className="about__grid">
          <h2 className="section-title" data-reveal>
            The engine room is where I do my best work.
          </h2>

          <div className="about__copy" data-reveal-group>
            <p>
              Most people only notice a backend when it breaks. My job is to make sure
              that moment never comes. For nearly a decade I've been designing the
              systems behind fintech platforms, logistics networks and e-commerce
              storefronts — the quiet machinery that keeps products fast, consistent
              and online.
            </p>
            <p>
              My toolbox is built around the <strong>Spring ecosystem</strong>: Boot,
              Cloud, Security, Data and WebFlux, paired with Kafka, PostgreSQL and
              Kubernetes. On the frontend I ship React and TypeScript — because owning
              the full stack means owning the outcome, not just a layer of it.
            </p>
            <p>
              I care about boring deployments, honest dashboards and APIs so clean
              they read like documentation.
            </p>
          </div>
        </div>

        <ul className="about__stats" data-reveal-group>
          {STATS.map((stat) => (
            <li className="stat" key={stat.label}>
              <span
                className="stat__value"
                data-value={stat.value}
                data-suffix={stat.suffix}
                data-decimals={stat.decimals ?? 0}
              >
                {stat.value.toFixed(stat.decimals ?? 0)}
                {stat.suffix}
              </span>
              <span className="stat__label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
