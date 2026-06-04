import '../styles/sections.css'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <motion.section
      id="about"
      className="section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      <h2>About Me</h2>
<p className="section-sub">
  Passionate developer building scalable solutions
</p>

      <p style={{
        textAlign: "center",
        maxWidth: "700px",
        margin: "auto",
        color: "#9ca3af",
        lineHeight: "1.7"
      }}>
        I’m Manish Kumar, a Full Stack Developer and DSA enthusiast.
        I love building scalable web apps and solving complex problems.
      </p>
    </motion.section>
  )
}