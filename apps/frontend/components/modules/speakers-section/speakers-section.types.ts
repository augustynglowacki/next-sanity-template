import type { PortableTextBlock } from '@portabletext/types';
import type { BaseImage, BaseSection } from '@/types/base';

export interface SpeakerData {
  _id: string;
  fullName?: string;
  speakerRole?: string;
  bio?: PortableTextBlock[];
  image?: BaseImage;
}

export interface SpeakersSectionData extends BaseSection {
  _type: 'speakersModule';
  title?: PortableTextBlock[];
  description?: PortableTextBlock[];
  speakers?: SpeakerData[];
}
