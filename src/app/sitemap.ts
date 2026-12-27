import type { MetadataRoute } from 'next';
import { LOCALES } from '@/content/types';
import { BASE_URL } from '@/lib/base-url';

const sitemap = (): MetadataRoute.Sitemap =>
  LOCALES.map((locale) => ({
    url: `${BASE_URL}/${locale}`,
    alternates: { languages: { en: `${BASE_URL}/en`, pl: `${BASE_URL}/pl` } },
  }));

export default sitemap;
