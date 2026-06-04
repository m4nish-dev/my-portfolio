import '../styles/skills.css'
import { motion } from 'framer-motion'
import { FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa'
import { SiMongodb, SiMysql, SiTailwindcss, SiNextdotjs } from 'react-icons/si'
import { DiJavascript1, DiPython, DiCss3, DiHtml5 } from 'react-icons/di'
import { TbBrandCpp } from 'react-icons/tb'

export default function Skills() {

  const skillGroups = [
    {
      title: "Languages",
      skills: [
        { name: "C++", icon: <TbBrandCpp /> },
        { name: "JavaScript", icon: <DiJavascript1 /> },
        { name: "Python", icon: <DiPython /> }
      ]
    },
    {
      title: "Frontend",
      skills: [
        { name: "HTML", icon: <DiHtml5 /> },
        { name: "CSS", icon: <DiCss3 /> },
        { name: "Tailwind", icon: <SiTailwindcss /> },
        { name: "React", icon: <FaReact /> },
        { name: "Next.js", icon: <SiNextdotjs /> }
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "Express.js" },
        { name: "REST APIs" },
        { name: "JWT Auth" }
      ]
    },
    {
      title: "Database",
      skills: [
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "MySQL", icon: <SiMysql /> }
      ]
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", icon: <FaGitAlt /> },
        { name: "GitHub" },
        { name: "VS Code" },
        { name: "Postman" }
      ]
    },
    {
      title: "Core Strength",
      skills: [
        { name: "DSA (200+ LeetCode)" },
        { name: "System Design (Basics)" },
        { name: "Docker" },
        { name: "Deployment" },
        { name: "AI/ML Basics" }
      ]
    }
  ]

  return (
    <section id="skills" className="skills-section">

      <h2>Skills</h2>
      <p className="skills-sub">Technologies I work with</p>

      <div className="skills-grid">
        {skillGroups.map((group, i) => (
          <motion.div
            key={i}
            className="skills-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <h3>{group.title}</h3>

            <div className="skill-items">
              {group.skills.map((skill, index) => (
                <div key={index} className="skill-badge">
                  {skill.icon && <span className="icon">{skill.icon}</span>}
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>

          </motion.div>
        ))}
      </div>

    </section>
  )
}