import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="about" className="section">
      <h2 className="section__title">About Me</h2>
      <p className="section__intro">
        I&apos;m a software engineer based in Jamesville, New York, working for myself
        on full-stack applications, games and performance-minded tools. I like taking a
        problem from first principles to a working, tested result.
      </p>
      <h3 className="about__subtitle">Education</h3>
      <ul className="education__list">
        <li className="education__item">
          <span className="education__school">Southern New Hampshire University</span>
          <span className="education__detail">Computer Science</span>
        </li>
        <li className="education__item">
          <span className="education__school">Syracuse University</span>
          <span className="education__detail">Starting Spring 2027</span>
        </li>
      </ul>
    </section>
  );
}
