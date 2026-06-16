import { IconBrandGithub, IconBrandLinkedin, IconHeart } from '@tabler/icons-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">Danush Aditya VC</div>
        <p className="footer-text">
          Built with{' '}
          <IconHeart size={14} style={{ color: '#ec4899', display: 'inline', verticalAlign: 'middle' }} />
          {' '}using React + Tailwind · © {year}
        </p>
        <div className="footer-socials">
          <a
            href="https://github.com/DanushAditya"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="GitHub"
          >
            <IconBrandGithub size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
            aria-label="LinkedIn"
          >
            <IconBrandLinkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
