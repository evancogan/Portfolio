import { useState } from 'react';

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#accolades', label: 'Accolades' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <span className="navbar__logo">EC</span>
      <button
        type="button"
        className="navbar__toggle"
        aria-expanded={open}
        aria-controls="navbar-links"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <ul id="navbar-links" className={`navbar__links${open ? ' navbar__links--open' : ''}`}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className="navbar__link" onClick={() => setOpen(false)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
