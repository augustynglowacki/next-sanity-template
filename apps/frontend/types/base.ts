import type { PortableTextBlock } from '@portabletext/types';
import type { ImageAssetType } from './image';
import type { LinkComponent } from './link';

export interface BaseSection {
  _type: string;
  _key?: string;
  sectionId?: string;
  styles?: SectionStyles;
}

export type ReusableContent<T> = T & {
  isReusedContent?: boolean;
  reusedContent?: T;
};

export interface BaseContent {
  title?: PortableTextBlock[];
  description?: PortableTextBlock[];
}

export type BaseImage = {
  asset: ImageAssetType;
};
export type BaseLink = LinkComponent;

export interface BaseLogo {
  name: string;
  logo: {
    asset: ImageAssetType;
  };
  height: number;
}

export interface SectionStyles {
  removeTopSpacing?: boolean;
  removeBottomSpacing?: boolean;
}
