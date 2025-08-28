import { speakersSectionFragment } from './speakers-section.fragment';

export const speakersSection = `
  _type,
  isReusedContent,
  reusedContent-> { ${speakersSectionFragment} },
  !isReusedContent => { ${speakersSectionFragment} }
`;
