'use client';

import { X } from 'lucide-react';
import { useRef } from 'react';

import { SKILLS } from '@/content/shared';
import type { Content } from '@/content/types';
import { cn } from '@/lib/utils';

import { BlurFade } from './blur-fade';

const ORDER = ['languages', 'frameworks', 'data', 'tools'];
const ITEMS = [...SKILLS].sort((a, b) => ORDER.indexOf(a.group) - ORDER.indexOf(b.group)).flatMap((g) => g.items);

interface SkillsProps {
  content: Content['skills'];
  selected: string | null;
  /** The previewed skill, or the selected one. */
  active: string | null;
  count: number;
  onPreview: (skill: string | null) => void;
  onSelect: (skill: string | null) => void;
}

export const Skills = ({ content, selected, active, count, onPreview, onSelect }: SkillsProps) => {
  const chips = useRef(new Map<string, HTMLButtonElement>());

  const status = active
    ? (count > 0 ? content.result : content.none).replace('{count}', String(count)).replace('{skill}', active)
    : content.hint;

  return (
    <section id="skills" className="mx-auto w-full max-w-4xl px-6 py-7">
      <BlurFade>
        <h2 className="text-xl font-bold">{content.title}</h2>
      </BlurFade>

      <div className="mt-1 flex h-11 items-center gap-3 sm:h-8">
        <p aria-live="polite" className="min-w-0 text-sm leading-5 text-muted-foreground">
          {status}
        </p>
        {selected && (
          <button
            type="button"
            onClick={() => {
              // The clear button unmounts, so focus moves back to the chip first.
              chips.current.get(selected)?.focus();
              onSelect(null);
            }}
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-lg border border-border px-2 text-xs font-medium transition-colors hover:bg-muted"
          >
            <X aria-hidden="true" className="size-3" />
            {content.clear}
          </button>
        )}
      </div>

      <BlurFade delay={0.08}>
        <ul className="mt-3 flex flex-wrap gap-2">
          {ITEMS.map((skill) => (
            <li key={skill}>
              <button
                type="button"
                ref={(el) => {
                  if (el) chips.current.set(skill, el);
                  else chips.current.delete(skill);
                }}
                aria-pressed={selected === skill}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') onPreview(skill);
                }}
                onPointerLeave={() => onPreview(null)}
                onClick={() => onSelect(selected === skill ? null : skill)}
                className={cn(
                  'h-8 rounded-xl border px-3 text-sm font-medium ring-2 transition-colors duration-200',
                  selected === skill
                    ? 'border-foreground bg-foreground text-background ring-ring/40'
                    : 'border-border bg-background ring-border/20 hover:border-ring hover:bg-muted',
                )}
              >
                {skill}
              </button>
            </li>
          ))}
        </ul>
      </BlurFade>
    </section>
  );
};
