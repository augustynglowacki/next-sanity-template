import type { PropsWithChildren } from 'react';

export type RevealOnScrollVariant = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right';

export interface RevealOnScrollProps extends PropsWithChildren {
  /** Animation variant */
  variant?: RevealOnScrollVariant;
  /** Intersection observer threshold */
  threshold?: number;
  /** Animation delay in seconds */
  delay?: number;
  /** Disable animation on mobile */
  mobileDisabled?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Full height container */
  fullHeight?: boolean;
}
