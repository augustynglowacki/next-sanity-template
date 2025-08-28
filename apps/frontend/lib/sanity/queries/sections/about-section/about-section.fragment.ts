import {
  descriptionFragment,
  headlineFragment,
  iconComponentFragment,
} from '../../shared-elements/shared-elements';

export const aboutSectionFragment = `
  title[] { ${headlineFragment} },
  description[] { ${descriptionFragment} },
  keyTopics[] {
    description[] { ${descriptionFragment} },
    icon { ${iconComponentFragment} }
  },
  targetAudience[] {
    description[] { ${descriptionFragment} },
    icon { ${iconComponentFragment} }
  },
  sectionId
`;
