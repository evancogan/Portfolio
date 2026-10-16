import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { profile } from '../data/content';
import portrait from '../assets/evan-portrait.webp';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero__photo', { opacity: 0, scale: 0.8, duration: 1 })
        .from('.hero__name', { opacity: 0, y: 60, duration: 1 }, '-=0.7')
        .from('.hero__role', { opacity: 0, y: 40, duration: 0.8 }, '-=0.5')
        .from('.hero__value', { opacity: 0, y: 40, duration: 0.8 }, '-=0.5')
        .from('.hero__actions', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4');
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="hero">
      <div className="hero__content">
        <div className="hero__text">
          <h1 className="hero__name">{profile.name}</h1>
          <p className="hero__role">
            {profile.role} · {profile.location}
          </p>
          <p className="hero__value">
            I craft fast, beautiful web experiences that turn complex ideas into intuitive interfaces —
            and I&apos;m just as happy down in the weeds with GPUs, game mods and local AI.
          </p>
          <div className="hero__actions">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn--ghost">Get in Touch</a>
          </div>
        </div>
        <img className="hero__photo" src={portrait} alt="Portrait of Evan Cogan smiling" width={320} height={320} />
      </div>
    </section>
  );
}
