import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    skills: [
      { name: 'Java', icon: '☕' },
      { name: 'Python', icon: '🐍' },
      { name: 'C', icon: '⚡' },
      { name: 'JavaScript', icon: '🟨' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React', icon: '⚛️' },
      { name: 'HTML5', icon: '🌐' },
      { name: 'CSS3', icon: '🎨' },
      { name: 'Tailwind CSS', icon: '💨' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Spring Boot', icon: '🍃' },
      { name: 'REST APIs', icon: '🔌' },
      { name: 'Hibernate', icon: '🗄️' },
      { name: 'Maven', icon: '📦' },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', icon: '🐬' },
      { name: 'MongoDB', icon: '🍃' },
    ],
  },
  {
    title: 'Tools & DevOps',
    skills: [
      { name: 'Git', icon: '🔀' },
      { name: 'Docker', icon: '🐳' },
      { name: 'Postman', icon: '📮' },
      { name: 'GitHub', icon: '🐙' },
    ],
  },
];

const stagger = {
  visible: { transition: { staggerChildren: 0.05 } },
};

const chip = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: 'backOut' } },
};

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="skills" className="skills-bg" ref={ref}>
      <div className="section-wrapper">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: 64 }}
        >
          <div className="section-tag" style={{ margin: '0 auto 20px' }}>
            <span>⚡</span> Tech Stack
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '16px auto 0', textAlign: 'center' }}>
            A curated set of tools I reach for to engineer full-stack solutions
            from database to deployment.
          </p>
        </motion.div>

        <div className="skills-categories">
          {SKILL_CATEGORIES.map(({ title, skills }, ci) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.1, duration: 0.5 }}
            >
              <div className="skill-category-title">{title}</div>
              <motion.div
                className="skills-grid"
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                variants={stagger}
              >
                {skills.map(({ name, icon }) => (
                  <motion.div
                    key={name}
                    className="skill-chip"
                    variants={chip}
                    whileHover={{ scale: 1.06, y: -3 }}
                    whileTap={{ scale: 0.96 }}
                  >
                    <span className="skill-chip-icon">{icon}</span>
                    <span className="skill-chip-name">{name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
