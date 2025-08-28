import { SparklesIcon } from '@sanity/icons';
import { heroFields } from './hero-section.schema';
import { createSectionProxy } from '../../../utils/create-section-proxy';
import { prepareModulePreview } from '../../../utils/prepare-module-preview';

export default createSectionProxy({
  name: 'heroModule',
  title: 'Hero',
  icon: SparklesIcon,
  fields: heroFields,
  referenceTo: 'hero',
  customPreview: {
    select: {
      content: 'reusedContent.title',
      title: 'title',
      isReusedContent: 'isReusedContent',
      reusedContent: 'reusedContent',
    },
    prepare: (props: any) => {
      const { content, title, isReusedContent, reusedContent } = props;
      const titleText =
        isReusedContent && content?.[0]?.children?.[0]?.text
          ? content[0].children[0].text
          : title?.[0]?.children?.[0]?.text;

      return {
        ...prepareModulePreview({
          title: titleText || '',
          moduleTitle: 'Hero',
          isReusedContent,
          reusedContent,
        }),
        media: SparklesIcon,
      };
    },
  },
});
