export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap contact-grid">
        <div>
          <p className="sec-label info">ContactController : accepting requests</p>
          <h2 className="rv">One endpoint left to call.</h2>
          <p className="sec-intro rv" style={{ marginBottom: 0 }}>
            Tell me what you're building and where it hurts — current stack, load profile,
            deadline. I reply within one business day, usually with questions.
          </p>
          <div className="contact-links rv">
            <a className="btn btn-primary" href="mailto:hello@lukasbrandt.dev">
              hello@lukasbrandt.dev
            </a>
            <a className="btn btn-ghost" href="https://github.com" rel="noopener">
              GitHub ↗
            </a>
            <a className="btn btn-ghost" href="https://linkedin.com" rel="noopener">
              LinkedIn ↗
            </a>
          </div>
        </div>
        <div
          className="curl rv"
          role="img"
          aria-label="Example curl request to the contact endpoint returning 201 Created"
        >
          <span className="p">$</span> curl -X <span className="m">POST</span>{' '}
          <span className="u">https://lukasbrandt.dev/contact</span> \{'\n'}
          <span className="p">{'  -H'}</span> 'Content-Type: application/json' \{'\n'}
          <span className="p">{'  -d'}</span> {`'{`}{'\n'}
          {`    "from":    "you",`}{'\n'}
          {`    "subject": "we need a backend that scales",`}{'\n'}
          {`    "budget":  "honest"`}{'\n'}
          {`  }'`}{'\n'}
          {'\n'}
          <span className="ok">HTTP/2 201 Created</span>{'\n'}
          <span className="p">{`{ "reply_within": "24h", "coffee": "included" }`}</span>
        </div>
      </div>
    </section>
  )
}
