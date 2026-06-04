import '../styles/projects.css'
import { motion } from 'framer-motion'

export default function Projects() {
  return (
    <section id="projects" className="projects-section">

      <h2>Projects</h2>

      <div className="projects-grid">

        {/* PROJECT 1 */}
        <motion.div className="project-card" whileHover={{ scale: 1.03 }}>
          
          <div className="project-image">
            <img src="/project1.png" alt="Portfolio" />
          </div>

          <div className="project-content">
            <h3>Portfolio Website</h3>
            <p>Modern personal portfolio built with React</p>

            <div className="tech-stack">
              <span>React</span>
              <span>CSS</span>
              <span>Framer Motion</span>
            </div>

            <a href="#" className="project-btn">View Project →</a>
          </div>
        </motion.div>

        {/* PROJECT 2 */}
        <motion.div className="project-card" whileHover={{ scale: 1.03 }}>
          
          <div className="project-image">
            <img src="/project2.png" alt="Ecommerce" />
          </div>

          <div className="project-content">
            <h3>E-commerce UI</h3>
            <p>Responsive shopping UI with clean design</p>

            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>

            <a href="#" className="project-btn">View Project →</a>
          </div>
        </motion.div>

        {/* PROJECT 3 */}
        <motion.div className="project-card" whileHover={{ scale: 1.03 }}>
          
          <div className="project-image">
            <img src="/project3.png" alt="Dashboard" />
          </div>

          <div className="project-content">
            <h3>Dashboard UI</h3>
            <p>Analytics dashboard with charts & stats</p>

            <div className="tech-stack">
              <span>React</span>
              <span>Charts</span>
              <span>API</span>
            </div>

            <a href="#" className="project-btn">View Project →</a>
          </div>
        </motion.div>

      </div>

    </section>
  )
}