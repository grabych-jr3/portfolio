'use client';

import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import Image from 'next/image';

import type { Content } from '@/content/types';
import { SITE } from '@/content/site';

import { BrandIcon, ButtonLink } from './primitives';

const SPRING = { stiffness: 180, damping: 20 };
const MAX_TILT = 10;

const SOCIALS = [
  { name: 'github', label: 'GitHub', href: SITE.github },
  { name: 'gitlab', label: 'GitLab', href: SITE.gitlab },
  { name: 'linkedin', label: 'LinkedIn', href: SITE.linkedin },
] as const;

interface ProfileCardProps {
  card: Content['hero']['card'];
  hasAvatar: boolean;
}

export const ProfileCard = ({ card, hasAvatar }: ProfileCardProps) => {
  const reduceMotion = useReducedMotion();
  // Pointer position over the card, 0 to 1 on each axis.
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const hover = useMotionValue(0);
  const x = useSpring(px, SPRING);
  const y = useSpring(py, SPRING);
  const lift = useSpring(hover, SPRING);
  const rotateX = useTransform(y, [0, 1], [MAX_TILT * 0.7, -MAX_TILT * 0.7]);
  const rotateY = useTransform(x, [0, 1], [-MAX_TILT * 0.7, MAX_TILT * 0.7]);
  const avatarZ = useTransform(lift, [0, 1], [0, 45]);
  const buttonZ = useTransform(lift, [0, 1], [0, 30]);
  const glareX = useTransform(x, [0, 1], [0, 100]);
  const glareY = useTransform(y, [0, 1], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(160 160 160 / 0.16), transparent 55%)`;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
    hover.set(1);
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
    hover.set(0);
  };

  return (
    <div onPointerMove={handleMove} onPointerLeave={reset} className="w-full [perspective:1000px]">
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative flex flex-col items-center rounded-xl border bg-card px-6 py-6 text-center shadow-lg shadow-black/5 dark:shadow-black/30"
      >
        <motion.span
          aria-hidden="true"
          style={{ background: glare, opacity: lift }}
          className="pointer-events-none absolute inset-0 rounded-xl"
        />

        <motion.div style={{ z: avatarZ }} className="relative">
          {hasAvatar ? (
            <Image
              src="/avatar.jpg"
              alt={card.photoAlt}
              width={96}
              height={96}
              preload
              className="size-24 rounded-full border object-cover ring-4 ring-muted"
            />
          ) : (
            <span
              role="img"
              aria-label={SITE.name}
              className="flex size-24 items-center justify-center rounded-full border bg-muted text-3xl font-semibold tracking-tighter ring-4 ring-muted"
            >
              <span aria-hidden="true">{SITE.initials}</span>
            </span>
          )}
        </motion.div>

        <p className="relative mt-4 text-lg font-semibold tracking-tight whitespace-nowrap">{SITE.name}</p>
        <p className="relative mt-0.5 text-sm font-medium text-muted-foreground">{card.role}</p>
        <p className="relative mt-2 text-sm leading-6 text-pretty text-muted-foreground">{card.bio}</p>

        <hr className="relative my-4 w-full" />

        <ul className="relative flex gap-2">
          {SOCIALS.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <BrandIcon name={social.name} className="size-4" />
              </a>
            </li>
          ))}
        </ul>

        <motion.div style={{ z: buttonZ }} className="relative mt-4 w-full">
          <ButtonLink href="#contact" className="w-full">
            {card.contact}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </motion.div>
      </motion.div>
    </div>
  );
};
