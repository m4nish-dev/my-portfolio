import '../styles/navbar.css'

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* LEFT: NAME (SIGNATURE STYLE) */}
      <div className="logo">
        &lt; Manish Kumar /&gt;
      </div>

      {/* RIGHT: LINKS */}
      <ul className="nav-links">
        <li><a href="#skills">Skills</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#achievements">Achievements</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact Me</a></li>
      </ul>

    </nav>
  )
}