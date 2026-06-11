import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const prefersReduced =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

type LogLine =
  | { kind: 'plain' | 'banner'; text: string }
  | { kind: 'log'; ts: string; level: 'INFO' | 'WARN'; logger: string; msg: string }

const LINES: LogLine[] = [
  { kind: 'plain', text: '$ java -jar lukas-brandt.jar' },
  { kind: 'plain', text: '' },
  { kind: 'banner', text: '  .   ____          _            __ _ _' },
  { kind: 'banner', text: ' /\\\\ / ___\'_ __ _ _(_)_ __  __ _ \\ \\ \\ \\' },
  { kind: 'banner', text: '( ( )\\___ | \'_ | \'_| | \'_ \\/ _` | \\ \\ \\ \\' },
  { kind: 'banner', text: ' \\\\/  ___)| |_)| | | | | || (_| |  ) ) ) )' },
  { kind: 'banner', text: '  \'  |____| .__|_| |_|_| |_\\__, | / / / /' },
  { kind: 'banner', text: ' =========|_|==============|___/=/_/_/_/' },
  { kind: 'plain', text: ' :: Spring Boot ::                (v3.3.x)' },
  { kind: 'plain', text: '' },
  {
    kind: 'log',
    ts: '09:41:02.114',
    level: 'INFO',
    logger: 'PortfolioApplication',
    msg: 'Starting on JVM 21 with profile "production"',
  },
  {
    kind: 'log',
    ts: '09:41:02.387',
    level: 'INFO',
    logger: 'TomcatWebServer',
    msg: 'Tomcat started on port 8080 (https)',
  },
  {
    kind: 'log',
    ts: '09:41:02.401',
    level: 'WARN',
    logger: 'HypeFilter',
    msg: 'Buzzwords disabled. Shipping actual software.',
  },
  {
    kind: 'log',
    ts: '09:41:02.512',
    level: 'INFO',
    logger: 'PortfolioApplication',
    msg: 'Started PortfolioApplication in 0.912 seconds',
  },
]

const LOGGER_PAD = Math.max(...LINES.map((l) => (l.kind === 'log' ? l.logger.length : 0)))

function lineDelay(line: LogLine, isFirst: boolean): number {
  if (isFirst) return 400
  if (line.kind === 'banner') return 60
  if (line.kind === 'plain' && line.text.trim() === '') return 80
  return 170
}

export default function Hero() {
  const [visible, setVisible] = useState(prefersReduced ? LINES.length : 0)
  const [booted, setBooted] = useState(prefersReduced)
  const heroRef = useRef<HTMLDivElement>(null)

  const finishBoot = useCallback(() => {
    setVisible(LINES.length)
    setBooted(true)
  }, [])

  // Typewriter: reveal one line at a time, then settle into the hero
  useEffect(() => {
    if (booted) return
    if (visible >= LINES.length) {
      const t = setTimeout(() => setBooted(true), 350)
      return () => clearTimeout(t)
    }
    const t = setTimeout(
      () => setVisible((v) => v + 1),
      lineDelay(LINES[visible], visible === 0),
    )
    return () => clearTimeout(t)
  }, [visible, booted])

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
          skip boot ↵
        </button>
      )}
      <div className="wrap">
        <pre className="bootlog" aria-label="Spring Boot startup log (decorative)">
          {LINES.map(renderLine)}
        </pre>
        <div className={`hero-main${booted ? ' ready' : ''}`} ref={heroRef}>
          <p className="eyebrow">application running · port 8080 · köln, de</p>
          <h1>
            Backends that don't&nbsp;blink.
            <br />
            <span className="dim">Frontends that don't&nbsp;fight&nbsp;you.</span>
          </h1>
          <p className="hero-sub">
            I'm <b>Lukas Brandt</b>, a fullstack developer specialized in <b>Spring Boot</b>. I
            design and ship JVM backends that stay fast at p99, observable in production, and
            boring to operate — then build the interfaces that sit on top of them.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#contact">
              POST /contact
            </a>
            <a className="btn btn-ghost" href="#work">
              GET /work
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
