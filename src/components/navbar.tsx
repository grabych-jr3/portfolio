'use client';

import { useEffect, useState, type MouseEvent } from 'react';

import { LOCALES, type Content, type Locale } from '@/content/types';
import { SITE } from '@/content/site';
import { cn } from '@/lib/utils';

interface NavbarProps {
  content: Content['nav'];
  locale: Locale;
}

const SECTIONS = ['home', 'work', 'about', 'contact'] as const;

const keepHash = (event: MouseEvent<HTMLAnchorElement>, locale: Locale) => {
  const { hash } = window.location;
  if (/^#[a-z-]+$/.test(hash)) event.currentTarget.href = `/${locale}${hash}`;
};

export const Navbar = ({ content, locale }: NavbarProps) => {
  const [active, setActive] = useState<string>('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of SECTIONS) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const links = [
    { id: 'home', label: content.home, className: 'hidden sm:inline-flex' },
    { id: 'work', label: content.work, className: 'inline-flex' },
    { id: 'about', label: content.about, className: 'inline-flex' },
  ];
  const item = 'min-h-10 items-center justify-center rounded-full text-xs whitespace-nowrap transition-colors sm:text-sm';

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex justify-center px-2 pt-3 md:pt-6">
      <div className="inline-flex items-center gap-0.5 rounded-full border border-stroke bg-surface/85 p-1 backdrop-blur-md sm:gap-1 sm:p-1.5">
        <a
          href="#home"
          aria-label={content.home}
          className="font-display flex size-10 shrink-0 items-center justify-center rounded-full border border-stroke text-sm italic transition-colors hover:border-accent"
        >
          {SITE.initials}
        </a>
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            aria-current={active === link.id ? 'location' : undefined}
            className={cn(
              item,
              link.className,
              'px-2 sm:px-4',
              active === link.id ? 'bg-raised text-text' : 'text-muted hover:text-text',
            )}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          aria-current={active === 'contact' ? 'location' : undefined}
          className={cn(
            item,
            'inline-flex border px-2.5 text-text hover:border-accent sm:px-4',
            active === 'contact' ? 'border-accent' : 'border-stroke',
          )}
        >
          {content.contact}
        </a>
        <div role="group" aria-label={content.language} className="flex">
          {LOCALES.map((code) => (
            <a
              key={code}
              href={`/${code}`}
              hrefLang={code}
              aria-current={code === locale ? 'page' : undefined}
              onClick={(event) => keepHash(event, code)}
              className={cn(
                item,
                'inline-flex min-w-8 uppercase sm:min-w-10',
                code === locale ? 'text-accent' : 'text-muted hover:text-text',
              )}
            >
              {code}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};
