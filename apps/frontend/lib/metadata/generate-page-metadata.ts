import type { Metadata, ResolvingMetadata } from 'next';
import { getSiteSettings } from '@/lib/sanity/queries';
import type { PageData } from '@/types/page';

interface SanityImageAsset {
  _type: 'sanity.imageAsset';
  url: string;
  metadata: {
    dimensions: {
      width: number;
      height: number;
    };
  };
}

export async function generateLayoutMetadata(): Promise<Metadata> {
  const siteSettings = await getSiteSettings();
  const siteTitle = siteSettings?.seo?.title;
  const ogImage = siteSettings?.seo?.ogImage?.asset as SanityImageAsset | undefined;

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
    title: siteTitle
      ? {
          default: siteTitle,
          template: `%s | ${siteTitle}`,
        }
      : undefined,
    description: siteSettings?.seo?.description,
    openGraph: {
      title: siteTitle,
      description: siteSettings?.seo?.description,
      images: ogImage
        ? [
            {
              url: ogImage.url,
              width: ogImage.metadata?.dimensions?.width,
              height: ogImage.metadata?.dimensions?.height,
              alt: siteTitle,
            },
          ]
        : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: siteTitle,
      description: siteSettings?.seo?.description,
      images: ogImage ? [ogImage.url] : undefined,
    },
  };
}

export async function generatePageMetadata(
  page: PageData | null,
  parent: ResolvingMetadata
): Promise<Metadata> {
  if (!page) return {};

  const { seo, title } = page;
  const ogImage = seo?.ogImage?.asset as SanityImageAsset | undefined;
  const pageTitle = seo?.title ?? title;
  const parentMetadata = await parent;

  return {
    title: pageTitle,
    description: seo?.description ?? parentMetadata.description,
    openGraph: {
      title: pageTitle,
      description: seo?.description ?? parentMetadata.openGraph?.description,
      images: ogImage
        ? [
            {
              url: ogImage.url,
              width: ogImage.metadata?.dimensions?.width,
              height: ogImage.metadata?.dimensions?.height,
            },
          ]
        : parentMetadata.openGraph?.images,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: seo?.description ?? parentMetadata.description ?? undefined,
      images: ogImage ? [ogImage.url] : undefined,
    },
    robots: seo?.noindex ? 'noindex' : 'index, follow',
  };
}

export function generateRichSnippet({
  title,
  description,
  url,
  image,
  sameAs,
  publisher,
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  sameAs?: string[];
  publisher?: object;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url,
    name: title,
    description,
    ...(image ? { image } : {}),
    ...(sameAs && sameAs.length ? { sameAs } : {}),
    ...(publisher ? { publisher } : {}),
  };
}
