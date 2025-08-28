import type { BaseImage } from '@/types/base';
import type { LinkComponent } from '@/types/link';

export interface HeaderLink extends LinkComponent {
  _key: string;
  openInNewTab?: boolean;
}

export interface HeaderData {
  banner?: {
    content: string;
    button?: LinkComponent;
    showBanner?: boolean;
  };
  logo?: BaseImage;
  links?: HeaderLink[];
  navigation?: HeaderLink[];
  ctaButton?: LinkComponent;
  mobileAnimationsDisabled?: boolean;
}
