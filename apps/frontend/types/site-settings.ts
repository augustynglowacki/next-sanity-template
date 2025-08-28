import type { SanityImageObject } from '@sanity/image-url/lib/types/types';

/**
 * Organization data for use in JSON-LD rich snippets (structured data for SEO).
 * This is referenced from site settings and used only for publisher in structured data.
 */
export interface RichSnippetOrganizationData {
  name?: string;
  url?: string;
  email?: string;
}

export interface SEOFields {
  title?: string;
  description?: string;
  ogImage?: SanityImageObject;
  noindex?: boolean;
}

export interface SiteSettings {
  seo?: SEOFields;
  richSnippetOrganization?: RichSnippetOrganizationData;
}
