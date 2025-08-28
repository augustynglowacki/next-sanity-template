import {
  descriptionFragment,
  headlineFragment,
  speakerFragment,
} from '../../shared-elements/shared-elements';

export const agendaSectionFragment = `
  title[] { ${headlineFragment} },
  description[] { ${descriptionFragment} },
  days[] {
    day,
    date,
    sessions[] {
      title,
      subsessions[] {
        time,
        title,
        description[] { ${descriptionFragment} },
        "speakers": speakers[]-> {
          ${speakerFragment}
        }
      }
    }
  },
  sectionId
`;
