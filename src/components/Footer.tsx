export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} Lukas Brandt — built by hand, no template harmed</span>
        <span>
          INFO --- Application shutdown hooks registered. <a href="#top">scroll to top ↑</a>
        </span>
      </div>
    </footer>
  )
}
