import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  IconMapPin, IconSchool, IconCode, IconBrandGithub,
} from '@tabler/icons-react';

const STATS = [
  { number: '8.28', label: 'CGPA' },
  { number: '3+', label: 'Projects' },
  { number: '2', label: 'Internships' },
];

const INFO = [
  {
    icon: <IconSchool size={18} />,
    label: 'Education',
    value: 'B.Tech in CS & Business Systems',
    sub: 'CGPA: 8.28',
  },
  {
    icon: <IconMapPin size={18} />,
    label: 'Location',
    value: 'India',
    sub: 'Open to Remote & On-site',
  },
  {
    icon: <IconCode size={18} />,
    label: 'Specialization',
    value: 'Full Stack Development',
    sub: 'Java • Spring Boot • React',
  },
  {
    icon: <IconBrandGithub size={18} />,
    label: 'Open Source',
    value: 'Active GitHub Contributor',
    sub: 'github.com/DanushAditya',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" ref={ref}>
      <div className="section-wrapper">
        <motion.div
          className="about-grid"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Left — Avatar + Stats */}
          <div>
            <motion.div className="about-avatar-wrap" variants={fadeUp} custom={0}>
              <div className="about-avatar-ring" />
              <div className="about-avatar-placeholder glass-card">
                <span
                  style={{
                    background: 'var(--gradient-text)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '5rem',
                    fontWeight: 700,
                    position: 'relative',
                    zIndex: 1,
                    lineHeight: 1,
                  }}
                >
                  DA
                </span>
              </div>
            </motion.div>

            <div className="about-stats">
              {STATS.map(({ number, label }, i) => (
                <motion.div
                  key={label}
                  className="about-stat-card glass-card"
                  variants={fadeUp}
                  custom={i + 1}
                >
                  <div className="about-stat-number">{number}</div>
                  <div className="about-stat-label">{label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Info */}
          <div>
            <motion.div variants={fadeUp} custom={0}>
              <div className="section-tag">
                <span>✦</span> About Me
              </div>
              <h2 className="section-title">
                Crafting Digital <span className="gradient-text">Experiences</span>
              </h2>
              <div className="section-sep" />
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 32, fontSize: '1rem' }}>
                I&apos;m a passionate Full Stack Developer with a strong foundation
                in backend engineering using Java and Spring Boot, combined with
                a knack for building clean, high-performance React interfaces.
                I hold a B.Tech in Computer Science and Business Systems.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 40, fontSize: '1rem' }}>
                My experience spans two internships where I shipped real-world
                features — from RESTful APIs to interactive dashboards. I
                believe in writing code that is not only functional but
                maintainable, scalable, and a joy to work with.
              </p>
            </motion.div>

            <div className="about-info-items">
              {INFO.map(({ icon, label, value, sub }, i) => (
                <motion.div
                  key={label}
                  className="about-info-item"
                  variants={fadeUp}
                  custom={i + 2}
                >
                  <div className="about-info-icon">{icon}</div>
                  <div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: 2 }}>
                      {label}
                    </div>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>{value}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{sub}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
