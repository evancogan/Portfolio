import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { skills } from '../data/content';

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef, '.skills__item');

  return (
    <section ref={sectionRef} id="skills" className="section">
      <h2 className="section__title">Skills &amp; Tech Stack</h2>
      <p className="section__intro">
        I am a classically trained computer scientist who believes in fully understanding
        a problem before writing a single line of code — outlining logic with pseudocode
        first to build cleaner, more maintainable solutions. My core expertise spans:
      </p>
      <ul className="skills__list">
        {skills.map((skill) => (
          <li key={skill} className="skills__item">{skill}</li>
        ))}
      </ul>
    </section>
  );
}
