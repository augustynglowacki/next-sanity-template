'use client';

import React, { useEffect, useState } from 'react';
import { AccordionItem } from './components/accordion-item';
import type { AccordionItemProps, AccordionProps } from './accordion.types';
import styles from './accordion.module.css';

export function Accordion({
  items,
  defaultOpenIndex = -1,
  allOpenByDefault = false,
}: AccordionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>(
    allOpenByDefault ? items.map((_, i) => i) : defaultOpenIndex >= 0 ? [defaultOpenIndex] : []
  );

  // Force a re-render after mount to ensure content is measured
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpenIndices((prev) => [...prev]);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const enhancedItems: AccordionItemProps[] = items.map((item, index) => ({
    ...item,
    isOpen: openIndices.includes(index),
    onToggle: () => {
      setOpenIndices((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    },
  }));

  return (
    <ul className={styles.accordion}>
      {enhancedItems.map((item, index) => (
        <AccordionItem key={index} {...item} />
      ))}
    </ul>
  );
}
