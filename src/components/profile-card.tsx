'use client';

import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import Image from 'next/image';

import type { Content } from '@/content/types';
import { SITE } from '@/content/site';

import { BrandIcon } from './primitives';

const SPRING = { stiffness: 180, damping: 20 };
const MAX_TILT = 10;

const SOCIALS = [
  { name: 'github', label: 'GitHub', href: SITE.github },
  { name: 'gitlab', label: 'GitLab', href: SITE.gitlab },
  { name: 'linkedin', label: 'LinkedIn', href: SITE.linkedin },
] as const;

interface ProfileCardProps {
  card: Content['about']['card'];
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
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgb(255 255 255 / 0.75), transparent 55%)`;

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
    <div onPointerMove={handleMove} onPointerLeave={reset} className="mx-auto w-full max-w-sm [perspective:1000px]">
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative flex flex-col items-center rounded-3xl bg-text px-7 py-8 text-center text-bg shadow-2xl shadow-black/40"
      >
        <motion.span
          aria-hidden="true"
          style={{ background: glare, opacity: lift }}
          className="pointer-events-none absolute inset-0 rounded-3xl"
        />

        <motion.div style={{ z: avatarZ }} className="relative">
          {hasAvatar ? (
            <Image
              src="/avatar.jpg"
              alt={card.photoAlt}
              width={112}
              height={112}
              className="size-28 rounded-full object-cover ring-4 ring-white"
            />
          ) : (
            <span
              role="img"
              aria-label={SITE.name}
              className="flex size-28 items-center justify-center rounded-full bg-bg ring-4 ring-white"
            >
              <span aria-hidden="true" className="flex size-24 items-center justify-center rounded-full border border-accent/40">
                <span className="pr-1 font-display text-4xl text-accent italic">{SITE.initials}</span>
              </span>
            </span>
          )}
        </motion.div>

        <h3 className="relative mt-5 text-xl font-bold tracking-tight">{SITE.name}</h3>
        <p className="relative mt-1 text-sm font-medium text-bg/70">{card.role}</p>
        <p className="relative mt-3 text-sm leading-6 text-bg/70">{card.bio}</p>

        <hr className="relative my-5 w-full border-bg/10" />

        <ul className="relative flex gap-3">
          {SOCIALS.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex size-11 items-center justify-center rounded-full border border-bg/15 bg-white transition-colors hover:bg-bg hover:text-text focus-visible:outline-bg"
              >
                <BrandIcon name={social.name} className="size-4" />
              </a>
            </li>
          ))}
        </ul>

        <motion.div style={{ z: buttonZ }} className="relative mt-5">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-bg px-6 py-3 text-sm font-medium text-text transition-colors hover:bg-raised focus-visible:outline-bg"
          >
            {card.contact}
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
};
