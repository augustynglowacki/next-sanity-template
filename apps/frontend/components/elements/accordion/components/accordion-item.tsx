'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Description } from '../../../portable-text-elements/description/description';
import { Heading } from '../../heading/heading';
import { Icon } from '../../icon/icon';
import type { AccordionItemProps } from '../accordion.types';
import styles from '../accordion.module.css';

export function AccordionItem({
  title,
  content,
  children,
  isOpen,
  onToggle,
  anchorId,
}: AccordionItemProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!contentRef.current) return;

    const updateHeight = () => {
      const content = contentRef.current;
      if (!content) return;

      if (isOpen) {
        content.style.height = 'auto';
        const fullHeight = content.scrollHeight;
        content.style.height = `${fullHeight}px`;
        setHeight(fullHeight);
        setIsVisible(true);
      } else {
        setHeight(0);
        setIsVisible(false);
      }
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(contentRef.current);

    return () => resizeObserver.disconnect();
  }, [isOpen]);

  return (
    <li className={styles.item} data-is-open={isOpen}>
      <button
        id={anchorId}
        className={styles.trigger}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggle?.();
          }
        }}
        aria-expanded={isOpen}
        aria-controls={`content-${anchorId}`}
        aria-label={`${title} - ${isOpen ? 'Click to close' : 'Click to open'}`}
      >
        <Heading as="h3" size="xs" color="primary" className={styles.title}>
          {title}
        </Heading>
        <Icon icon="ChevronDownIcon" className={styles.icon} />
      </button>
      <div
        ref={contentRef}
        id={`content-${anchorId}`}
        className={styles.content}
        style={{ height: `${height}px` }}
        data-is-open={isOpen}
        data-is-visible={isVisible}
      >
        {children ? (
          <div>{children}</div>
        ) : (
          <>
            <div className={styles.hideTablet}>
              <Description value={content ?? []} size="xl" color="primary" weight="medium" />
            </div>
            <div className={styles.showTablet}>
              <Description value={content ?? []} size="s" color="primary" weight="medium" />
            </div>
          </>
        )}
      </div>
    </li>
  );
}
