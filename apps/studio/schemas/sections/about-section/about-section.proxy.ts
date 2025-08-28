import { InfoOutlineIcon } from '@sanity/icons';
import { aboutFields } from './about-section.schema';
import { createSectionProxy } from '../../../utils/create-section-proxy';

export default createSectionProxy({
  name: 'aboutModule',
  title: 'About',
  icon: InfoOutlineIcon,
  fields: aboutFields,
  referenceTo: 'about',
});
