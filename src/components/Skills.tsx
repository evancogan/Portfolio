import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  'JavaScript',
  'TypeScript',
  'React',
  'GSAP',
  'Python',
  'Java',
  'C#',
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current?.querySelector<HTMLElement>('.section__intro') ?? null,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );

    if (cardsRef.current) {
      gsap.fromTo(
        cardsRef.current.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="section">
      <h2 className="section__title">Skills &amp; Tech Stack</h2>
      <p className="section__intro">
        I am a classically trained computer scientist who believes in fully understanding
        a problem before writing a single line of code — outlining logic with pseudocode
        first to build cleaner, more maintainable solutions. My core expertise spans:
      </p>
      <ul ref={cardsRef} className="skills__list">
        {skills.map((skill) => (
          <li key={skill} className="skills__item">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
