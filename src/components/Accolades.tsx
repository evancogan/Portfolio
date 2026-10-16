import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';

export default function Accolades() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef, '.accolade__card');

  return (
    <section ref={sectionRef} id="accolades" className="section">
      <h2 className="section__title">Accolades</h2>
      <div className="accolade__card">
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
