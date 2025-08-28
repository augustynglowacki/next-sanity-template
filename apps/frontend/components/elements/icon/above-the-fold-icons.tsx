import React, { type FC } from 'react';

const ChevronDownIcon: FC<{
  width?: number | string;
  height?: number | string;
  className?: string;
}> = (props) => (
  <svg
    width={props.width || 10}
    height={props.height || 6}
    viewBox="0 0 10 6"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={props.className}
  >
    <path d="M1 1L5.25 5L9.5 1" stroke="currentColor" strokeWidth="1" />
  </svg>
);

const ArrowIcon: FC<{
  width?: number | string;
  height?: number | string;
  className?: string;
}> = (props) => (
  <svg
    width={props.width || 24}
    height={props.height || 25}
    viewBox="0 0 24 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={props.className}
  >
    <path
      d="M4 13.2323H20.2M20.2 13.2323L13.9 6.93228M20.2 13.2323L13.9 19.5323"
      stroke="currentColor"
      strokeWidth="2.16"
      strokeLinejoin="round"
    />
  </svg>
);

// Map of eagerly loaded icons used above the fold
export const aboveFoldIcons = {
  ChevronDownIcon,
  ArrowIcon,
} as const;

// Type for the available above-fold icon names
export type AboveFoldIconName = keyof typeof aboveFoldIcons;
