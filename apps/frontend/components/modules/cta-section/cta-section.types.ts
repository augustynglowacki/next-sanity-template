import type { PortableTextBlock } from '@portabletext/types';
import type { BaseSection } from '@/types/base';
import type { LinkComponent } from '@/types/link';

export interface CTASectionData extends BaseSection {
  _type: 'ctaModule';
  title?: PortableTextBlock[];
  description?: PortableTextBlock[];
  button?: LinkComponent;
  note?: string;
}
