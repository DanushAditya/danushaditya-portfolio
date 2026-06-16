import { useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { IconBrandGithub, IconExternalLink } from '@tabler/icons-react';

const PROJECTS = [
  {
    number: '01',
    icon: '🏦',
    title: 'Bank Application Simulation',
    description:
      'A full-featured banking platform with account management, fund transfers, transaction history, and secure authentication. Implements real-world banking workflows with a Spring Boot backend and a React SPA frontend.',
    tech: [
      { label: 'Spring Boot', variant: '' },
      { label: 'React', variant: 'cyan' },
      { label: 'MySQL', variant: 'purple' },
      { label: 'REST API', variant: '' },
      { label: 'JWT Auth', variant: 'purple' },
    ],
    github: '#',
    demo: '#',
  },
  {
    number: '02',
    icon: '♻️',
    title: 'Smart Waste Management System',
    description:
      'An intelligent waste tracking and route-optimization application leveraging Google Maps API to provide live bin-level monitoring, dynamic driver routing, and real-time analytics for smart cities.',
    tech: [
      { label: 'React', variant: 'cyan' },
      { label: 'Google Maps API', variant: '' },
      { label: 'Node.js', variant: 'purple' },
      { label: 'Real-time', variant: '' },
    ],
    github: '#',
    demo: '#',
  },
  {
    number: '03',
    icon: '⚡',
    title: 'Electricity Consumption Tracker',
    description:
      'A smart dashboard that lets households log, visualize, and predict monthly electricity usage. Features interactive charts, bill estimation, and anomaly detection to help users cut energy costs.',
    tech: [
      { label: 'React', variant: 'cyan' },
      { label: 'Recharts', variant: 'purple' },
      { label: 'LocalStorage', variant: '' },
      { label: 'Data Viz', variant: '' },
    ],
    github: '#',
    demo: '#',
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mouse-x', `${x}%`);
    card.style.setProperty('--mouse-y', `${y}%`);
    // 3D tilt
    const tiltX = (y - 50) / 20;
    const tiltY = (x - 50) / -20;
    card.querySelector('.project-card-inner').style.transform =
      `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.querySelector('.project-card-inner').style.transform =
      'perspective(800px) rotateX(0) rotateY(0)';
  }, []);

  return (
    <motion.div
      ref={(el) => { ref(el); cardRef.current = el; }}
      className="glass-card project-card"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-card-glow" />
      <div
        className="project-card-inner"
        style={{ transition: 'transform 0.15s ease' }}
      >
        <span className="project-number">{project.number}</span>
        <div className="project-icon-wrap">{project.icon}</div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tech-badges">
          {project.tech.map(({ label, variant }) => (
            <span key={label} className={`tech-badge ${variant}`}>{label}</span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.demo} className="project-link primary" target="_blank" rel="noopener noreferrer">
            <IconExternalLink size={14} />
            Live Demo
          </a>
          <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
            <IconBrandGithub size={14} />
            GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" ref={ref}>
      <div className="section-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <div className="section-tag"><span>🚀</span> My Work</div>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="section-sep" />
          <p className="section-subtitle">
            Real-world applications built with production-quality code, modern
            architectures, and attention to UX detail.
          </p>
        </motion.div>

        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
