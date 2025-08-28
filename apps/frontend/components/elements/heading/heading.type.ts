import type { PropsWithChildren } from 'react';

export type HeadingSize = '3xl' | 'xxl' | 'xl' | 'l' | 'm' | 's' | 'xs' | 'xxs';

type WeightForSize = {
  '3xl': 'medium';
  xxl: 'medium';
  xl: 'medium';
  l: 'medium';
  m: 'medium';
  s: 'medium';
  xs: 'medium';
  xxs: 'medium';
};

export type HeadingProps<T extends HeadingSize> = PropsWithChildren<{
  className?: string;
  as: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';
  size: T;
  color?:
    | 'gray-600'
    | 'gray-700'
    | 'gray-800'
    | 'primary'
    | 'primary-dark'
    | 'primary-accent'
    | 'secondary'
    | 'secondary-dark'
    | 'secondary-darker'
    | 'secondary-darkest'
    | 'white'
    | 'primary-light'
    | 'highlight'
    | 'highlight-light'
    | 'highlight-dark';
  weight?: WeightForSize[T];
  centered?: boolean;
  dangerouslySetInnerHTML?: { __html: string };
}>;
