import { useState } from 'react';
import { certifications } from '../data/content';

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#accolades', label: 'Accolades' },
  ...(certifications.length ? [{ href: '#certifications', label: 'Certifications' }] : []),
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <a href="#top" className="navbar__logo">EC</a>
      <button
        className="navbar__toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
      <ul className={`navbar__links${open ? ' navbar__links--open' : ''}`}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className="navbar__link" onClick={() => setOpen(false)}>{label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
