import type { PropsWithChildren } from 'react';

export type ParagraphSize = 'xxl' | 'xl' | 'l' | 'm' | 's';

type WeightForSize = {
  xxl: 'regular' | 'semibold';
  xl: 'medium';
  l: 'medium' | 'regular';
  m: 'medium' | 'regular';
  s: 'medium' | 'regular';
};

export type ParagraphProps<T extends ParagraphSize> = PropsWithChildren<{
  /**
   * Additional classes to apply to the paragraph.
   * Note: mt-0 and mb-0 classes are applied by default for CSS reset.
   * To override margins, use mt-{size} and mb-{size} separately (my-{size} won't work unless !my- is used)
   */
  className?: string;
  size: T;
  weight?: WeightForSize[T];
  color?:
    | 'gray-600'
    | 'gray-700'
    | 'gray-800'
    | 'primary'
    | 'secondary'
    | 'secondary-dark'
    | 'white'
    | 'secondary-darker'
    | 'primary-light';
  as?: 'p' | 'span' | 'div' | 'li' | 'time' | 'label';
  dangerouslySetInnerHTML?: { __html: string };
}>;
