import {
  descriptionFragment,
  headlineFragment,
  linkFragment,
} from '../../shared-elements/shared-elements';

export const ctaSectionFragment = `
  title[] { ${headlineFragment} },
  description[] { ${descriptionFragment} },
  button { ${linkFragment} },
  note,
  sectionId
`;
