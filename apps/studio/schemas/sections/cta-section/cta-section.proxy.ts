import { RocketIcon } from '@sanity/icons';
import { ctaFields } from './cta-section.schema';
import { createSectionProxy } from '../../../utils/create-section-proxy';

export default createSectionProxy({
  name: 'ctaModule',
  title: 'CTA',
  icon: RocketIcon,
  fields: ctaFields,
  referenceTo: 'cta',
});
