import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../i18n/LanguageContext'

gsap.registerPlugin(ScrollTrigger)

export default function Pipeline() {
  const { t } = useLanguage()
  const NODES = t.pipeline.nodes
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
        <p className="sec-label info">{t.pipeline.secLabel}</p>
        <h2 className="rv">{t.pipeline.h2}</h2>
        <p className="sec-intro rv">{t.pipeline.intro}</p>

        <div className="pipeline" ref={flowRef}>
          {NODES.map((node, i) => (
            <span style={{ display: 'contents' }} key={node.id}>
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
            {t.pipeline.metaP99.prefix} <b>{t.pipeline.metaP99.value}</b>
          </span>
          <span>
            {t.pipeline.metaCoverage.prefix} <b>{t.pipeline.metaCoverage.value}</b>
          </span>
          <span>
            {t.pipeline.metaHop.prefix} <b>{t.pipeline.metaHop.value}</b>
          </span>
        </div>
      </div>
    </section>
  )
}
