import type { MetadataRoute } from 'next';
import { getAllPageSlugs } from '@/lib/sanity/queries';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const pages = await getAllPageSlugs();

  const routes = pages.map(({ slug }) => ({
    url: `${baseUrl}/${slug === '/' ? '' : slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: slug === '/' ? 1 : 0.8,
  }));

  return routes;
}
