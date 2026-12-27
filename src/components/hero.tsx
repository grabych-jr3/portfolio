import { FileText } from 'lucide-react';

import type { Content } from '@/content/types';

import { FlickeringGrid } from './flickering-grid';
import { ButtonLink, CopyEmailButton } from './primitives';
import { ProfileCard } from './profile-card';

interface HeroProps {
  content: Content['hero'];
  hasAvatar: boolean;
  hasCv: boolean;
}

// Only the position animates, so the text is visible from the first paint.
const ENTER = 'transition-[translate] duration-700 ease-out starting:translate-y-3';

export const Hero = ({ content, hasAvatar, hasCv }: HeroProps) => (
  <section id="home" className="relative">
    <FlickeringGrid className="absolute inset-x-0 top-0 h-[120px] mask-b-from-20% text-muted-foreground" />

    <div className="relative mx-auto grid w-full max-w-4xl items-center gap-8 px-6 pt-28 pb-7 md:grid-cols-[minmax(0,1fr)_300px] md:gap-12">
      <div className="min-w-0">
        <h1 className="text-5xl font-semibold tracking-tighter text-balance lg:text-6xl">{content.greeting}</h1>
        <div className={ENTER}>
          <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">{content.lead}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {hasCv ? (
              <ButtonLink href="/cv.pdf" target="_blank" rel="noreferrer">
                <FileText aria-hidden="true" className="size-4" />
                {content.cv}
              </ButtonLink>
            ) : null}
            <CopyEmailButton copy={content.copy} copied={content.copied} />
          </div>
        </div>
      </div>

      <div className={`mx-auto w-full max-w-[300px] delay-100 ${ENTER}`}>
        <ProfileCard card={content.card} hasAvatar={hasAvatar} />
      </div>
    </div>
  </section>
);
