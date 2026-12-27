import type { Content } from '@/content/types';

import { SectionHeader } from './primitives';
import { ProfileCard } from './profile-card';

interface AboutProps {
  content: Content['about'];
  hasAvatar: boolean;
}

export const About = ({ content, hasAvatar }: AboutProps) => (
  <section id="about" className="py-12 md:py-16">
    <div className="mx-auto grid max-w-[1200px] gap-x-12 gap-y-8 px-6 md:px-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:px-16">
      <div className="min-w-0">
        <SectionHeader eyebrow={content.eyebrow} lead={content.lead} accent={content.accent} />
        <div className="mt-5 max-w-2xl space-y-3 text-sm leading-6 text-muted sm:text-base sm:leading-7">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
        <ProfileCard card={content.card} hasAvatar={hasAvatar} />
      </div>

      <div className="min-w-0">
        <dl className="grid gap-x-8 border-t border-stroke sm:grid-cols-2">
          {content.facts.map((fact) => (
            <div key={fact.label} className="border-b border-stroke py-3">
              <dt className="text-xs text-muted">{fact.label}</dt>
              <dd className="mt-1 text-sm">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 space-y-3">
          {content.stackGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-2 sm:flex-row sm:gap-4">
              <h3 className="shrink-0 text-xs text-muted sm:w-28 sm:pt-1.5">{group.label}</h3>
              <ul className="flex flex-wrap items-start gap-2 self-start">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-stroke bg-surface px-3 py-1 text-xs">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
