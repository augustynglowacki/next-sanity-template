'use client';

import type { FC } from 'react';
import React from 'react';
import clsx from 'clsx';
import { Icon } from '../icon/icon';
import { Link } from '../link/link';
import type { ButtonProps } from './button.types';
import styles from './button.module.css';

export const Button: FC<ButtonProps> = ({
  label,
  className,
  variant = 'primary',
  size = 'lg',
  disabled = false,
  fullWidth = false,
  href,
  onClick,
  showArrow = false,
  target = '_self',
  type = 'button',
  'aria-label': ariaLabel,
}) => {
  const content = (
    <div className={styles.buttonInner}>
      <span className={styles.buttonLabel}>{label}</span>
      {showArrow && <Icon icon="ArrowIcon" className={styles.buttonArrow} />}
    </div>
  );

  const accessibilityProps = {
    title: label,
    'aria-label': ariaLabel || label,
  };

  if (href) {
    return (
      <Link
        href={href}
        target={target}
        className={clsx(styles.button, className)}
        data-variant={variant}
        data-size={size}
        data-full-width={fullWidth}
        data-disabled={disabled}
        onClick={onClick}
        {...accessibilityProps}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={clsx(styles.button, className)}
      data-variant={variant}
      data-size={size}
      data-full-width={fullWidth}
      disabled={disabled}
      onClick={(e: React.MouseEvent) => {
        onClick?.(e);
      }}
      {...accessibilityProps}
    >
      {content}
    </button>
  );
};
