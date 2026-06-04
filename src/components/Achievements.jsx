import '../styles/achievements.css'
import { motion } from 'framer-motion'

export default function Achievements() {
  return (
    <section id="achievements" className="achievements-section">

      <h2>Achievements & Certifications 🏆</h2>

      {/* 🔥 MAIN ACHIEVEMENTS */}
      <div className="achievements-grid">

        <motion.div className="achievement-card"
          whileHover={{ scale: 1.03 }}
        >
          <span className="tag">2nd Year</span>
          <h3>NSUT Cricket Team 🏏</h3>
          <p>Represented NSUT and became Runner-up.</p>

          <button className="cert-btn">
            View Certificate →
          </button>
        </motion.div>

        <motion.div className="achievement-card"
          whileHover={{ scale: 1.03 }}
        >
          <span className="tag winner">🏆 Winner</span>
          <h3>NSUT Cricket Champion</h3>
          <p>Won the tournament in 3rd year.</p>

          <button className="cert-btn">
            View Certificate →
          </button>
        </motion.div>

      </div>

      {/* 🔥 OLYMPIAD CARDS (NO EXTRA HEADING) */}
      <div className="achievements-grid">

        <div className="achievement-card">
          <h3>Science Olympiad 🔬</h3>
          <p>Participated during Class 8 & 9.</p>
          <button className="cert-btn light">
            View Certificate →
          </button>
        </div>

        <div className="achievement-card">
          <h3>Math Olympiad ➗</h3>
          <p>Participated during Class 8 & 9.</p>
          <button className="cert-btn light">
            View Certificate →
          </button>
        </div>

      </div>

    </section>
  )
}