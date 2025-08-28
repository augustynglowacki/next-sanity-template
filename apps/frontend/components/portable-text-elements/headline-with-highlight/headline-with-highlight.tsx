import React from 'react';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { Heading } from '../../elements/heading/heading';
import type { HeadingSize } from '../../elements/heading/heading.type';
import type { HeadlineWithHighlightProps } from './headline-with-highlight.types';

const getHighlightColor = (
  color?:
    | 'primary'
    | 'primary-light'
    | 'secondary'
    | 'white'
    | 'highlight'
    | 'highlight-light'
    | 'highlight-dark'
) => {
  switch (color) {
    case 'white':
      return 'text-white';
    case 'highlight':
      return 'text-highlight';
    case 'highlight-light':
      return 'text-highlight-light';
    case 'highlight-dark':
      return 'text-highlight-dark';
    default:
      return 'text-primary-accent';
  }
};

export function HeadlineWithHighlight<T extends HeadingSize>({
  value,
  highlightColor,
  ...headingProps
}: HeadlineWithHighlightProps<T>) {
  const components: PortableTextComponents = {
    marks: {
      highlight: ({ children }: { children: React.ReactNode }) => (
        <span className={getHighlightColor(highlightColor)}>{children}</span>
      ),
    },
    block: {
      normal: ({ children }) => <span className="m-0 block whitespace-pre-line">{children}</span>,
    },
  };

  return (
    <Heading {...headingProps}>
      <PortableText value={value} components={components} />
    </Heading>
  );
}
