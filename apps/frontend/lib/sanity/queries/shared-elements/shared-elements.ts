// === Fragments for Sanity element fields ===
// Shared GROQ fragments for basic fields (description, headline, icon, image, link, etc.)
// Used in section/module fragments for consistent field selection

export const descriptionFragment = `
...,
markDefs[] {
  ...,
  _type == "link" => {
    href,
    label
  }
}
`;

export const headlineFragment = `
...,
markDefs[] {
  ...,
  _type == "highlight" => {
    _type,
    text
  }
}
`;

export const iconComponentFragment = `
  icon
`;

export const imageFragment = `
asset->{
  _ref,
  _id,
  url,
  metadata {
    dimensions {
      width,
      height,
      aspectRatio
    },
    lqip
  },
  altText,
  extension
}
`;

export const linkFragment = `
label,
href,
showArrow
`;

export const richSnippetOrganizationFragment = `
  name,
  url,
  email
`;

export const seoFragment = `
title,
description,
ogImage {
  ${imageFragment}
},
noindex
`;

export const speakerFragment = `
_type,
_id,
fullName,
speakerRole,
bio[] {
  ${descriptionFragment}
},
image {
  ${imageFragment}
}
`;

export const sectionStylesFragment = `
styles {
  removeTopSpacing,
  removeBottomSpacing
}
`;
