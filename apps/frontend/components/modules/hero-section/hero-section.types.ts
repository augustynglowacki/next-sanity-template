import type { PortableTextBlock } from '@portabletext/types';
import type { BaseSection } from '@/types/base';
import type { LinkComponent } from '@/types/link';

export interface HeroSectionData extends BaseSection {
  _type: 'heroModule';
  title?: PortableTextBlock[];
  subtitle?: string;
  description?: PortableTextBlock[];
  ctaButton?: LinkComponent;
  secondaryButton?: LinkComponent;
  mobileAnimationsDisabled?: boolean;
}
