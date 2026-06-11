import { Suspense, lazy, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'

const ParticleField = lazy(() => import('./three/ParticleField'))

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.fromTo('.hero__canvas-wrap', { opacity: 0 }, { opacity: 1, duration: 1.6 }, 0)
        .fromTo(
          '.hero__line-inner',
          { yPercent: 110 },
          { yPercent: 0, duration: 1.1, stagger: 0.14 },
          0.2,
        )
        .fromTo(
          '.hero__badge',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          0.5,
        )
        .fromTo(
          '.hero__sub',
          { y: 32, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          0.85,
        )
        .fromTo(
          '.hero__actions > *',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 },
          1.0,
        )
        .fromTo(
          '.hero__meta > *',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
          1.2,
        )
        .fromTo('.hero__scroll', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.5)
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="hero" id="top" ref={rootRef}>
      <div className="hero__canvas-wrap">
        <Suspense fallback={null}>
          <ParticleField />
        </Suspense>
      </div>
      <div className="hero__gradient" aria-hidden="true" />

      <div className="hero__content container">
        <p className="hero__badge">
          <span className="hero__badge-dot" aria-hidden="true" />
          Available for new projects · Berlin / Remote
        </p>

        <h1 className="hero__title">
          <span className="hero__line">
            <span className="hero__line-inner">Backends that</span>
          </span>
          <span className="hero__line">
            <span className="hero__line-inner hero__line-inner--accent">never miss</span>
          </span>
          <span className="hero__line">
            <span className="hero__line-inner">a beat.</span>
          </span>
        </h1>

        <p className="hero__sub">
          I'm <strong>Lukas Berger</strong> — a fullstack developer specialized in{' '}
          <strong>Spring Boot</strong>. I design and build resilient APIs, event-driven
          systems and cloud-native platforms that stay fast when traffic doesn't.
        </p>

        <div className="hero__actions">
          <a className="button button--primary" href="#work">
            View selected work
          </a>
          <a className="button button--ghost" href="#contact">
            Get in touch
          </a>
        </div>

        <ul className="hero__meta">
          <li>
            <span className="hero__meta-value">9+</span>
            <span className="hero__meta-label">years in production</span>
          </li>
          <li>
            <span className="hero__meta-value">120M</span>
            <span className="hero__meta-label">requests/day served</span>
          </li>
          <li>
            <span className="hero__meta-value">99.99%</span>
            <span className="hero__meta-label">uptime, on call &amp; calm</span>
          </li>
        </ul>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to about section">
        <span className="hero__scroll-line" aria-hidden="true" />
        scroll
      </a>
    </section>
  )
}
