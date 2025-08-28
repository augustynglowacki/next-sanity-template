import { ctaSectionFragment } from './cta-section.fragment';

export const ctaSection = `
  _type,
  isReusedContent,
  reusedContent-> { ${ctaSectionFragment} },
  !isReusedContent => { ${ctaSectionFragment} }
`;
