import {
  descriptionFragment,
  headlineFragment,
  linkFragment,
} from '../../shared-elements/shared-elements';

export const heroSectionFragment = `
  title[] { ${headlineFragment} },
  subtitle,
  description[] { ${descriptionFragment} },
  ctaButton { ${linkFragment} },
  secondaryButton { ${linkFragment} },
  sectionId
`;
