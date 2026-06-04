import '../styles/sections.css'
import { motion } from 'framer-motion'
import nsutLogo from '../assets/nsut.png'
import schoolLogo from '../assets/school.png'

export default function Education() {
  return (
    <section id="education" className="section education">

      <h2>Education</h2>

      {/* 🔥 COLLEGE (FULL WIDTH - HERO CARD) */}
      <motion.div 
        className="edu-item highlight"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        <div className="edu-logo">
          <img src={nsutLogo} alt="NSUT Logo" />
        </div>

        <div className="edu-content">
          <h3>Netaji Subhas University of Technology (NSUT), Delhi</h3>
          <p className="edu-degree">
            Bachelor of Technology in Computer Science and Engineering
          </p>
          <p className="edu-date">August 2023 – April 2027</p>

          <p>
            Currently pursuing my degree while gaining practical exposure and
            hands-on experience in software development and problem solving.
          </p>
        </div>
      </motion.div>

      {/* 🔥 SCHOOL ROW */}
      <div className="edu-row">

        {/* 12th */}
        <motion.div 
          className="edu-item"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div className="edu-logo">
            <img src={schoolLogo} alt="School Logo" />
          </div>

          <div className="edu-content">
            <h3>St. Karen's High School, Patna</h3>
            <p className="edu-degree">Intermediate (PCM with IP)</p>
            <p className="edu-date">April 2020 – May 2022</p>

            <p>Strong foundation in Mathematics and Computer Science</p>
          </div>
        </motion.div>

        {/* 10th */}
        <motion.div 
          className="edu-item"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div className="edu-logo">
            <img src={schoolLogo} alt="School Logo" />
          </div>

          <div className="edu-content">
            <h3>St. Karen's High School, Patna</h3>
            <p className="edu-degree">Matriculation</p>
            <p className="edu-date">2020</p>

            <p>Built strong academic foundation and discipline</p>
          </div>
        </motion.div>

      </div>

    </section>
  )
}