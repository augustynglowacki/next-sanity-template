import React from 'react';
import { generateRichSnippet } from '@/lib/metadata/generate-page-metadata';
import { getFooterData, getSiteSettings } from '@/lib/sanity/queries';

export default async function RichSnippet() {
  const siteSettings = await getSiteSettings();
  const footer = await getFooterData();
  const siteTitle = siteSettings?.seo?.title || 'Website';
  const siteDescription = siteSettings?.seo?.description || '';
  const siteUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const ogImage = siteSettings?.seo?.ogImage?.asset as { url?: string } | undefined;
  const imageUrl = ogImage?.url;
  const socialLinks = footer?.socialLinks || [];
  const sameAs = socialLinks
    .filter((link) => link.platform !== 'email' && !link.url.startsWith('mailto:'))
    .map((link) => link.url)
    .filter(Boolean);

  const organization = siteSettings?.richSnippetOrganization;
  const publisher =
    organization && (organization.name || organization.url || organization.email)
      ? {
          '@type': 'Organization',
          ...(organization.name ? { name: organization.name } : {}),
          ...(organization.url ? { url: organization.url } : {}),
          ...(organization.email ? { email: organization.email } : {}),
          ...(sameAs.length ? { sameAs } : {}),
        }
      : undefined;

  const jsonLd = generateRichSnippet({
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    image: imageUrl,
    sameAs,
    publisher,
  });

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\u003c'),
      }}
    />
  );
}
