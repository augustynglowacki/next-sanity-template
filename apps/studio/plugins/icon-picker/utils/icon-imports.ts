import { BookOpen, Users } from 'lucide-react';
import type { IconName } from '../types/icon.types';
// SVGs are imported as URLs (strings), not React components
// import SmallLeafIcon from '../custom-icons/small-leaf.svg';
// import LargeLeafIcon from '../custom-icons/large-leaf.svg';
import FacebookIcon from '../custom-icons/facebook-01-solid-standard.svg';
import LinkedInIcon from '../custom-icons/linkedin-01-solid-standard.svg';
import MailIcon from '../custom-icons/mail-01-stroke-standard.svg';

export type { IconName };

export const CustomIcons = {
  // SmallLeafIcon,
  // LargeLeafIcon,
  FacebookIcon,
  LinkedInIcon,
  MailIcon,
};

// Lucide icons are React components
export const LucideIcons = {
  BookOpenIcon: BookOpen,
  UsersIcon: Users,
};