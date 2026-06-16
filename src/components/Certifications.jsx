import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { IconExternalLink } from '@tabler/icons-react';

const CERTS = [
  {
    icon: '☁️',
    iconClass: 'cert-icon-blue',
    title: 'Oracle Cloud Infrastructure Foundations',
    issuer: 'Oracle — OCI Foundations Associate',
    pdf: '/certs/oracle-oci.pdf',
  },
  {
    icon: '🐙',
    iconClass: 'cert-icon-purple',
    title: 'GitHub Foundations',
    issuer: 'GitHub — Foundations Certification',
    pdf: '/certs/github-foundations.pdf',
  },
  {
    icon: '📊',
    iconClass: 'cert-icon-cyan',
    title: 'Data Structures & Algorithms',
    issuer: 'Infosys Springboard',
    pdf: '/certs/infosys-dsa.pdf',
  },
  {
    icon: '🍃',
    iconClass: 'cert-icon-green',
    title: 'MongoDB Admin Path',
    issuer: 'MongoDB University',
    pdf: '/certs/mongodb-admin.pdf',
  },
  {
    icon: '🤖',
    iconClass: 'cert-icon-orange',
    title: 'Fundamentals of AI',
    issuer: 'NPTEL — Swayam',
    pdf: '/certs/nptel-ai.pdf',
  },
  {
    icon: '⚖️',
    iconClass: 'cert-icon-purple',
    title: 'Business Ethics',
    issuer: 'NPTEL — Swayam',
    pdf: '/certs/nptel-be.pdf',
  },
];

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" ref={ref}>
      <div className="section-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <div className="section-tag"><span>🏆</span> Achievements</div>
          <h2 className="section-title">
            Certifications & <span className="gradient-text">Credentials</span>
          </h2>
          <div className="section-sep" />
          <p className="section-subtitle">
            Continuously upskilling through industry-recognized programs and platforms.
          </p>
        </motion.div>

        <div className="certs-grid">
          {CERTS.map(({ icon, iconClass, title, issuer, pdf }, i) => (
            <motion.a
              key={title}
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card cert-card cert-card-link"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
            >
              {/* Top row: icon + text */}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flex: 1 }}>
                <div className={`cert-icon ${iconClass}`}>{icon}</div>
                <div>
                  <div className="cert-title">{title}</div>
                  <div className="cert-issuer">{issuer}</div>
                </div>
              </div>
              {/* Footer: View Certificate */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 16,
                  paddingTop: 14,
                  borderTop: '1px solid var(--border-glass)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--accent-blue)',
                  letterSpacing: '0.02em',
                }}
              >
                <IconExternalLink size={13} />
                View Certificate
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
