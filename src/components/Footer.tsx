export default function Footer() {
  return (
    <footer className="footer section" id="contact">
      <div className="container">
        <p className="section-label">05 — Contact</p>

        <h2 className="footer__title" data-reveal>
          Let's build something
          <br />
          <span className="footer__title-accent">that lasts.</span>
        </h2>

        <div className="footer__cta" data-reveal>
          <a className="footer__email" href="mailto:hello@lukasberger.dev">
            hello@lukasberger.dev
          </a>
          <p className="footer__hint">
            Usually replies within a day. Architecture reviews, greenfield builds and
            rescue missions welcome.
          </p>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Lukas Berger — Fullstack · Spring Boot</p>
          <ul className="footer__socials">
            <li>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://x.com" target="_blank" rel="noreferrer">
                X
              </a>
            </li>
          </ul>
          <a className="footer__top" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
