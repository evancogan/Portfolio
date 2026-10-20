import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let tween: gsap.core.Tween | undefined;

    const setup = () => {
      // iOS Safari won't paint seeked frames until the video has played once.
      video.play().then(() => video.pause()).catch(() => {});

      const proxy = { t: 0 };
      tween = gsap.to(proxy, {
        t: video.duration,
        ease: 'none',
        onUpdate: () => {
          video.currentTime = proxy.t;
        },
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
        },
      });
    };

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) setup();
    else video.addEventListener('loadedmetadata', setup, { once: true });

    return () => {
      video.removeEventListener('loadedmetadata', setup);
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  }, []);

  return (
    <div className="bg-video" aria-hidden="true">
      <video
        ref={videoRef}
        className="bg-video__media"
        src="/media/mind-blown.mp4"
        poster="/media/mind-blown-poster.jpg"
        muted
        playsInline
        preload="auto"
      />
      <div className="bg-video__overlay" />
    </div>
  );
}
