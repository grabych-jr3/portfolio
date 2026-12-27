import { ImageResponse } from 'next/og';
import { getContent, isLocale } from '@/content';
import { SITE } from '@/content/site';
import { LOCALES } from '@/content/types';

export const alt = `${SITE.name}, Java Backend Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

const OpengraphImage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale } = await params;
  const { hero } = getContent(isLocale(locale) ? locale : 'en');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 96,
          background: '#ffffff',
          color: '#0a0a0a',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 112,
            height: 112,
            borderRadius: 28,
            background: '#171717',
            color: '#fafafa',
            fontSize: 48,
          }}
        >
          {SITE.initials}
        </div>
        <div style={{ display: 'flex', marginTop: 56, fontSize: 84, letterSpacing: -3 }}>{hero.greeting}</div>
        <div style={{ display: 'flex', marginTop: 20, fontSize: 40 }}>
          {SITE.name}, {hero.card.role}
        </div>
        <div style={{ display: 'flex', marginTop: 32, fontSize: 30, color: '#666666' }}>
          Kraków · Spring Boot · Apache Kafka
        </div>
      </div>
    ),
    size,
  );
};

export default OpengraphImage;
