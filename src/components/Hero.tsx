import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useLanguage } from '../i18n/LanguageContext'
import type { Lang, LogLine } from '../i18n/translations'

const prefersReduced =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function lineDelay(line: LogLine, isFirst: boolean): number {
  if (isFirst) return 400
  if (line.kind === 'banner') return 60
  if (line.kind === 'plain' && line.text.trim() === '') return 80
  return 170
}

function heroSub(lang: Lang) {
  if (lang === 'de') {
    return (
      <>
        Ich bin <b>Ingo Becker</b>, ein Fullstack-Entwickler mit Spezialisierung auf{' '}
        <b>Spring Boot</b>. Ich entwerfe und liefere JVM-Backends, die bei p99 schnell bleiben,
        in Produktion beobachtbar und langweilig im Betrieb sind — und baue dann die
        Oberflächen, die darauf aufsetzen.
      </>
    )
  }
  return (
    <>
      I'm <b>Ingo Becker</b>, a fullstack developer specialized in <b>Spring Boot</b>. I design
      and ship JVM backends that stay fast at p99, observable in production, and boring to
      operate — then build the interfaces that sit on top of them.
    </>
  )
}

export default function Hero() {
  const { lang, t } = useLanguage()
  const LINES = t.hero.bootLines
  const LOGGER_PAD = Math.max(...LINES.map((l) => (l.kind === 'log' ? l.logger.length : 0)))
  const [visible, setVisible] = useState(prefersReduced ? LINES.length : 0)
  const [booted, setBooted] = useState(prefersReduced)
  const heroRef = useRef<HTMLDivElement>(null)

  const finishBoot = useCallback(() => {
    setVisible(LINES.length)
    setBooted(true)
  }, [LINES.length])

  // Typewriter: reveal one line at a time, then settle into the hero
  useEffect(() => {
    if (booted) return
    if (visible >= LINES.length) {
      const timer = setTimeout(() => setBooted(true), 350)
      return () => clearTimeout(timer)
    }
    const timer = setTimeout(
      () => setVisible((v) => v + 1),
      lineDelay(LINES[visible], visible === 0),
    )
    return () => clearTimeout(timer)
  }, [visible, booted, LINES])

  // Enter skips the boot sequence
  useEffect(() => {
    if (booted) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') finishBoot()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [booted, finishBoot])

  // Slide the hero content in once the app has "started"
  useEffect(() => {
    if (!booted || prefersReduced || !heroRef.current) return
    const tween = gsap.from(heroRef.current, {
      opacity: 0,
      y: 18,
      duration: 0.9,
      ease: 'power3.out',
      clearProps: 'all',
    })
    return () => {
      tween.kill()
    }
  }, [booted])

  const renderLine = (line: LogLine, i: number) => {
    const on = i < visible
    const caret = !booted && on && i === visible - 1 && <span className="caret" />
    if (line.kind === 'log') {
      return (
        <span className={`ln${on ? ' on' : ''}`} key={i}>
          <i className="ts">{line.ts}</i>
          {'  '}
          <i className={line.level === 'WARN' ? 'lvl-warn' : 'lvl-info'}>{line.level}</i>
          {' --- [main] '}
          <i className="cls">{line.logger.padEnd(LOGGER_PAD)}</i>
          {' : '}
          {line.msg}
          {caret}
        </span>
      )
    }
    return (
      <span className={`ln${line.kind === 'banner' ? ' banner' : ''}${on ? ' on' : ''}`} key={i}>
        {line.text || ' '}
        {caret}
      </span>
    )
  }

  return (
    <section className="hero" id="top" style={{ borderTop: 'none' }}>
      {!booted && (
        <button className="skip-boot" type="button" onClick={finishBoot}>
          {t.hero.skipBoot}
        </button>
      )}
      <div className="wrap">
        <pre className="bootlog" aria-label="Spring Boot startup log (decorative)">
          {LINES.map((line, i) => renderLine(line, i))}
        </pre>
        <div className={`hero-main${booted ? ' ready' : ''}`} ref={heroRef}>
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1>
            {t.hero.h1Line1}
            <br />
            <span className="dim">{t.hero.h1Line2}</span>
          </h1>
          <p className="hero-sub">{heroSub(lang)}</p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#contact">
              {t.hero.ctaContact}
            </a>
            <a className="btn btn-ghost" href="#work">
              {t.hero.ctaWork}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
