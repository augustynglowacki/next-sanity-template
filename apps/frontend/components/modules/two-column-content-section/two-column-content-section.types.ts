import type { PortableTextBlock } from '@portabletext/types';
import type { BaseSection, SectionStyles } from '@/types/base';
import type { BaseImage } from '@/types/base';

export interface ContentColumn {
  description?: PortableTextBlock[];
  image?: BaseImage;
}

export interface TwoColumnContentSectionData extends BaseSection {
  _type: 'twoColumnContentSectionModule';
  title?: PortableTextBlock[];
  leftContent?: ContentColumn;
  rightContent?: ContentColumn;
  styles?: SectionStyles;
}
