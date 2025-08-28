import { imageFragment } from '../../shared-elements/shared-elements';

export const logosSectionFragment = `
  hideSection,
  displayVariant,
  subline,
  showColorfulLogos,
  logos[] {
    name,
    logo { ${imageFragment} },
    height,
    href
  },
  sectionId
`;
