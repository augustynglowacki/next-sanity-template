import {
  imageFragment,
  linkFragment,
  richSnippetOrganizationFragment,
  seoFragment,
} from '../shared-elements/shared-elements';

// === Layout Fragments ===
// GROQ fragments for layout-level data (footer, header, site settings)
// Used in main queries to fetch shared layout data

// Footer fragment
export const footerQuery = `*[_type == "footer" && _id == "footer"][0]{
  copyright,
  logo {
    ${imageFragment}
  },
  links[] {
    _key,
    ${linkFragment},
    isExternal
  },
  socialLinks[] {
    _key,
    platform,
    url
  }
}`;

// Header fragment
export const headerQuery = `*[_type == "header" && _id == "header"][0]{
  banner {
    content,
    button {
      ${linkFragment}
    },
    showBanner
  },
  logo {
    ${imageFragment}
  },
  links[] {
    _key,
    ${linkFragment},
    isExternal
  },
  ctaButton {
    ${linkFragment}
  }
}`;

// Site settings fragment for SEO and organization rich snippet
export const siteSettingsQuery = `*[_type == "siteSettings" && _id == "siteSettings"][0]{
  seo {
    ${seoFragment}
  },
  richSnippetOrganization {
    ${richSnippetOrganizationFragment}
  }
}`;
