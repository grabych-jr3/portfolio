'use client';

import { useEffect, useRef, type ReactNode } from 'react';

interface BlurFadeProps {
  children: ReactNode;
  /** Seconds. */
  delay?: number;
  className?: string;
}

export const BlurFade = ({ children, delay = 0, className }: BlurFadeProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Content already on screen is left alone, hiding it after hydration would make it flash.
    if (node.getBoundingClientRect().top < window.innerHeight) return;

    node.style.opacity = '0';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      node.style.opacity = '';
      node.animate(
        [
          { opacity: 0, filter: 'blur(6px)', translate: '0 10px' },
          { opacity: 1, filter: 'blur(0)', translate: '0 0' },
        ],
        { duration: 400, delay: delay * 1000, easing: 'ease-out', fill: 'backwards' },
      );
    });
    observer.observe(node);

    return () => {
      observer.disconnect();
      node.style.opacity = '';
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};
