'use client';

import { useEffect, useState } from 'react';

import type { Content } from '@/content/types';
import { cn } from '@/lib/utils';

import { EventField } from './event-field';
import { RingLink } from './primitives';

const ROLE_INTERVAL = 2400;

interface HeroProps {
  content: Content['hero'];
}

export const Hero = ({ content }: HeroProps) => {
  const { eyebrow, name, rolePrefix, roles, roleSuffix, lead, primaryCta, secondaryCta } = content;
  const [roleIndex, setRoleIndex] = useState(0);
  const [firstName, ...rest] = name.split(' ');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    const sync = () => {
      window.clearInterval(timer);
      if (reduce.matches) return;
      timer = window.setInterval(() => setRoleIndex((index) => index + 1), ROLE_INTERVAL);
    };
    sync();
    reduce.addEventListener('change', sync);

    return () => {
      window.clearInterval(timer);
      reduce.removeEventListener('change', sync);
    };
  }, []);

  const current = roleIndex % roles.length;
  // No space before a suffix that is only punctuation.
  const gap = /^[.,!?;:]/.test(roleSuffix) ? '' : ' ';

  return (
    <section id="home" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden">
      <EventField />

      <div className="relative flex w-full flex-col items-center px-4 pt-20 pb-24 text-center">
        <p className="mb-6 text-xs tracking-[0.12em] sm:tracking-[0.3em] text-muted uppercase">{eyebrow}</p>
        <h1 className="font-display mb-6 text-[clamp(3.25rem,min(18vw,19svh),9rem)] leading-[0.9] tracking-tight italic transition-[translate] duration-1000 ease-out starting:translate-y-8">
          {firstName} <span className="block">{rest.join(' ')}</span>
        </h1>

        {/* Every role is laid out in the same grid cell, so the tallest one reserves the height. */}
        <p aria-hidden="true" className="mb-4 grid max-w-xl text-lg sm:text-xl">
          {roles.map((role, index) => (
            <span key={role} className={cn('[grid-area:1/1]', index !== current && 'invisible')}>
              {rolePrefix}{' '}
              <span
                key={index === current ? roleIndex : role}
                className={cn('inline-block text-accent', index === current && 'animate-[role-in_0.4s_ease-out]')}
              >
                {role}
              </span>
              {gap}
              {roleSuffix}
            </span>
          ))}
        </p>
        <p className="sr-only">
          {rolePrefix} {roles.join(', ')}
          {gap}
          {roleSuffix}
        </p>

        <p className="mb-10 max-w-md text-sm text-muted md:text-base">{lead}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <RingLink href="#work" variant="solid">
            {primaryCta}
          </RingLink>
          <RingLink href="#contact">{secondaryCta}</RingLink>
        </div>
      </div>

      <span aria-hidden="true" className="absolute bottom-6 left-1/2 h-10 w-px -translate-x-1/2 overflow-hidden bg-stroke">
        <span className="absolute inset-x-0 top-0 h-1/2 animate-bounce bg-accent motion-reduce:animate-none" />
      </span>
    </section>
  );
};
