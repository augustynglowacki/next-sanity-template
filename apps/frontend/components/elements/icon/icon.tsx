'use client';

import React, { type FC, useEffect, useState } from 'react';
import clsx from 'clsx';
import { type AboveFoldIconName, aboveFoldIcons } from './above-the-fold-icons';
import type { IconProps } from './icon.types';
import { ICONS } from './icons';
import styles from './icon.module.css';

type DynamicImport = () => Promise<{ default: React.ComponentType<React.SVGProps<SVGSVGElement>> }>;

// Type guard to check if an icon name is in our above-fold collection
function isAboveFoldIcon(icon: string): icon is AboveFoldIconName {
  return icon in aboveFoldIcons;
}

export const Icon: FC<IconProps> = ({ icon, className, width, height, color = 'primary-dark' }) => {
  const [IconComponent, setIconComponent] = useState<React.ComponentType<
    React.SVGProps<SVGSVGElement>
  > | null>(null);

  useEffect(() => {
    if (isAboveFoldIcon(icon)) return;

    const loadIcon = async () => {
      try {
        const iconValue = ICONS[icon];
        if (!iconValue) return;

        if (typeof iconValue === 'function') {
          const result = await (iconValue as DynamicImport)();
          setIconComponent(() => result.default);
        } else {
          setIconComponent(() => iconValue);
        }
      } catch (error) {
        console.error('Error loading icon:', error);
      }
    };

    loadIcon();
  }, [icon]);

  // Check if the icon is in our above-fold collection
  if (isAboveFoldIcon(icon)) {
    const AboveFoldIcon = aboveFoldIcons[icon];
    return (
      <AboveFoldIcon
        width={width || 24}
        height={height || 24}
        className={clsx([styles[`color-${color}`], className])}
      />
    );
  }

  if (!IconComponent) return null;

  return (
    <IconComponent
      width={width || 24}
      height={height || 24}
      className={clsx([styles[`color-${color}`], className])}
    />
  );
};
