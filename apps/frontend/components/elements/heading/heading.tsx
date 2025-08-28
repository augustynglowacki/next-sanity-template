import React from 'react';
import clsx from 'clsx';
import type { HeadingProps, HeadingSize } from './heading.type';
import styles from './heading.module.css';

export const Heading = <T extends HeadingSize>({
  as: Tag,
  size,
  children,
  className,
  weight,
  centered,
  color = 'gray-800',
  dangerouslySetInnerHTML,
}: HeadingProps<T>) => {
  return (
    <Tag
      data-weight={weight}
      data-size={size}
      data-centered={centered}
      data-color={color}
      dangerouslySetInnerHTML={dangerouslySetInnerHTML}
      className={clsx(styles.heading, className)}
    >
      {children}
    </Tag>
  );
};
