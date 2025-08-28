import {
  descriptionFragment,
  headlineFragment,
  speakerFragment,
} from '../../shared-elements/shared-elements';

export const speakersSectionFragment = `
  title[] { ${headlineFragment} },
  description[] { ${descriptionFragment} },
  "speakers": speakers[]-> {
    ${speakerFragment}
  },
  sectionId
`;
