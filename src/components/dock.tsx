'use client';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react';
import { createContext, useContext, useRef, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

const SPRING = { mass: 0.1, stiffness: 150, damping: 12 };
const DISTANCE = 100;
const SIZE = 40;
const MAX_SIZE = 54;
const ICON_SCALE = 1.4;
const LABELLED_ICON_SCALE = 1.3;

const DockContext = createContext<MotionValue<number> | null>(null);

export const Dock = ({ children, className }: { children: ReactNode; className?: string }) => {
  const mouseX = useMotionValue(Infinity);
  const reduceMotion = useReducedMotion();

  return (
    <DockContext.Provider value={mouseX}>
      <div
        onPointerMove={(e) => {
          if (!reduceMotion && e.pointerType === 'mouse') mouseX.set(e.clientX);
        }}
        onPointerLeave={() => mouseX.set(Infinity)}
        // Fixed height and top alignment: magnified items grow downwards, the pill stays put.
        className={cn('flex h-14 items-start gap-1 rounded-full border bg-card/90 p-[7px] backdrop-blur-xl', className)}
      >
        {children}
      </div>
    </DockContext.Provider>
  );
};

export const DockSeparator = ({ className }: { className?: string }) => (
  <span aria-hidden="true" className={cn('mx-0.5 mt-2 h-6 w-px shrink-0 bg-border', className)} />
);

interface DockItemProps {
  /** Accessible name. */
  label: string;
  icon: ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  /** Shows the label next to the icon from md up. Items without it get a tooltip instead. */
  showLabel?: boolean;
  active?: boolean;
  className?: string;
}

export const DockItem = ({ label, icon, href, onClick, showLabel, active, className }: DockItemProps) => {
  const mouseX = useContext(DockContext);
  if (!mouseX) throw new Error('DockItem must be used within a Dock');

  const ref = useRef<HTMLSpanElement>(null);
  const distance = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect();
    return bounds ? x - bounds.x - bounds.width / 2 : Infinity;
  });
  const near = useSpring(
    useTransform(distance, [-DISTANCE, 0, DISTANCE], [0, 1, 0]),
    SPRING,
  );
  const size = useTransform(near, [0, 1], [SIZE, MAX_SIZE]);
  const iconScale = useTransform(near, [0, 1], [1, showLabel ? LABELLED_ICON_SCALE : ICON_SCALE]);

  const external = href ? /^https?:\/\//.test(href) : false;
  const Tag = href ? 'a' : 'button';

  const content = (
    <>
      {active ? (
        <motion.span
          layoutId="dock-active"
          aria-hidden="true"
          transition={{ type: 'spring', stiffness: 400, damping: 34 }}
          className="absolute inset-0 -z-10 rounded-full bg-muted"
        />
      ) : null}
      <motion.span
        aria-hidden="true"
        style={{ scale: iconScale }}
        className="relative flex size-[18px] origin-top items-center justify-center"
      >
        {icon}
      </motion.span>
      {showLabel ? <span className="relative hidden text-sm font-medium md:inline">{label}</span> : null}
    </>
  );

  return (
    <motion.span
      ref={ref}
      style={showLabel ? undefined : { width: size, height: size }}
      className={cn('group relative flex shrink-0', showLabel && 'h-10 min-w-10', className)}
    >
      <Tag
        {...(href
          ? { href, target: external ? '_blank' : undefined, rel: external ? 'noreferrer' : undefined }
          : { type: 'button' as const })}
        onClick={onClick}
        aria-label={label}
        aria-current={active ? 'location' : undefined}
        className={cn(
          'relative flex size-full items-center justify-center gap-2 rounded-full transition-colors hover:text-foreground',
          showLabel ? 'md:px-3.5' : 'hover:bg-muted',
          active ? 'text-foreground' : 'text-muted-foreground',
        )}
      >
        {content}
      </Tag>
      {showLabel ? null : (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-full left-1/2 mt-3 -translate-x-1/2 rounded-lg bg-primary px-2.5 py-1 text-xs whitespace-nowrap text-primary-foreground opacity-0 transition-opacity group-has-focus-visible:opacity-100 group-hover:opacity-100"
        >
          {label}
        </span>
      )}
    </motion.span>
  );
};
