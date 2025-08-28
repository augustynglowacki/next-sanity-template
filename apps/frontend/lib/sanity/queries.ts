// === Sanity Query Utilities ===
// Provides GROQ queries and typed fetchers for all main data (pages, models, settings)
// === Type Imports ===
import type { FooterData } from '@/components/modules/footer/footer.types';
import type { HeaderData } from '@/components/modules/header/header.types';
import type { PageData } from '@/types/page';
import type { SiteSettings } from '@/types/site-settings';
// === Fragment Imports ===
import { footerQuery, headerQuery, siteSettingsQuery } from './queries/collections/collections';
import { pageQueryFragment } from './queries/page-templates/page-templates';
// === Client Import ===
import { customSanityFetch } from './client';

// === Page Query ===
const pageQuery = `*[_type == "page" && slug.current == $slug][0]{
  ${pageQueryFragment}
}`;

// === Exported Functions ===
export async function getAllPageSlugs(): Promise<{ slug: string }[]> {
  const query = `*[_type == "page"].slug.current`;
  const slugs = await customSanityFetch<string[]>({ query });
  return slugs?.map((slug) => ({ slug })) || [];
}

export async function getFooterData(): Promise<FooterData | null> {
  return customSanityFetch<FooterData>({ query: footerQuery });
}

export async function getHeaderData(): Promise<HeaderData | null> {
  return customSanityFetch<HeaderData>({ query: headerQuery });
}

export async function getPageData(slug: string): Promise<PageData | null> {
  return customSanityFetch<PageData>({ query: pageQuery, params: { slug } });
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return customSanityFetch<SiteSettings>({ query: siteSettingsQuery });
}
