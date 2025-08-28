import { twoColumnContentSectionFragment } from './two-column-content-section.fragment';

export const twoColumnContentSection = `
  _type,
  isReusedContent,
  reusedContent-> { ${twoColumnContentSectionFragment} },
  !isReusedContent => { ${twoColumnContentSectionFragment} }
`;
