import React from 'react';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { Icon } from '@/components/elements/icon/icon';
import { Link } from '../../elements/link/link';
import { Paragraph } from '../../elements/paragraph/paragraph';
import type { ParagraphSize } from '../../elements/paragraph/paragraph.types';
import type { DescriptionProps } from './description.types';
import styles from './description.module.css';

export function Description<T extends ParagraphSize>({
  value,
  linkClassName,
  ...paragraphProps
}: DescriptionProps<T>) {
  const components: PortableTextComponents = {
    marks: {
      strong: ({ children }: { children: React.ReactNode }) => (
        <strong className="font-semibold">{children}</strong>
      ),
      link: ({ children, value }) => {
        const { href, label } = value;
        return (
          <Link href={href} label={label} className={`${styles.link} ${linkClassName || ''}`}>
            {children}
          </Link>
        );
      },
    },
    block: {
      normal: ({ children }) => (
        <Paragraph className={styles.text} {...paragraphProps}>
          {children}
        </Paragraph>
      ),
    },
    list: {
      bullet: ({ children }) => <ul className={styles.list}>{children}</ul>,
    },
    listItem: {
      bullet: ({ children }) => (
        <li className={styles.listItem}>
          <div className={styles.listIcon}>
            <Icon icon="ArrowIcon" width="100%" height="100%" />
          </div>
          <Paragraph {...paragraphProps}>{children}</Paragraph>
        </li>
      ),
    },
  };

  return <PortableText value={value} components={components} />;
}
