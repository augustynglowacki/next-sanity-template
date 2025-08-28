'use client';

import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import type { RevealOnScrollProps } from './reveal-on-scroll.types';
import styles from './reveal-on-scroll.module.css';

export const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  variant = 'fade-up',
  threshold = 0.2,
  delay = 0,
  mobileDisabled = true,
  className = '',
  fullHeight = false,
}) => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  useEffect(() => {
    if (!wrapperRef.current || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      {
        threshold,
      }
    );

    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, [threshold, prefersReducedMotion]);

  return (
    <div ref={wrapperRef} className={clsx(styles.wrapper, className)} data-full-height={fullHeight}>
      <div
        className={styles.container}
        data-variant={variant}
        data-revealed={isRevealed || prefersReducedMotion}
        data-mobile-disabled={mobileDisabled}
        data-full-height={fullHeight}
        style={{ transitionDelay: `${delay}s` }}
      >
        {children}
      </div>
    </div>
  );
};
