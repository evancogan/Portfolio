import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 50 },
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
    <section ref={sectionRef} id="contact" className="section section--contact">
      <div ref={contentRef}>
        <h2 className="section__title">Contact</h2>
        <p className="contact__tagline">Have a project in mind? Let&apos;s build something great.</p>
        <a href="mailto:evan.james.programming@gmail.com" className="contact__email btn">
          evan.james.programming@gmail.com
        </a>
        <p className="contact__links">
          <a href="https://github.com/evancogan" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/evan-cogan-579682445"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </p>
        <figure className="resume">
          <a
            href="/Evan-Cogan-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="resume__preview"
            aria-label="Open résumé PDF in a new tab"
          >
            <img
              src="/Evan-Cogan-Resume-preview.jpg"
              alt="Preview of Evan Cogan's one-page résumé"
              width={800}
              height={1036}
              loading="lazy"
            />
          </a>
          <figcaption>
            <a href="/Evan-Cogan-Resume.pdf" download className="btn btn--outline">
              Download Résumé
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
