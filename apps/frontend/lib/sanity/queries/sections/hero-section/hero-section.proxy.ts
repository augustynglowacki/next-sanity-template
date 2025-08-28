import { heroSectionFragment } from './hero-section.fragment';

export const heroSection = `
  _type,
  isReusedContent,
  reusedContent-> { ${heroSectionFragment} },
  !isReusedContent => { ${heroSectionFragment} }
`;
