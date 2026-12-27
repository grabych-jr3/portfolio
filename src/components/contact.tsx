'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download } from 'lucide-react';

import { SITE } from '@/content/site';
import type { Content } from '@/content/types';

import { BrandIcon, RingLink } from './primitives';

const SOCIALS = [
  { name: 'github', label: 'GitHub', href: SITE.github },
  { name: 'gitlab', label: 'GitLab', href: SITE.gitlab },
  { name: 'linkedin', label: 'LinkedIn', href: SITE.linkedin },
] as const;

interface ContactProps {
  content: Content['contact'];
  hasCv: boolean;
}

export const Contact = ({ content, hasCv }: ContactProps) => {
  const [copied, setCopied] = useState(false);
  const emailRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2500);

    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
    } catch {
      // Clipboard access denied or unavailable: select the address so it can be copied by hand.
      if (emailRef.current) window.getSelection()?.selectAllChildren(emailRef.current);
    }
  };

  return (
    <footer id="contact" className="flex min-h-[65svh] flex-col border-t border-stroke px-4 pt-16 pb-8 md:px-10">
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <p className="mb-5 text-xs tracking-[0.3em] text-muted uppercase">{content.eyebrow}</p>
        <h2 className="max-w-2xl text-3xl leading-[1.05] font-medium tracking-tight sm:text-4xl lg:text-5xl">
          {content.lead} <span className="font-display font-normal italic">{content.accent}</span>
        </h2>

        <RingLink
          href={`mailto:${SITE.email}`}
          className="font-display mt-8 max-w-full px-5 py-3 text-xl italic sm:px-8 sm:text-3xl"
        >
          <span ref={emailRef} className="min-w-0 break-all">
            {SITE.email}
          </span>
          <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
        </RingLink>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-stroke px-5 text-sm text-muted transition-colors hover:border-accent hover:text-text"
          >
            {copied ? (
              <Check aria-hidden="true" className="size-4 text-accent" />
            ) : (
              <Copy aria-hidden="true" className="size-4" />
            )}
            {copied ? content.copied : content.copy}
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? content.copied : ''}
          </span>
          {hasCv ? (
            <RingLink href="/cv.pdf" download>
              <Download aria-hidden="true" className="size-4" />
              {content.cv}
            </RingLink>
          ) : null}
        </div>
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-6xl flex-col items-center gap-5 border-t border-stroke pt-6 sm:flex-row sm:justify-between">
        <p className="flex items-center gap-2.5 text-sm text-muted">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
          {content.availability}
        </p>
        <ul className="flex gap-2">
          {SOCIALS.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-full border border-stroke text-muted transition-colors hover:border-accent hover:text-text"
              >
                <BrandIcon name={social.name} />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted">
          &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> {SITE.name}
        </p>
      </div>
    </footer>
  );
};
