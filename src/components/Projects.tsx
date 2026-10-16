import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { profile, projects } from '../data/content';

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef, '.project');

  return (
    <section ref={sectionRef} id="projects" className="section">
      <h2 className="section__title">Projects</h2>
      <ul className="projects__grid">
        {projects.map((p) => (
          <li key={p.name} className="project">
            <a href={p.repo} target="_blank" rel="noreferrer" className="project__link">
              <h3 className="project__name">{p.name}</h3>
              <p className="project__desc">{p.description}</p>
              <ul className="project__tech">
                {p.tech.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <span className="project__cta">View on GitHub →</span>
            </a>
          </li>
        ))}
      </ul>
      <a href={profile.github} target="_blank" rel="noreferrer" className="projects__more">
        See all repositories on GitHub →
      </a>
    </section>
  );
}
