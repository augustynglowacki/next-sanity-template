import { CalendarIcon } from '@sanity/icons';
import { agendaFields } from './agenda-section.schema';
import { createSectionProxy } from '../../../utils/create-section-proxy';

export default createSectionProxy({
  name: 'agendaModule',
  title: 'Agenda',
  icon: CalendarIcon,
  fields: agendaFields,
  referenceTo: 'agenda',
});
