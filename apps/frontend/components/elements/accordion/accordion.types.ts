import type { ReactNode } from 'react';
import type { PortableTextBlock } from '@portabletext/types';

export interface AccordionItemProps {
  title: string;
  content?: PortableTextBlock[];
  children?: ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
  anchorId?: string;
}

export interface AccordionProps {
  items: Omit<AccordionItemProps, 'isOpen' | 'onToggle'>[];
  defaultOpenIndex?: number;
  allOpenByDefault?: boolean;
}
