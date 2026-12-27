import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { About } from '@/components/about';
import { Contact } from '@/components/contact';
import { Hero } from '@/components/hero';
import { Marquee } from '@/components/marquee';
import { MotionProvider } from '@/components/motion-provider';
import { Navbar } from '@/components/navbar';
import { Work } from '@/components/work';
import { getContent, isLocale } from '@/content';
import { MAIN_STACK } from '@/content/shared';
import { SITE } from '@/content/site';
import { BASE_URL } from '@/lib/base-url';

const SKIP_LABEL = { en: 'Skip to content', pl: 'Przejdź do treści' };

const hasPublicFile = (name: string) => existsSync(join(process.cwd(), 'public', name));

const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    jobTitle: 'Java Backend Developer',
    email: `mailto:${SITE.email}`,
    url: `${BASE_URL}/${locale}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Kraków', addressCountry: 'PL' },
    knowsAbout: MAIN_STACK,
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
        className="sr-only rounded-full bg-accent px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100]"
      >
        {SKIP_LABEL[locale]}
      </a>
      <Navbar content={content.nav} locale={locale} />
      <main id="content" tabIndex={-1}>
        <Hero content={content.hero} />
        <Work content={content.work} />
        <Marquee items={MAIN_STACK} />
        <About content={content.about} hasAvatar={hasPublicFile('avatar.jpg')} />
      </main>
      <Contact content={content.contact} hasCv={hasPublicFile('cv.pdf')} />
    </MotionProvider>
  );
};

export default Page;
