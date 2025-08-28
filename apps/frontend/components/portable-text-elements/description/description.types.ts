import type { PortableTextBlock, PortableTextMarkDefinition } from '@portabletext/types';
import type { ParagraphProps, ParagraphSize } from '../../elements/paragraph/paragraph.types';

interface LinkMarkDefinition extends PortableTextMarkDefinition {
  _type: 'link';
  href?: string;
  label?: string;
}

type DescriptionMarkDefinition = PortableTextMarkDefinition | LinkMarkDefinition;

export type DescriptionBlock = PortableTextBlock;

export type DescriptionProps<T extends ParagraphSize> = Omit<
  ParagraphProps<T>,
  'children' | 'dangerouslySetInnerHTML'
> & {
  value: PortableTextBlock<DescriptionMarkDefinition>[];
  linkClassName?: string;
};
