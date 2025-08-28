import { agendaSectionFragment } from './agenda-section.fragment';

export const agendaSection = `
  _type,
  isReusedContent,
  reusedContent-> { ${agendaSectionFragment} },
  !isReusedContent => { ${agendaSectionFragment} }
`;
