import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { certifications } from '../data/content';

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef, '.cert');

  return (
    <section ref={sectionRef} id="certifications" className="section">
      <h2 className="section__title">Certifications</h2>
      <ul className="certs">
        {certifications.map((c) => (
          <li key={c.name} className="cert">
            <h3 className="cert__name">
              {c.url ? <a href={c.url} target="_blank" rel="noreferrer">{c.name}</a> : c.name}
            </h3>
            <p className="cert__meta">{c.issuer} · {c.date}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
