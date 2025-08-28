import { UsersIcon } from '@sanity/icons';
import { speakersFields } from './speakers-section.schema';
import { createSectionProxy } from '../../../utils/create-section-proxy';

export default createSectionProxy({
  name: 'speakersModule',
  title: 'Speakers',
  icon: UsersIcon,
  fields: speakersFields,
  referenceTo: 'speakers',
});
