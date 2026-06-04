import '../styles/sections.css'

export default function Social() {
  return (
    <section className="section" id="social">
      <h2>Connect With Me</h2>

      <div className="cards">

        <div className="card">
          <a href="https://github.com/" target="_blank">
            GitHub
          </a>
        </div>

        <div className="card">
          <a href="https://linkedin.com/" target="_blank">
            LinkedIn
          </a>
        </div>

        <div className="card">
          <a href="https://instagram.com/" target="_blank">
            Instagram
          </a>
        </div>

      </div>
    </section>
  )
}