export default function Navbar() {
  const links = [
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#about', label: 'About' },
    { href: '#accolades', label: 'Accolades' },
    { href: '#certifications', label: 'Certifications' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav className="navbar">
      <span className="navbar__logo">EC</span>
      <ul className="navbar__links">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a href={href} className="navbar__link">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
