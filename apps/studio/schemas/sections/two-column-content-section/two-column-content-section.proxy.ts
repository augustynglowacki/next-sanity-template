import { ThLargeIcon } from '@sanity/icons';
import {
  twoColumnContentSectionFields,
  twoColumnContentSectionGroups,
} from './two-column-content-section.schema';
import { createSectionProxy } from '../../../utils/create-section-proxy';

export default createSectionProxy({
  name: 'twoColumnContentSectionModule',
  title: 'Two Column Content',
  icon: ThLargeIcon,
  fields: twoColumnContentSectionFields,
  groups: twoColumnContentSectionGroups,
  referenceTo: 'twoColumnContentSection',
});
