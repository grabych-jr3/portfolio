'use client';

import { ArrowUpRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { Content } from '@/content/types';
import { cn } from '@/lib/utils';

import { Architecture } from './architecture';
import { SectionHeader } from './primitives';
import { ProjectDialog } from './project-dialog';

const HASH_PREFIX = '#project-';
const SPANS = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'];

const setHash = (hash: string) => {
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
};

export const Work = ({ content }: { content: Content['work'] }) => {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const openProject = content.projects.find((p) => p.slug === openSlug);

  useEffect(() => {
    const readHash = () => {
      const { hash } = window.location;
      if (hash.startsWith(HASH_PREFIX)) setOpenSlug(hash.slice(HASH_PREFIX.length));
    };
    const frame = requestAnimationFrame(readHash);
    window.addEventListener('hashchange', readHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', readHash);
    };
  }, []);

  const open = (slug: string) => {
    setHash(`${HASH_PREFIX}${slug}`);
    setOpenSlug(slug);
  };

  const close = useCallback(() => {
    if (!openSlug) return;
    setHash('');
    setOpenSlug(null);
    requestAnimationFrame(() => buttons.current.get(openSlug)?.focus());
  }, [openSlug]);

  return (
    <section id="work" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow={content.eyebrow}
          lead={content.lead}
          accent={content.accent}
          subtext={content.subtext}
          className="mb-8 md:mb-10"
        />

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {content.projects.map((project, index) => (
            <li
              key={project.slug}
              className={cn(
                'group relative flex h-[340px] min-w-0 flex-col overflow-hidden rounded-3xl border border-stroke bg-surface transition-colors duration-300 hover:border-muted has-focus-visible:border-accent',
                SPANS[index % SPANS.length],
              )}
            >
              <div aria-hidden="true" className="min-h-0 flex-1 px-4 pt-4">
                <div className="size-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <Architecture architecture={project.architecture} compact paused={openSlug !== null} />
                </div>
              </div>

              <div className="border-t border-stroke px-5 pt-3 pb-4">
                <p className="truncate pr-8 text-[11px] tracking-[0.2em] text-accent uppercase">{project.tag}</p>
                <h3 className="mt-1 truncate text-xl font-medium tracking-tight sm:text-2xl">
                  <button
                    type="button"
                    ref={(el) => {
                      if (el) buttons.current.set(project.slug, el);
                      else buttons.current.delete(project.slug);
                    }}
                    aria-haspopup="dialog"
                    onClick={() => open(project.slug)}
                    className="text-left after:absolute after:inset-0 after:z-10 after:rounded-3xl"
                  >
                    {project.title}
                    <span className="sr-only">. {content.open}</span>
                  </button>
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-5 text-muted">{project.summary}</p>
                <p className="mt-2 truncate text-xs text-text/80">{project.stack.slice(0, 4).join(' · ')}</p>
              </div>

              <ArrowUpRight
                aria-hidden="true"
                className="absolute top-4 right-4 size-5 text-muted transition-[translate,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-text"
              />
            </li>
          ))}
        </ul>
      </div>

      {openProject && <ProjectDialog key={openProject.slug} project={openProject} labels={content} onClose={close} />}
    </section>
  );
};
