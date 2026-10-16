import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import { profile } from '../data/content';

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} id="contact" className="section section--contact">
      <h2 className="section__title">Contact</h2>
      <p className="contact__tagline">Have a project in mind? Let&apos;s build something great.</p>
      <div className="contact__actions">
        <a href={`mailto:${profile.email}`} className="contact__email btn">{profile.email}</a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost">GitHub</a>
      </div>
    </section>
  );
}
