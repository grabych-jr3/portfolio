import { GraduationCap } from 'lucide-react';

import type { Content } from '@/content/types';

import { BlurFade } from './blur-fade';

export const About = ({ content }: { content: Content['about'] }) => (
  <section id="about" className="mx-auto w-full max-w-4xl px-6 py-7">
    <BlurFade className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">{content.title}</h2>
      <div className="space-y-3 leading-relaxed text-pretty text-muted-foreground">
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </BlurFade>

    <BlurFade delay={0.1} className="mt-6 flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border bg-card shadow-sm ring-2 ring-border">
        <GraduationCap aria-hidden="true" className="size-5" />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-x-4 gap-y-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="leading-tight font-semibold">{content.education.school}</p>
          <p className="mt-0.5 text-sm text-muted-foreground">{content.education.degree}</p>
        </div>
        <p className="text-xs text-muted-foreground tabular-nums sm:text-right">{content.education.note}</p>
      </div>
    </BlurFade>
  </section>
);
