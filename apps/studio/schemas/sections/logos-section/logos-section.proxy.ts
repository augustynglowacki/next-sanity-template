import { ImageIcon } from '@sanity/icons';
import { logosFields } from './logos-section.schema';
import { createSectionProxy } from '../../../utils/create-section-proxy';
import { prepareModulePreview } from '../../../utils/prepare-module-preview';

export default createSectionProxy({
  name: 'logosModule',
  title: 'Logos',
  icon: ImageIcon,
  fields: logosFields,
  referenceTo: 'logos',
  customPreview: {
    select: {
      reusedSubline: 'reusedContent.subline',
      reusedHideSection: 'reusedContent.hideSection',
      subline: 'subline',
      hideSection: 'hideSection',
      isReusedContent: 'isReusedContent',
      reusedContent: 'reusedContent',
    },
    prepare: (props: any) => {
      const displaySubline = (props as any).isReusedContent
        ? (props as any).reusedSubline
        : (props as any).subline;
      const isHidden = (props as any).isReusedContent
        ? (props as any).reusedHideSection
        : (props as any).hideSection;
      const hiddenText = isHidden ? ' (Hidden)' : '';

      return {
        ...prepareModulePreview({
          title: displaySubline || '',
          moduleTitle: 'Logos',
          isReusedContent: (props as any).isReusedContent || false,
          reusedContent: (props as any).reusedContent,
          hiddenText,
        }),
        media: ImageIcon,
      };
    },
  },
});
