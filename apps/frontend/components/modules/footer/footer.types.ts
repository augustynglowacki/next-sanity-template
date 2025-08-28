import type { BaseImage } from '@/types/base';

export interface FooterLink {
  _key: string;
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface SocialLink {
  _key: string;
  platform: 'email' | 'facebook' | 'linkedin';
  url: string;
}

export interface FooterData {
  logo?: BaseImage;
  copyright?: string;
  links?: FooterLink[];
  socialLinks?: SocialLink[];
}
