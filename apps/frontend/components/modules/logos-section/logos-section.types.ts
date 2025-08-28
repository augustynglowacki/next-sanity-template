import type { BaseImage, BaseSection } from '@/types/base';

export interface Logo {
  name?: string;
  logo?: BaseImage;
  height?: number;
  href?: string;
}

export interface LogosSectionData extends BaseSection {
  _type: 'logosModule';
  subline?: string;
  logos?: Logo[];
  displayVariant?: 'single-column' | 'double-column';
  hideSection?: boolean;
  showColorfulLogos?: boolean;
}
