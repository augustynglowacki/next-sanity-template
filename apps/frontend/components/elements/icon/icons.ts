import type { LucideIcon } from 'lucide-react';
import { BookOpen, Users } from 'lucide-react';
import type { IconName } from './icon.types';

type DynamicImport = () => Promise<{ default: React.ComponentType<React.SVGProps<SVGSVGElement>> }>;

const ICONS: Record<IconName, LucideIcon | DynamicImport> = {
  // // Custom icons
  // SmallLeafIcon: () => import('./custom-icons/small-leaf.svg'),
  // LargeLeafIcon: () => import('./custom-icons/large-leaf.svg'),
  // Social Media Icons
  FacebookIcon: () => import('./custom-icons/facebook-01-solid-standard.svg'),
  LinkedInIcon: () => import('./custom-icons/linkedin-01-solid-standard.svg'),
  MailIcon: () => import('./custom-icons/mail-01-stroke-standard.svg'),
  // Lucide Icons
  BookOpenIcon: BookOpen,
  UsersIcon: Users,
} as const;

export { ICONS };

export const isValidIcon = (icon: IconName): icon is IconName => {
  return typeof icon === 'string' && icon in ICONS;
};
