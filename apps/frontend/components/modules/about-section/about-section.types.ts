import type { PortableTextBlock } from '@portabletext/types';
import type { BaseSection } from '@/types/base';
import type { IconComponent } from '@/types/icon';

export interface KeyTopic {
  description?: PortableTextBlock[];
  icon?: IconComponent;
}

export interface AboutSectionData extends BaseSection {
  _type: 'aboutModule';
  title?: PortableTextBlock[];
  description?: PortableTextBlock[];
  keyTopics?: KeyTopic[];
  targetAudience?: KeyTopic[];
  sectionId?: string;
}
