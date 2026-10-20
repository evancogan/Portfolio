import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const accolades = [
  {
    value: '3.9',
    label: 'Cumulative GPA',
    desc: 'Sustained high academic performance in Computer Science coursework.',
  },
  {
    value: '337',
    label: 'GitHub Contributions',
    desc: 'Contributions in the last year across personal and coursework projects.',
  },
];

export default function Accolades() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;
    gsap.fromTo(
      cardsRef.current.children,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="accolades" className="section">
      <h2 className="section__title">Accolades</h2>
      <div ref={cardsRef} className="accolade__cards">
        {accolades.map(({ value, label, desc }) => (
          <div key={label} className="accolade__card">
            <span className="accolade__gpa">{value}</span>
            <p className="accolade__label">{label}</p>
            <p className="accolade__desc">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
