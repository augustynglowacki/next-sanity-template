import { logosSectionFragment } from './logos-section.fragment';

export const logosSection = `
  _type,
  isReusedContent,
  reusedContent-> { ${logosSectionFragment} },
  !isReusedContent => { ${logosSectionFragment} }
`;
