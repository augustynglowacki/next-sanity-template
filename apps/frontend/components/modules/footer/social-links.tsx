import React from 'react';
import { Icon } from '@/components/elements/icon/icon';
import { Link } from '@/components/elements/link/link';
import type { SocialLink } from './footer.types';
import styles from './footer.module.css';

const getIconName = (platform: SocialLink['platform']) => {
  switch (platform) {
    case 'email':
      return 'MailIcon';
    case 'facebook':
      return 'FacebookIcon';
    case 'linkedin':
      return 'LinkedInIcon';
  }
};

interface SocialLinksProps {
  links: SocialLink[];
}

export function SocialLinks({ links }: SocialLinksProps): React.ReactElement {
  return (
    <nav className={styles.socialNav}>
      {links.map((link) => (
        <Link
          key={link._key}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.socialLink}
          data-platform={link.platform}
          title={link.platform}
          aria-label={link.platform}
        >
          <Icon icon={getIconName(link.platform)} width="100%" height="100%" />
        </Link>
      ))}
    </nav>
  );
}
