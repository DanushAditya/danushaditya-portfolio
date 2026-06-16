import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const EXPERIENCES = [
  {
    role: 'Full Stack Development Intern',
    company: 'Recsaar',
    period: '2024 – Present',
    type: 'Full Stack',
    bullets: [
      'Designed and implemented RESTful APIs using Spring Boot, handling business logic for core platform features.',
      'Built responsive React components and integrated them with backend services via Axios.',
      'Collaborated on database design using MySQL, optimizing queries for performance.',
      'Participated in code reviews, improving code quality and maintaining team standards.',
    ],
  },
  {
    role: 'Java Stack Intern',
    company: 'Infosys Springboard',
    period: '2023 – 2024',
    type: 'Java',
    bullets: [
      'Completed intensive Java programming curriculum covering OOP, Data Structures, and Algorithms.',
      'Built console-based Java applications including ATM simulation and Library Management System.',
      'Studied enterprise Java — Spring Core, Spring MVC, Hibernate ORM — as part of the program.',
      'Earned DSA certification from Infosys upon successful completion of the track.',
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="skills-bg" ref={ref}>
      <div className="section-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <div className="section-tag"><span>💼</span> Experience</div>
          <h2 className="section-title">
            Professional <span className="gradient-text">Journey</span>
          </h2>
          <div className="section-sep" />
          <p className="section-subtitle">
            Internship roles where I shipped real features and grew as an engineer.
          </p>
        </motion.div>

        <div className="timeline">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.company}
              className="timeline-item"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              <div className="timeline-dot" />
              <div className="glass-card timeline-content">
                <div className="timeline-header">
                  <div>
                    <div className="timeline-role">{exp.role}</div>
                    <div className="timeline-company">@ {exp.company}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                    <span className="timeline-period">{exp.period}</span>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        padding: '3px 10px',
                        borderRadius: 100,
                        background: 'rgba(99,102,241,0.1)',
                        border: '1px solid rgba(99,102,241,0.2)',
                        color: 'var(--accent-blue)',
                      }}
                    >
                      {exp.type}
                    </span>
                  </div>
                </div>
                <ul className="timeline-bullets">
                  {exp.bullets.map((b) => (
                    <li key={b} className="timeline-bullet">{b}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
