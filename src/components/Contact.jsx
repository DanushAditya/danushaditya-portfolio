import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  IconMail, IconPhone, IconBrandLinkedin, IconSend, IconCheck,
} from '@tabler/icons-react';

const CONTACT_ITEMS = [
  {
    icon: <IconMail size={22} />,
    label: 'Email',
    value: 'danushadityavc@gmail.com',
    href: 'mailto:danushadityavc@gmail.com',
  },
  {
    icon: <IconPhone size={22} />,
    label: 'Phone',
    value: '+91 9XXXXXXXXX',
    href: 'tel:+919000000000',
  },
  {
    icon: <IconBrandLinkedin size={22} />,
    label: 'LinkedIn',
    value: 'linkedin.com/in/danush-aditya',
    href: 'https://linkedin.com',
  },
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required.';
    if (!form.subject.trim()) e.subject = 'Subject is required.';
    if (form.message.trim().length < 10) e.message = 'Message too short (min 10 chars).';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: undefined, submit: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/danushadityavc@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          _subject: `Portfolio Message: ${form.subject}`,
          message: form.message
        })
      });

      if (response.ok) {
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        const data = await response.json();
        setErrors({ submit: data.message || 'Something went wrong. Please try again.' });
      }
    } catch {
      setErrors({ submit: 'Network error. Please check your connection and try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={ref}>
      <div className="section-wrapper">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 64 }}
        >
          <div className="section-tag"><span>📬</span> Get In Touch</div>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <div className="section-sep" />
          <p className="section-subtitle">
            Have a project in mind or just want to chat? Drop me a message —
            I typically respond within 24 hours.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                fontWeight: 700,
                marginBottom: 8,
                color: 'var(--text-primary)',
              }}
            >
              Open to opportunities
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
              Currently seeking full-time roles and freelance collaborations.
              Always excited about challenging projects and great teams.
            </p>

            <div className="contact-info-items">
              {CONTACT_ITEMS.map(({ icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  className="glass-card contact-info-item"
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.2 }}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
                  <div className="contact-icon">{icon}</div>
                  <div>
                    <div className="contact-label">{label}</div>
                    <div className="contact-value">{value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="glass-card"
            style={{ padding: 36 }}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            {submitted ? (
              <motion.div
                className="form-success"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <IconCheck size={22} />
                Message sent! I&apos;ll get back to you soon.
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      className="form-input"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name && (
                      <span style={{ color: '#ef4444', fontSize: '0.78rem' }}>{errors.name}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="form-input"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <span style={{ color: '#ef4444', fontSize: '0.78rem' }}>{errors.email}</span>
                    )}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    className="form-input"
                    placeholder="Let's work together!"
                    value={form.subject}
                    onChange={handleChange}
                  />
                  {errors.subject && (
                    <span style={{ color: '#ef4444', fontSize: '0.78rem' }}>{errors.subject}</span>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-input form-textarea"
                    placeholder="Tell me about your project..."
                    value={form.message}
                    onChange={handleChange}
                  />
                  {errors.message && (
                    <span style={{ color: '#ef4444', fontSize: '0.78rem' }}>{errors.message}</span>
                  )}
                </div>
                {errors.submit && (
                  <div style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: 16, textAlign: 'center' }}>
                    {errors.submit}
                  </div>
                )}
                <motion.button
                  type="submit"
                  className="btn-primary form-submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={loading}
                >
                  {loading ? (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
                      <span
                        style={{
                          width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)',
                          borderTopColor: 'white', borderRadius: '50%',
                          animation: 'spin 0.7s linear infinite', display: 'inline-block',
                        }}
                      />
                      Sending...
                    </span>
                  ) : (
                    <>
                      <IconSend size={16} /> Send Message
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
