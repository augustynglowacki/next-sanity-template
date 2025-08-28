import {
  aboutSection,
  agendaSection,
  ctaSection,
  heroSection,
  logosSection,
  speakersSection,
  twoColumnContentSection,
} from '../sections/sections';
import { seoFragment } from '../shared-elements/shared-elements';

// === Template Fragments ===
// GROQ fragment for the main page query, expanding all supported sections
// Used in pageQuery in queries.ts
export const pageQueryFragment = `
  title,
  slug,
  seo {
    ${seoFragment}
  },
  sections[] {
    _type,
    _key,
    _type == "heroModule" => {
      ${heroSection}
    },
    _type == "aboutModule" => {
      ${aboutSection}
    },
    _type == "agendaModule" => {
      ${agendaSection}
    },
    _type == "speakersModule" => {
      ${speakersSection}
    },
    _type == "twoColumnContentSectionModule" => {
      ${twoColumnContentSection}
    },
    _type == "ctaModule" => {
      ${ctaSection}
    },
    _type == "logosModule" => {
      ${logosSection}
    }
  }
`;
