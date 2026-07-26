import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Accolades() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="accolades" className="section">
      <h2 className="section__title">Accolades</h2>
      <div ref={cardRef} className="accolade__card">
        <span className="accolade__gpa">4.0</span>
        <p className="accolade__label">Cumulative GPA</p>
        <p className="accolade__desc">
          Maintaining a perfect 4.0 GPA throughout my college career, demonstrating
          a commitment to academic excellence in Computer Science.
        </p>
      </div>
    </section>
  );
}
