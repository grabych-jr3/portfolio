'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import type { Content, Project } from '@/content/types';
import { cn } from '@/lib/utils';

import { Architecture } from './architecture';
import { ButtonLink } from './primitives';
import { LinkIcon } from './project-card';

interface ProjectDialogProps {
  project: Project;
  labels: Content['work'];
  onClose: () => void;
}

export const ProjectDialog = ({ project, labels, onClose }: ProjectDialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedBackdrop = useRef(false);
  const titleId = useId();
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const { images } = project;
  const image = images[index];
  const many = images.length > 1;

  const step = (by: number) => setIndex((current) => (current + by + images.length) % images.length);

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
      onKeyDown={(e) => {
        if (!many || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
        // The diagram scrolls sideways with the same keys.
        if ((e.target as HTMLElement).closest('[data-architecture]')) return;
        e.preventDefault();
        step(e.key === 'ArrowLeft' ? -1 : 1);
      }}
      onPointerDown={(e) => {
        pressedBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (pressedBackdrop.current && e.target === e.currentTarget) onClose();
      }}
      className="mx-auto mt-auto mb-0 h-[calc(100dvh-0.75rem)] max-h-none w-full max-w-none overflow-visible bg-transparent p-0 text-foreground backdrop:bg-black/60 backdrop:backdrop-blur-sm sm:my-auto sm:h-fit sm:max-h-[90dvh] sm:w-[calc(100%-3rem)] sm:max-w-4xl open:flex open:flex-col"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-2xl border border-border bg-card sm:rounded-2xl"
      >
        <button
          type="button"
          aria-label={labels.close}
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex size-9 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:bg-muted"
        >
          <X aria-hidden="true" className="size-4" />
        </button>

        <div className="min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-8">
          <header className="pr-12">
            <p className="inline-block rounded-md bg-muted px-2 py-0.5 text-xs font-medium">{project.tag}</p>
            <h2 id={titleId} className="mt-3 text-3xl font-bold tracking-tighter sm:text-4xl">
              {project.title}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{project.dates}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {labels.roleLabel}: <span className="text-foreground">{project.role}</span>
            </p>
          </header>

          {project.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.links.map((link, i) => (
                <ButtonLink
                  key={link.href}
                  href={link.href}
                  variant={i === 0 ? 'solid' : 'outline'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <LinkIcon href={link.href} />
                  {link.label}
                </ButtonLink>
              ))}
            </div>
          )}

          {image && (
            <div className="mt-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-muted">
                <Image
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 896px) 830px, 100vw"
                  quality={90}
                  className="object-contain"
                />
                {many && (
                  <>
                    {[
                      { by: -1, label: labels.previous, Icon: ChevronLeft, side: 'left-2' },
                      { by: 1, label: labels.next, Icon: ChevronRight, side: 'right-2' },
                    ].map(({ by, label, Icon, side }) => (
                      <button
                        key={by}
                        type="button"
                        aria-label={label}
                        onClick={() => step(by)}
                        className={cn(
                          'absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black',
                          side,
                        )}
                      >
                        <Icon aria-hidden="true" className="size-5" />
                      </button>
                    ))}
                    <p
                      aria-live="polite"
                      className="absolute right-2 bottom-2 rounded-md bg-black/70 px-2 py-0.5 text-xs text-white tabular-nums"
                    >
                      {index + 1} / {images.length}
                    </p>
                  </>
                )}
              </div>
              {many && (
                <ul className="mt-2 flex gap-2 overflow-x-auto p-1">
                  {images.map((thumb, i) => (
                    <li key={thumb.src} className="shrink-0">
                      <button
                        type="button"
                        aria-label={thumb.alt}
                        aria-current={i === index}
                        onClick={() => setIndex(i)}
                        className={cn(
                          'relative block h-12 w-20 overflow-hidden rounded-md border transition-opacity',
                          i === index ? 'border-foreground' : 'border-border opacity-60 hover:opacity-100',
                        )}
                      >
                        <Image src={thumb.src} alt="" fill sizes="80px" className="object-cover object-top" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <p className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            {project.description}
          </p>

          <div className="mt-6 grid gap-8 md:grid-cols-[3fr_2fr]">
            <div>
              <h3 className="mb-3 text-sm font-semibold">{labels.highlightsLabel}</h3>
              <ul className="space-y-2.5 text-sm leading-6 text-muted-foreground">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-foreground" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold">{labels.stackLabel}</h3>
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-md border border-border px-2 py-0.5 text-xs font-medium">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="mt-8 mb-3 text-sm font-semibold">{labels.architectureLabel}</h3>
          <Architecture architecture={project.architecture} hint={labels.architectureHint} />
        </div>
      </motion.div>
    </dialog>
  );
};
