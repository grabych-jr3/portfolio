'use client';

import { Globe, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useId, useLayoutEffect, useRef } from 'react';

import type { Content, Project } from '@/content/types';

import { Architecture } from './architecture';
import { BrandIcon, RingLink } from './primitives';

interface ProjectDialogProps {
  project: Project;
  labels: Content['work'];
  onClose: () => void;
}

const LinkIcon = ({ href }: { href: string }) => {
  const { hostname } = new URL(href);
  if (hostname.endsWith('github.com')) return <BrandIcon name="github" className="size-4" />;
  if (hostname.endsWith('gitlab.com')) return <BrandIcon name="gitlab" className="size-4" />;
  return <Globe aria-hidden="true" className="size-4" />;
};

export const ProjectDialog = ({ project, labels, onClose }: ProjectDialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const titleId = useId();
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const { overflow, scrollbarGutter } = root.style;
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = 'stable';
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        // Ignore the queued close event when the effect has already reopened the dialog.
        if (!ref.current?.open) onClose();
      }}
      onPointerDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (pressedBackdrop.current && e.target === e.currentTarget) onClose();
      }}
      className="mx-auto mt-auto mb-0 h-[calc(100dvh-0.75rem)] max-h-none w-full max-w-none overflow-visible bg-transparent p-0 text-text backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:my-auto sm:h-fit sm:max-h-[90dvh] sm:w-[calc(100%-3rem)] sm:max-w-[1000px] open:flex open:flex-col"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-3xl border border-stroke bg-surface sm:rounded-3xl"
      >
        <button
          type="button"
          aria-label={labels.close}
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full border border-stroke bg-raised text-text transition-colors hover:border-muted"
        >
          <X aria-hidden="true" className="size-4" />
        </button>

        <div className="min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-8">
          <header className="pr-12">
            <p className="text-xs tracking-[0.2em] text-accent uppercase">{project.tag}</p>
            <h2 id={titleId} className="mt-3 font-display text-4xl leading-tight italic sm:text-5xl">
              {project.title}
            </h2>
            <p className="mt-3 text-sm text-muted">
              {labels.roleLabel}: <span className="text-text">{project.role}</span>
            </p>
          </header>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-muted sm:text-base sm:leading-7">{project.description}</p>

          {project.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link, index) => (
                <RingLink
                  key={link.href}
                  href={link.href}
                  variant={index === 0 ? 'solid' : 'outline'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <LinkIcon href={link.href} />
                  {link.label}
                </RingLink>
              ))}
            </div>
          )}

          <h3 className="mt-8 mb-3 text-sm font-medium">{labels.architectureLabel}</h3>
          <Architecture architecture={project.architecture} hint={labels.architectureHint} />

          <div className="mt-6 grid gap-8 md:grid-cols-[3fr_2fr]">
            <div>
              <h3 className="mb-3 text-sm font-medium">{labels.highlightsLabel}</h3>
              <ul className="space-y-2.5 text-sm leading-6 text-muted">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-medium">{labels.stackLabel}</h3>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-full border border-stroke bg-raised px-3 py-1 text-xs">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {project.image && (
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(min-width: 1000px) 936px, 100vw"
              className="mt-8 h-auto w-full rounded-2xl border border-stroke"
            />
          )}
        </div>
      </motion.div>
    </dialog>
  );
};
