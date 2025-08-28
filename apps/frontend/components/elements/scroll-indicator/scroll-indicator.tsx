'use client';

import { useEffect, useState } from 'react';
import { Icon } from '@/components/elements/icon/icon';
import styles from './scroll-indicator.module.css';

export function ScrollIndicator() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY >= 20 && isVisible) {
        setIsExiting(true);
        // Wait for exit animation to complete before hiding
        setTimeout(() => setIsVisible(false), 300);
      } else if (scrollY < 20 && !isVisible) {
        setIsVisible(true);
        setIsExiting(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className={`${styles.scrollIndicator} ${isExiting ? styles.exiting : ''}`}>
      <div className={styles.scrollIndicatorInner}>
        <span className={styles.scrollText}>Scroll</span>
        <Icon icon="ChevronDownIcon" className={styles.scrollArrow} />
      </div>
    </div>
  );
}
