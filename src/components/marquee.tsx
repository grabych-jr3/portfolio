import type { CSSProperties } from 'react';

import { cn } from '@/lib/utils';

// Enough entries per group to stay wider than a 2560px screen.
const MIN_ENTRIES = 24;

interface MarqueeProps {
  items: string[];
}

export const Marquee = ({ items }: MarqueeProps) => {
  if (items.length === 0) return null;
  const repeats = Math.ceil(MIN_ENTRIES / items.length);
  const entries = Array.from({ length: repeats }, () => items).flat();
  const style = { '--marquee-duration': `${entries.length * 3}s` } as CSSProperties;

  return (
    <div className="group flex min-h-[90px] items-center overflow-hidden border-y border-stroke [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] motion-reduce:[mask-image:none]">
      <div
        style={style}
        className="flex w-max animate-[marquee_var(--marquee-duration)_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none"
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 || undefined}
            className={cn(
              'flex shrink-0 items-center motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:py-4',
              copy === 1 && 'motion-reduce:hidden',
            )}
          >
            {entries.map((item, index) => (
              <li
                key={index}
                aria-hidden={index >= items.length || undefined}
                className={cn(
                  'font-display flex items-center text-3xl whitespace-nowrap text-text/80 italic',
                  index >= items.length && 'motion-reduce:hidden',
                )}
              >
                <span className="px-6">{item}</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-stroke" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};
