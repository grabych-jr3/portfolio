'use client';

import { FolderGit2, House, Mail, Wrench } from 'lucide-react';
import { useEffect, useState } from 'react';

import { SITE } from '@/content/site';
import type { Content, Locale } from '@/content/types';

import { Dock, DockItem, DockSeparator } from './dock';
import { BrandIcon } from './primitives';
import { ThemeToggle } from './theme-toggle';

const SECTIONS = [
  { id: 'home', key: 'home', Icon: House },
  { id: 'skills', key: 'skills', Icon: Wrench },
  { id: 'work', key: 'work', Icon: FolderGit2 },
  { id: 'contact', key: 'contact', Icon: Mail },
] as const;

const SOCIALS = [
  { name: 'github', label: 'GitHub', href: SITE.github },
  { name: 'gitlab', label: 'GitLab', href: SITE.gitlab },
  { name: 'linkedin', label: 'LinkedIn', href: SITE.linkedin },
] as const;

const useActiveSection = () => {
  const [active, setActive] = useState<string>(SECTIONS[0].id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const { scrollHeight } = document.documentElement;
      // The last section may be too short to ever reach the reading line.
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2;
      let current: string = SECTIONS[0].id;
      for (const { id } of SECTIONS) {
        const node = document.getElementById(id);
        if (node && (atBottom || node.getBoundingClientRect().top <= window.innerHeight * 0.25)) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return active;
};

export const Header = ({ content, locale }: { content: Content['nav']; locale: Locale }) => {
  const active = useActiveSection();
  const other: Locale = locale === 'en' ? 'pl' : 'en';

  const keepHash = (e: React.MouseEvent<HTMLElement>) => {
    const { hash } = window.location;
    if (/^#[\w-]+$/.test(hash)) e.currentTarget.setAttribute('href', `/${other}${hash}`);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-2">
      <nav aria-label={SITE.name} className="pointer-events-auto">
        <Dock className="shadow-lg shadow-black/5 dark:shadow-black/30">
          {SECTIONS.map(({ id, key, Icon }) => (
            <DockItem
              key={id}
              href={`#${id}`}
              label={content[key]}
              icon={<Icon className="size-[18px]" />}
              active={active === id}
              showLabel
            />
          ))}
          <DockSeparator />
          {SOCIALS.map((social) => (
            <DockItem
              key={social.name}
              href={social.href}
              label={social.label}
              icon={<BrandIcon name={social.name} className="size-4" />}
              className="max-sm:hidden"
            />
          ))}
          <DockSeparator className="max-sm:hidden" />
          <ThemeToggle label={content.theme} />
          <DockItem
            href={`/${other}`}
            label={`${content.language}: ${other.toUpperCase()}`}
            onClick={keepHash}
            icon={<span className="text-xs font-semibold">{other.toUpperCase()}</span>}
          />
        </Dock>
      </nav>
    </header>
  );
};
