import type { LinkProps as NextLinkProps } from 'next/link';

export type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof NextLinkProps> &
  NextLinkProps & {
    children?: React.ReactNode | undefined;
    label?: string;
    href?: string | URL;
    onClick?: (e?: React.MouseEvent) => void;
    prefetch?: boolean;
  } & React.RefAttributes<HTMLAnchorElement>;
