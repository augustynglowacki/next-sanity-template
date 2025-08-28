import { aboutSectionFragment } from './about-section.fragment';

export const aboutSection = `
  _type,
  isReusedContent,
  reusedContent-> { ${aboutSectionFragment} },
  !isReusedContent => { ${aboutSectionFragment} }
`;
