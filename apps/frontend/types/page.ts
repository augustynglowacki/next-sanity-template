import type { Section } from './sections';
import type { SEOFields } from './site-settings';

export interface PageData {
  title: string;
  seo: SEOFields;
  sections: Section[];
}
