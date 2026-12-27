'use client';

import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

/**
 * Decorative loop over the card cover. It loads and plays only while the card is on screen,
 * and never for visitors who prefer reduced motion or save data: they keep the cover image.
 */
export const ProjectVideo = ({ src }: { src: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => {
      if (visible && !reduced.matches) {
        // Autoplay can be refused, for example in low power mode. The cover stays then.
        video.play().catch(() => {});
      } else {
        video.pause();
        if (reduced.matches) setPlaying(false);
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    reduced.addEventListener('change', update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', update);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      tabIndex={-1}
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      className={cn(
        'pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-500',
        playing ? 'opacity-100' : 'opacity-0',
      )}
    />
  );
};
