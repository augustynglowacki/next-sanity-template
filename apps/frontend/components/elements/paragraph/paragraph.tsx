import React from 'react';
import clsx from 'clsx';
import type { ParagraphProps, ParagraphSize } from './paragraph.types';
import styles from './paragraph.module.css';

export const Paragraph = <T extends ParagraphSize>({
  children,
  size,
  weight,
  color = 'gray-700',
  className,
  dangerouslySetInnerHTML,
  as = 'p',
}: ParagraphProps<T>) => {
  const Tag = as;
  return (
    <Tag
      data-size={size}
      data-weight={weight}
      data-color={color}
      dangerouslySetInnerHTML={dangerouslySetInnerHTML}
      className={clsx(styles.paragraph, className)}
    >
      {children}
    </Tag>
  );
};
