import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { IconArrowDown, IconDownload, IconFolderFilled } from '@tabler/icons-react';
import Antigravity from './Antigravity';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-grid" />
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <Antigravity
            count={200}
            magnetRadius={6}
            ringRadius={7}
            waveSpeed={0.8}
            waveAmplitude={1}
            particleSize={1.5}
            lerpSpeed={0.15}
            color="#a855f7"
            autoAnimate
            particleVariance={1}
            rotationSpeed={0.5}
            depthFactor={1}
            pulseSpeed={3}
            particleShape="capsule"
            fieldStrength={10}
          />
        </div>
        <div className="hero-orb orb-1" />
        <div className="hero-orb orb-2" />
        <div className="hero-orb orb-3" />
      </div>

      <div className="hero-content">
        {/* Badge */}
        <motion.div
          className="hero-badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="hero-badge-dot" />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          className="hero-name"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          Hi, I&apos;m{' '}
          <span className="gradient-text">Danush Aditya</span>
        </motion.h1>

        {/* Typing */}
        <motion.div
          className="hero-typing-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          I build things as a{' '}
          <TypeAnimation
            sequence={[
              'Java Developer', 2000,
              'React Developer', 2000,
              'Spring Boot Engineer', 2000,
              'Problem Solver', 2000,
              'Full Stack Developer', 2500,
            ]}
            wrapper="span"
            speed={55}
            repeat={Infinity}
          />
        </motion.div>

        {/* Description */}
        <motion.p
          className="hero-description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          B.Tech CS grad passionate about crafting robust backend architectures
          and elegant, user-first front-end experiences. I turn complex ideas
          into clean, scalable products.
        </motion.p>

        {/* CTA */}
        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <a href="#projects" className="btn-primary">
            <IconFolderFilled size={18} />
            View Projects
          </a>
          <a href="/resume.pdf" download className="btn-outline">
            <IconDownload size={18} />
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="hero-scroll-hint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <div className="scroll-mouse">
          <div className="scroll-dot" />
        </div>
        <span>scroll down</span>
        <IconArrowDown size={14} />
      </motion.div>
    </section>
  );
}
