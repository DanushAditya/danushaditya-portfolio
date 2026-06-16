import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { IconBrandGithub, IconCode, IconBrandHackerrank } from '@tabler/icons-react';

const PROFILES = [
  {
    logo: <IconBrandGithub size={32} color="#f1f5f9" />,
    logoBg: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    logoBorder: 'rgba(255,255,255,0.1)',
    name: 'GitHub',
    handle: '@danush-aditya',
    href: 'https://github.com/DanushAditya',
    desc: 'Source code, open-source contributions, and personal projects.',
    stats: [
      { label: 'Repositories', value: '10+' },
      { label: 'Contributions', value: '150+' },
    ],
  },
  {
    logo: <IconCode size={32} color="#ffa116" />,
    logoBg: 'linear-gradient(135deg, #1a1a2e, #0f1b2b)',
    logoBorder: 'rgba(255,161,22,0.2)',
    name: 'LeetCode',
    handle: '@danush_aditya',
    href: 'https://leetcode.com/u/danush_aditya/',
    desc: 'Algorithmic problem solving, DSA practice, and contest ratings.',
    stats: [
      { label: 'Problems Solved', value: '100+' },
      { label: 'Contest Rating', value: 'Active' },
    ],
  },
  {
    logo: <IconBrandHackerrank size={32} color="#2ec866" />,
    logoBg: 'linear-gradient(135deg, #0e1e12, #142a1a)',
    logoBorder: 'rgba(46,200,102,0.2)',
    name: 'HackerRank',
    handle: '@danushadityavc',
    href: 'https://www.hackerrank.com/profile/danushadityavc',
    desc: 'Competitive programming challenges and foundational algorithm skills.',
    stats: [
      { label: 'Badges', value: 'Earned' },
      { label: 'Rank', value: 'Active' },
    ],
  },
];

export default function CodingProfiles() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="profiles" className="skills-bg" ref={ref}>
      <div className="section-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <div className="section-tag"><span>📊</span> Online Presence</div>
          <h2 className="section-title">
            Coding <span className="gradient-text">Profiles</span>
          </h2>
          <div className="section-sep" />
          <p className="section-subtitle">
            Where I write code, solve problems, and contribute to the community.
          </p>
        </motion.div>

        <div className="profiles-grid">
          {PROFILES.map(({ logo, logoBg, logoBorder, name, handle, href, desc, stats }, i) => (
            <motion.a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card profile-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              whileHover={{ y: -6 }}
            >
              <div
                className="profile-logo"
                style={{
                  background: logoBg,
                  border: `1px solid ${logoBorder}`,
                }}
              >
                {logo}
              </div>
              <div className="profile-name">{name}</div>
              <div className="profile-handle">{handle}</div>
              <p className="profile-desc" style={{ marginBottom: 24 }}>{desc}</p>
              <div style={{ display: 'flex', gap: 24, justifyContent: 'center' }}>
                {stats.map(({ label, value }) => (
                  <div key={label} style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.4rem',
                        fontWeight: 700,
                        background: 'var(--gradient-text)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {value}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
                  </div>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
