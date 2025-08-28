import type { PortableTextBlock } from '@portabletext/types';
import type { HeadingProps, HeadingSize } from '../../elements/heading/heading.type';

export type HeadlineWithHighlightProps<T extends HeadingSize> = Omit<
  HeadingProps<T>,
  'children'
> & {
  value: PortableTextBlock[];
  highlightColor?:
    | 'primary'
    | 'primary-light'
    | 'secondary'
    | 'white'
    | 'highlight'
    | 'highlight-light'
    | 'highlight-dark';
};
