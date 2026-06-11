import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Tokenised Spring Boot snippet, rendered line by line so GSAP can stagger it.
type Token = { text: string; type?: 'kw' | 'type' | 'ann' | 'str' | 'fn' | 'cm' | 'num' }
const CODE: Token[][] = [
  [{ text: '@RestController', type: 'ann' }],
  [{ text: '@RequestMapping', type: 'ann' }, { text: '(' }, { text: '"/api/v1/orders"', type: 'str' }, { text: ')' }],
  [
    { text: 'public', type: 'kw' },
    { text: ' ' },
    { text: 'class', type: 'kw' },
    { text: ' ' },
    { text: 'OrderController', type: 'type' },
    { text: ' {' },
  ],
  [{ text: '' }],
  [
    { text: '    ' },
    { text: 'private', type: 'kw' },
    { text: ' ' },
    { text: 'final', type: 'kw' },
    { text: ' ' },
    { text: 'OrderService', type: 'type' },
    { text: ' orders;' },
  ],
  [{ text: '' }],
  [{ text: '    ' }, { text: '@PostMapping', type: 'ann' }],
  [
    { text: '    ' },
    { text: 'ResponseEntity', type: 'type' },
    { text: '<' },
    { text: 'OrderResponse', type: 'type' },
    { text: '> ' },
    { text: 'create', type: 'fn' },
    { text: '(' },
    { text: '@Valid', type: 'ann' },
    { text: ' ' },
    { text: '@RequestBody', type: 'ann' },
    { text: ' ' },
    { text: 'PlaceOrder', type: 'type' },
    { text: ' cmd) {' },
  ],
  [
    { text: '        ' },
    { text: 'var', type: 'kw' },
    { text: ' order = orders.' },
    { text: 'place', type: 'fn' },
    { text: '(cmd);  ' },
    { text: '// idempotent, outbox-backed', type: 'cm' },
  ],
  [
    { text: '        ' },
    { text: 'return', type: 'kw' },
    { text: ' ResponseEntity' },
  ],
  [
    { text: '            .' },
    { text: 'created', type: 'fn' },
    { text: '(order.' },
    { text: 'location', type: 'fn' },
    { text: '())' },
  ],
  [
    { text: '            .' },
    { text: 'body', type: 'fn' },
    { text: '(OrderResponse.' },
    { text: 'from', type: 'fn' },
    { text: '(order));' },
  ],
  [{ text: '    }' }],
  [{ text: '}' }],
]

export default function CodeShowcase() {
  const rootRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.code-window',
        { y: 64, opacity: 0, rotateX: 6 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.code-window', start: 'top 80%' },
        },
      )
      gsap.fromTo(
        '.code-window__line',
        { opacity: 0, x: 12 },
        {
          opacity: 1,
          x: 0,
          duration: 0.4,
          ease: 'power2.out',
          stagger: 0.06,
          scrollTrigger: { trigger: '.code-window', start: 'top 70%' },
        },
      )
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="section code-showcase" ref={rootRef}>
      <div className="container code-showcase__grid">
        <div className="code-showcase__copy">
          <p className="section-label">03 — Craft</p>
          <h2 className="section-title" data-reveal>
            Clean contracts. Boring deployments. Happy pagers.
          </h2>
          <p className="code-showcase__text" data-reveal>
            Code is read a hundred times more often than it's written — and operated a
            thousand times longer than that. I write Spring services that the next
            engineer can navigate in minutes and the on-call rotation can forget about.
          </p>
          <ul className="code-showcase__points" data-reveal-group>
            <li>Hexagonal architecture, tested at the boundaries</li>
            <li>Idempotent endpoints with transactional outboxes</li>
            <li>Observability baked in, not bolted on</li>
          </ul>
        </div>

        <div className="code-window" role="img" aria-label="Spring Boot REST controller code example">
          <div className="code-window__bar">
            <span className="code-window__dot" />
            <span className="code-window__dot" />
            <span className="code-window__dot" />
            <span className="code-window__file">OrderController.java</span>
          </div>
          <pre className="code-window__body">
            <code>
              {CODE.map((line, i) => (
                <span className="code-window__line" key={i}>
                  <span className="code-window__num">{String(i + 1).padStart(2, '0')}</span>
                  {line.map((token, j) =>
                    token.type ? (
                      <span className={`tok-${token.type}`} key={j}>
                        {token.text}
                      </span>
                    ) : (
                      <span key={j}>{token.text}</span>
                    ),
                  )}
                  {'\n'}
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}
