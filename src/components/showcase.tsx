'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import type { Content } from '@/content/types';

import { BlurFade } from './blur-fade';
import { SectionBadge } from './primitives';
import { ProjectCard } from './project-card';
import { ProjectDialog } from './project-dialog';
import { Skills } from './skills';

const HASH_PREFIX = '#project-';

const setHash = (hash: string) => {
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${hash}`);
};

interface ShowcaseProps {
  skills: Content['skills'];
  work: Content['work'];
}

export const Showcase = ({ skills, work }: ShowcaseProps) => {
  const [selected, setSelected] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const openProject = work.projects.find((p) => p.slug === openSlug);
  const active = preview ?? selected;
  const count = active ? work.projects.filter((p) => p.stack.includes(active)).length : 0;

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
    <>
      <Skills
        content={skills}
        selected={selected}
        active={active}
        count={count}
        onPreview={setPreview}
        onSelect={(skill) => {
          setSelected(skill);
          // Otherwise the hovered chip would keep filtering after it was unpinned.
          if (!skill) setPreview(null);
        }}
      />

      <section id="work" className="mx-auto w-full max-w-4xl px-6 py-7">
        <BlurFade className="flex flex-col items-center gap-4 text-center">
          <div className="w-full">
            <SectionBadge>{work.badge}</SectionBadge>
          </div>
          <h2 className="text-3xl font-bold tracking-tighter text-balance sm:text-4xl">{work.title}</h2>
          <p className="max-w-2xl text-balance text-muted-foreground">{work.subtext}</p>
        </BlurFade>

        <ul className="mt-8 grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2">
          {work.projects.map((project, index) => (
            <li key={project.slug} className="min-w-0">
              <BlurFade delay={index * 0.08} className="h-full">
                <ProjectCard
                  project={project}
                  openLabel={work.open}
                  activeSkill={active}
                  onOpen={() => open(project.slug)}
                  buttonRef={(el) => {
                    if (el) buttons.current.set(project.slug, el);
                    else buttons.current.delete(project.slug);
                  }}
                />
              </BlurFade>
            </li>
          ))}
        </ul>

        {openProject && <ProjectDialog key={openProject.slug} project={openProject} labels={work} onClose={close} />}
      </section>
    </>
  );
};
