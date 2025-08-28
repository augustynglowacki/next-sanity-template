'use client';

import type { FC } from 'react';
import React from 'react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { deobfuscateEmail, obfuscateEmail } from '@/lib/utils/email-obfuscation';
import type { LinkProps } from './link.types';

export const Link: FC<LinkProps> = ({
  href,
  label,
  children,
  onClick,
  'aria-label': ariaLabel,
  className,
  prefetch = true,
  ...props
}) => {
  const pathname = usePathname();
  const isExternalLink =
    href.toString().startsWith('http') ||
    href.toString().startsWith('mailto:') ||
    href.toString().startsWith('tel:');
  const isHashLink = href.toString().startsWith('#');
  const isMailtoLink = href.toString().startsWith('mailto:');
  const content = children || label;
  const accessibilityProps = {
    title: label,
    'aria-label': ariaLabel || label,
  };

  const hrefString = href.toString();
  // Handle hash links by appending to current path
  const normalizedHref = isHashLink
    ? `${pathname}${hrefString}`
    : !isExternalLink && !hrefString.startsWith('/')
      ? `/${hrefString}`
      : hrefString;

  // Email obfuscation for mailto links
  if (isMailtoLink) {
    const email = href.toString().replace('mailto:', '');
    const [user, domain] = email.split('@');
    const [domainName, ...tldParts] = (domain || '').split('.');
    const tld = tldParts.join('.') || '';
    const obfuscated = obfuscateEmail(email);
    const [hydrated, setHydrated] = React.useState(false);
    const [realHref, setRealHref] = React.useState<string | null>(null);

    React.useEffect(() => {
      setHydrated(true);
      setRealHref(`mailto:${deobfuscateEmail(user, domainName, tld)}`);
    }, [user, domainName, tld]);

    if (!hydrated) {
      return (
        <span className={className} aria-label={ariaLabel || label} title={label} {...props}>
          {content || obfuscated}
        </span>
      );
    }
    return (
      <a
        href={realHref || undefined}
        onClick={(e: React.MouseEvent) => {
          onClick?.(e);
        }}
        {...accessibilityProps}
        {...props}
        className={className}
      >
        {content || `${user}@${domainName}${tld ? `.${tld}` : ''}`}
      </a>
    );
  }

  if (isExternalLink) {
    return (
      <a
        href={href.toString()}
        rel="noopener noreferrer"
        onClick={(e: React.MouseEvent) => {
          onClick?.(e);
        }}
        {...accessibilityProps}
        {...props}
        target="_blank"
        className={className}
      >
        {content}
      </a>
    );
  }

  return (
    <NextLink
      href={normalizedHref}
      prefetch={prefetch}
      {...accessibilityProps}
      {...props}
      onClick={(e: React.MouseEvent) => {
        onClick?.(e);
      }}
      className={className}
    >
      {content}
    </NextLink>
  );
};
