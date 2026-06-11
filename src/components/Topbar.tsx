export default function Topbar() {
  return (
    <header className="topbar">
      <div className="wrap">
        <a className="brand" href="#top">
          <b>~/</b>lukas-brandt
        </a>
        <nav className="nav" aria-label="Main">
          <a href="#pipeline">how-i-work</a>
          <a href="#stack">stack</a>
          <a href="#work">work</a>
          <a href="#contact">contact</a>
        </nav>
      </div>
    </header>
  )
}
