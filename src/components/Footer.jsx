import React from 'react';

export default function Footer() {
  const socials = [
    { name: 'LinkedIn', href: 'https://linkedin.com/in/reyhan-yoga-pratama' },
    { name: 'GitHub', href: 'https://github.com/Hanpukssss' },
  ];

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-copyright">
          © 2026 Reyhan Yoga Pratama. All rights reserved. Crafted with passion.
        </div>
        <ul className="footer-links">
          {socials.map((social, idx) => (
            <li key={social.name}>
              <a
                href={social.href}
                className="footer-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.name}
              </a>
              {idx < socials.length - 1 && (
                <span style={{ margin: '0 8px', color: 'var(--text-muted)' }}>•</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
