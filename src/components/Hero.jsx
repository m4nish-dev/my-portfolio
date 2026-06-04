import profile from '../assets/profile.png'
import '../styles/hero.css'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { SiMedium, SiKaggle } from 'react-icons/si'

export default function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-container">

        {/* LEFT SIDE (IMAGE) */}
        <div className="hero-left">
          <motion.div
            className="hero-image"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <img src={profile} alt="Manish" className="profile-img" />
          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <h1>
            Hi, I'm <span className="typing">Manish</span>
          </h1>

          <p>
            Computer Science Engineering student at <span>NSUT, Delhi </span>  
            with a strong foundation in <span>DSA</span>.  
            <br />
            Passionate about <span>Full Stack Development</span>.
          </p>

          {/* 🔥 SOCIAL ICONS */}
          <div className="social-icons">
            <a href="https://github.com/yourusername" target="_blank"><FaGithub /></a>
            <a href="https://linkedin.com/in/yourusername" target="_blank"><FaLinkedin /></a>
            <a href="mailto:manishkr28092003@gmail.com"><FaEnvelope /></a>
            <a href="#"><SiMedium /></a>
            <a href="#"><SiKaggle /></a>
          </div>

          {/* 🔥 BUTTONS */}
          <div className="hero-buttons">
            <a href="#contact">
              <button className="hero-btn primary">CONTACT ME</button>
            </a>

            <a href="/resume.pdf" target="_blank">
              <button className="hero-btn secondary">RESUME</button>
            </a>
          </div>

        </motion.div>

      </div>

    </section>
  )
}