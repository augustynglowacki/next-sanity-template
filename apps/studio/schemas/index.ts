// Shared elements
import descriptionComponent from './shared-elements/description-component';
import headlineWithHighlightComponent from './shared-elements/headline-with-highlight-component';
import iconComponent from './shared-elements/icon-component';
import linkComponent from './shared-elements/link-component';
import richSnippetOrganization from './shared-elements/rich-snippet-organization';
import sectionId from './shared-elements/section-id';
import sectionStyles from './shared-elements/section-styles';
import seoFields from './shared-elements/seo-fields';
import urlField from './shared-elements/url-field';

// Collections (shared content documents)
import footer from './collections/footer';
import header from './collections/header';
import siteSettings from './collections/site-settings';
import speaker from './collections/speaker';

// Sections (models + proxies)
import hero from './sections/hero-section/hero-section.proxy';
import about from './sections/about-section/about-section.proxy';
import cta from './sections/cta-section/cta-section.proxy';
import logos from './sections/logos-section/logos-section.proxy';
import speakers from './sections/speakers-section/speakers-section.proxy';
import twoColumnContentSection from './sections/two-column-content-section/two-column-content-section.proxy';
import agenda from './sections/agenda-section/agenda-section.proxy';
import heroFragment from './sections/hero-section/hero-section.schema';
import aboutFragment from './sections/about-section/about-section.schema';
import ctaFragment from './sections/cta-section/cta-section.schema';
import logosFragment from './sections/logos-section/logos-section.schema';
import speakersFragment from './sections/speakers-section/speakers-section.schema';
import twoColumnContentSectionFragment from './sections/two-column-content-section/two-column-content-section.schema';
import agendaFragment from './sections/agenda-section/agenda-section.schema';

// Page templates
import page from './page-templates/page';

export const schemaTypes = [
  // shared elements
  descriptionComponent,
  headlineWithHighlightComponent,
  iconComponent,
  linkComponent,
  richSnippetOrganization,
  sectionId,
  sectionStyles,
  seoFields,
  urlField,

  // collections
  footer,
  header,
  siteSettings,
  speaker,

  // sections (section proxies)
  hero,
  about,
  cta,
  logos,
  speakers,
  twoColumnContentSection,
  agenda,

  // section fragments
  heroFragment,
  aboutFragment,
  ctaFragment,
  logosFragment,
  speakersFragment,
  twoColumnContentSectionFragment,
  agendaFragment,

  // page templates
  page,
];
