import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { About } from '@/components/about';
import { Contact } from '@/components/contact';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { MotionProvider } from '@/components/motion-provider';
import { Showcase } from '@/components/showcase';
import { getContent, isLocale } from '@/content';
import { SKILLS } from '@/content/shared';
import { SITE } from '@/content/site';
import { BASE_URL } from '@/lib/base-url';

const hasPublicFile = (name: string) => existsSync(join(process.cwd(), 'public', name));

const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    jobTitle: 'Software Engineer',
    email: `mailto:${SITE.email}`,
    url: `${BASE_URL}/${locale}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Kraków', addressCountry: 'PL' },
    knowsAbout: SKILLS.flatMap((group) => group.items),
    sameAs: [SITE.github, SITE.gitlab, SITE.linkedin],
  };

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
      />
      <a
        href="#content"
        className="sr-only rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]"
      >
        {content.nav.skip}
      </a>
      <Header content={content.nav} locale={locale} />
      <main id="content" tabIndex={-1}>
        <Hero content={content.hero} hasAvatar={hasPublicFile('avatar.jpg')} hasCv={hasPublicFile('cv.pdf')} />
        <About content={content.about} />
        <Showcase skills={content.skills} work={content.work} />
        <Contact
          content={content.contact}
          copy={content.hero.copy}
          copied={content.hero.copied}
          cv={hasPublicFile('cv.pdf') ? content.hero.cv : null}
        />
      </main>
    </MotionProvider>
  );
};

export default Page;
