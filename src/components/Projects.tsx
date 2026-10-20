import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: 'rsa-factoring-lab',
    blurb:
      'GPU-accelerated number theory. Six iterations of a smooth-number sieve took the GPU from slower than the CPU to roughly 2.5x faster through profiler-guided tuning with Nsight Compute. Also factored RSA-100 with CADO-NFS in under five minutes.',
    tech: ['CUDA', 'C++', 'CADO-NFS'],
  },
  {
    name: 'WeatherApp',
    blurb:
      'A retro weather-channel app. A Flask backend proxies live forecast data to a frontend that shows current conditions and a three-day outlook in a classic TV-broadcast style, packaged as a Windows executable.',
    tech: ['Python', 'Flask', 'JavaScript'],
  },
  {
    name: 'find_the_cup',
    blurb:
      'A shell game built test-first. Written with a strict test-driven workflow, with a write-up of what the approach taught me about testing behavior over appearance.',
    tech: ['Python', 'pygame', 'pytest'],
  },
  {
    name: 'GameOfLife',
    blurb:
      "An interactive Conway's Game of Life with drawing and erasing, adjustable speed, random seeding and a unit-tested simulation core.",
    tech: ['Python', 'pygame-ce', 'NumPy'],
  },
  {
    name: 'RDR2-Mod-Menu',
    blurb:
      'A single-player mod menu for Red Dead Redemption 2 with an in-game UI, toggleable mods, adjustable settings and INI-based persistence, built on ScriptHookRDR2 .NET.',
    tech: ['C#', '.NET'],
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    gsap.fromTo(
      sectionRef.current?.querySelector<HTMLElement>('.section__title') ?? null,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      }
    );
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
        }
      );
    }
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="section">
      <h2 className="section__title">Projects</h2>
      <ul ref={gridRef} className="projects__grid">
        {projects.map(({ name, blurb, tech }) => (
          <li key={name} className="project__card">
            <h3 className="project__name">{name}</h3>
            <p className="project__blurb">{blurb}</p>
            <ul className="project__tech">
              {tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a
              href={`https://github.com/evancogan/${name}`}
              className="project__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on GitHub →
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
