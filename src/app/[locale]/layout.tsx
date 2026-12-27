import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { getContent, isLocale } from '@/content';
import { SITE } from '@/content/site';
import { LOCALES } from '@/content/types';
import { BASE_URL } from '@/lib/base-url';
import '../globals.css';

const geist = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-geist' });

const geistMono = Geist_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-geist-mono' });

interface Props {
  params: Promise<{ locale: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { title, description } = getContent(locale).meta;

  return {
    metadataBase: new URL(BASE_URL),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: '/en', pl: '/pl', 'x-default': '/en' },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: SITE.name,
      type: 'website',
      locale: locale === 'pl' ? 'pl_PL' : 'en_US',
    },
    twitter: { card: 'summary_large_image', title, description },
  };
};

const LocaleLayout = async ({ children, params }: Props & { children: ReactNode }) => {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
