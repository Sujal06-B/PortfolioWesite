import { motion } from 'framer-motion'
import { skills } from '../data/content'
import Reveal from '../components/Reveal'
import TechIcon from '../components/TechIcon'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import './Skills.css'

export default function Skills({ onSelectTech }) {
  const reduce = usePrefersReducedMotion()

  return (
    <section className="section skills" id="skills">
      <div className="wrap">
        <Reveal className="section-header">
          <div>
            <div className="eyebrow">{skills.tag}</div>
            <h2 className="section-title">
              Core <span className="serif-accent">DevOps</span> &amp; engineering skills
            </h2>
          </div>
          <p className="section-subtitle">{skills.subtitle}</p>
        </Reveal>

        <div className="skills-bento">
          {skills.stack.map((group, idx) => (
            <Reveal key={group.id} delay={0.05 * idx}>
              <motion.article
                className="bezel-shell skill-shell"
                whileHover={reduce ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              >
                <div className="bezel-core skill-core">
                  <div className="skill-top">
                    <span className="skill-category">{group.category}</span>
                    <span className="skill-index">0{idx + 1}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p className="skill-desc">{group.description}</p>
                  <div className="skill-chips">
                    {group.chips.map((chip) => (
                      <motion.button
                        type="button"
                        className="skill-chip"
                        key={chip}
                        onClick={() => onSelectTech?.(chip)}
                        title={`Filter projects using ${chip}`}
                        whileHover={reduce ? undefined : { y: -2, scale: 1.03 }}
                        whileTap={reduce ? undefined : { scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                      >
                        <TechIcon name={chip} size={20} />
                        <span>{chip}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
