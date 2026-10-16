import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Fades/slides an element in when it scrolls into view. Children matching
// `stagger` animate one after another. Uses gsap.context so animations are
// reverted on unmount (no double-runs under StrictMode).
export function useReveal(ref: RefObject<HTMLElement | null>, stagger?: string) {
  useLayoutEffect(() => {
    if (!ref.current) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        opacity: 0,
        y: 60,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      });
      if (stagger) {
        gsap.from(stagger, {
          opacity: 0,
          y: 30,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        });
      }
    }, ref);
    return () => ctx.revert();
  }, [ref, stagger]);
}
