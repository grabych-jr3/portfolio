import { ImageResponse } from 'next/og';
import { SITE } from '@/content/site';

export const alt = `${SITE.name}, Java Backend Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const OpengraphImage = () =>
  new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 96,
          background: '#080b0d',
          color: '#eef3f5',
        }}
      >
        <div style={{ display: 'flex', width: 120, height: 6, background: '#8fd0e3' }} />
        <div style={{ display: 'flex', marginTop: 48, fontSize: 84 }}>{SITE.name}</div>
        <div style={{ display: 'flex', marginTop: 16, fontSize: 44, color: '#8fd0e3' }}>
          Java Backend Developer
        </div>
        <div style={{ display: 'flex', marginTop: 40, fontSize: 30, color: '#93a1a9' }}>
          Kraków · Spring Boot · Apache Kafka
        </div>
      </div>
    ),
    size,
  );

export default OpengraphImage;
