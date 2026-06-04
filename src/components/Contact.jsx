import '../styles/sections.css'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="section contact">

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Contact Me ☎️
      </motion.h2>

      <p className="contact-sub">
        Discuss an opportunity or just want to say hi?  
        My inbox is open for all :)
      </p>

      {/* PHONE */}
      <h3 className="contact-info">
        📞 <a href="tel:9334418671">+91-9334418671</a>
      </h3>

      {/* EMAIL */}
      <h3 className="contact-info">
        ✉️ <a href="mailto:manishkr28092003@gmail.com">
          manishkr28092003@gmail.com
        </a>
      </h3>

      {/* SOCIAL LINKS */}
      <div className="social-icons">
        <a href="#" className="icon github">🐙</a>
        <a href="#" className="icon linkedin">💼</a>
        <a href="#" className="icon mail">✉️</a>
        <a href="#" className="icon insta">📸</a>
      </div>

    </section>
  )
}