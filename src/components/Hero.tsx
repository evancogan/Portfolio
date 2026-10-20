import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const valueRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(headingRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1 })
      .fromTo(roleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
      .fromTo(valueRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
      .fromTo(ctaRef.current, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6 }, '-=0.3');
  }, []);

  return (
    <section ref={sectionRef} className="hero section">
      <div className="hero__content">
        <h1 ref={headingRef} className="hero__name">Evan Cogan</h1>
        <p ref={roleRef} className="hero__role">Software Engineer</p>
        <p ref={valueRef} className="hero__value">
          I build software from the interface down to the GPU, with a focus on clean, well-tested code.
        </p>
        <div ref={ctaRef} className="hero__actions">
          <a href="#contact" className="btn">
            Get in Touch
          </a>
          <a href="/Evan-Cogan-Resume.pdf" download className="btn btn--outline">
            Download Résumé
          </a>
        </div>
      </div>
    </section>
  );
}
