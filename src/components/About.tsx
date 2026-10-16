import { useRef } from 'react';
import { useReveal } from '../hooks/useReveal';
import photo from '../assets/evan-outdoors.webp';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section ref={sectionRef} id="about" className="section">
      <h2 className="section__title">About Me</h2>
      <div className="about">
        <img className="about__photo" src={photo} alt="Evan grinning while gripping an outdoor sculpture" />
        <div className="about__text">
          <p>
            I&apos;m a computer science student and developer based in Syracuse, New York. I love the
            moment a messy idea turns into something people can actually click on — which is why I
            gravitate toward front-end work, where logic and design meet.
          </p>
          <p>
            My curiosity doesn&apos;t stay in the browser, though. I&apos;ve built GPU-accelerated
            cryptography experiments in CUDA, an in-game mod menu for Red Dead Redemption 2 in C#, a
            self-extending local AI loop in Python, and a weather app with a proudly ’90s attitude.
          </p>
          <p>
            Whatever the stack, my process is the same: understand the problem fully, sketch it out in
            pseudocode, then build it clean. And if you see me walking around with &ldquo;DO NOT DEVELOP
            MY APP&rdquo; tattooed on my forehead — you probably shouldn&apos;t encourage me.
          </p>
        </div>
      </div>
    </section>
  );
}
