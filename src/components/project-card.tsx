'use client';

import { ArrowUpRight, Globe } from 'lucide-react';
import Image from 'next/image';
import type { PointerEvent, Ref } from 'react';

import type { Project } from '@/content/types';
import { cn } from '@/lib/utils';

import { BrandIcon } from './primitives';
import { ProjectVideo } from './project-video';

const VISIBLE_TAGS = 6;

export const LinkIcon = ({ href, className }: { href: string; className?: string }) => {
  const { hostname } = new URL(href);
  if (hostname.endsWith('github.com')) return <BrandIcon name="github" className={cn('size-4', className)} />;
  if (hostname.endsWith('gitlab.com')) return <BrandIcon name="gitlab" className={cn('size-4', className)} />;
  return <Globe aria-hidden="true" className={cn('size-4', className)} />;
};

const trackPointer = (e: PointerEvent<HTMLElement>) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - box.top}px`);
};

interface ProjectCardProps {
  project: Project;
  openLabel: string;
  activeSkill: string | null;
  onOpen: () => void;
  buttonRef: Ref<HTMLButtonElement>;
}

export const ProjectCard = ({ project, openLabel, activeSkill, onOpen, buttonRef }: ProjectCardProps) => {
  const cover = project.poster ?? project.images[0];
  const matches = activeSkill !== null && project.stack.includes(activeSkill);
  let tags = project.stack.slice(0, VISIBLE_TAGS);
  if (matches && !tags.includes(activeSkill)) tags = [...tags.slice(0, -1), activeSkill];
  const hidden = project.stack.length - tags.length;

  return (
    <article
      onPointerMove={trackPointer}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card ring-muted transition-[opacity,filter,translate,box-shadow] duration-300 hover:-translate-y-1 hover:ring-2',
        activeSkill !== null && !matches && 'opacity-35 grayscale',
      )}
    >
      <div className="relative aspect-video shrink-0 overflow-hidden border-b border-border bg-muted">
        {cover && (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 896px) 416px, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        )}
        <ProjectVideo src={project.video} />
      </div>

      {project.links.length > 0 && (
        <ul className="absolute top-2 right-2 z-20 flex flex-wrap justify-end gap-1.5">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${link.label}: ${project.title}`}
                className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-white/20 bg-black px-2.5 text-xs font-medium text-white transition-colors hover:bg-neutral-800"
              >
                <LinkIcon href={link.href} className="size-3" />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-1 flex-col items-start gap-2 p-4">
        <div className="w-full">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="min-w-0 font-semibold">
              <button
                type="button"
                ref={buttonRef}
                aria-haspopup="dialog"
                onClick={onOpen}
                className="text-left after:absolute after:inset-0 after:z-10 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-foreground"
              >
                {project.title}
                <span className="sr-only">. {openLabel}</span>
              </button>
            </h3>
            <span
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-0.5 text-xs font-medium transition-opacity duration-200 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-has-focus-visible:opacity-100"
            >
              {openLabel}
              <ArrowUpRight className="size-3" />
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{project.dates}</p>
        </div>

        <p className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium">{project.tag}</p>
        <p className="line-clamp-3 text-xs leading-relaxed text-pretty text-muted-foreground">{project.summary}</p>

        <ul className="mt-auto flex flex-wrap gap-1 pt-1">
          {tags.map((tag) => (
            <li
              key={tag}
              className={cn(
                'flex h-6 items-center rounded-md border px-2 text-[11px] font-medium transition-colors',
                tag === activeSkill ? 'border-foreground bg-foreground text-background' : 'border-border',
              )}
            >
              {tag}
            </li>
          ))}
          {hidden > 0 && (
            <li className="flex h-6 items-center px-1 text-[11px] font-medium text-muted-foreground">+{hidden}</li>
          )}
        </ul>
      </div>

      {/* Light that follows the pointer, masked down to a 1px frame. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-xl p-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(180px circle at var(--spot-x, 50%) var(--spot-y, 0%), var(--foreground), transparent 70%)',
          mask: 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)',
        }}
      />
    </article>
  );
};
