import type { CSSProperties } from 'react';
import type { aboveFoldIcons } from './above-the-fold-icons';

export type IconName = 'FacebookIcon' | 'LinkedInIcon' | 'MailIcon' | 'BookOpenIcon' | 'UsersIcon';

export interface IconProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'style' | 'className'> {
  /** Icon name - either a static icon name or a Hugeicons name */
  icon: IconName | keyof typeof aboveFoldIcons;
  /** Additional CSS styles */
  style?: CSSProperties;
  /** Additional CSS classes */
  className?: string;
  /** Custom width in pixels - overrides size preset */
  width?: string | number;
  /** Custom height in pixels - overrides size preset */
  height?: string | number;
  /** Whether to prioritize the icon loading */
  priority?: boolean;
  /** Custom color for the icon */
  color?: string;
}
