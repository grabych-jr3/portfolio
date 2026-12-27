import { FileText, Mail } from 'lucide-react';

import { SITE } from '@/content/site';
import type { Content } from '@/content/types';

import { BlurFade } from './blur-fade';
import { FlickeringGrid } from './flickering-grid';
import { BrandIcon, ButtonLink, CopyEmailButton, SectionBadge } from './primitives';

interface ContactProps {
  content: Content['contact'];
  copy: string;
  copied: string;
  /** Label of the CV button, or null when there is no CV file. */
  cv: string | null;
}

export const Contact = ({ content, copy, copied, cv }: ContactProps) => (
  <section id="contact" className="mx-auto flex min-h-[45svh] w-full max-w-4xl flex-col px-6 pt-10 pb-6">
    <BlurFade className="flex flex-1 flex-col">
      <div className="relative flex flex-1 flex-col items-center justify-center rounded-xl border px-6 py-12 text-center">
        <div className="absolute inset-x-6 -top-3.5">
          <SectionBadge>{content.badge}</SectionBadge>
        </div>
        <FlickeringGrid className="absolute inset-x-0 top-0 h-1/2 rounded-t-xl mask-b-from-10% text-muted-foreground" />

        <div className="relative flex flex-col items-center gap-4">
          <h2 className="text-3xl font-bold tracking-tighter text-balance sm:text-5xl">{content.title}</h2>
          <p className="max-w-lg text-balance text-muted-foreground">{content.text}</p>
          <div className="mt-2 flex max-w-full flex-wrap items-center justify-center gap-3">
            <ButtonLink href={`mailto:${SITE.email}`}>
              <Mail aria-hidden="true" className="size-4" />
              {content.write}
            </ButtonLink>
            {cv ? (
              <ButtonLink href="/cv.pdf" target="_blank" rel="noreferrer" variant="outline">
                <FileText aria-hidden="true" className="size-4" />
                {cv}
              </ButtonLink>
            ) : null}
            <CopyEmailButton copy={copy} copied={copied} />
            <ButtonLink href={SITE.linkedin} variant="outline">
              <BrandIcon name="linkedin" />
              LinkedIn
            </ButtonLink>
          </div>
        </div>
      </div>
    </BlurFade>

    <footer className="mt-6 border-t pt-4 text-center text-xs text-muted-foreground">
      &copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> {SITE.name}
    </footer>
  </section>
);
