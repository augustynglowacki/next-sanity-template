import {
  descriptionFragment,
  headlineFragment,
  imageFragment,
  sectionStylesFragment,
} from '../../shared-elements/shared-elements';

export const twoColumnContentSectionFragment = `
  title[] { ${headlineFragment} },
  leftContent {
    description[] { ${descriptionFragment} },
    image { ${imageFragment} }
  },
  rightContent {
    description[] { ${descriptionFragment} },
    image { ${imageFragment} }
  },
  ${sectionStylesFragment},
  sectionId
`;
