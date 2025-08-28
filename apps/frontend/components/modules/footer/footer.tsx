import React from 'react';
import { Image } from '@/components/elements/image/image';
import { Link } from '@/components/elements/link/link';
import { getFooterData } from '@/lib/sanity/queries';
import type { FooterLink } from './footer.types';
import { SocialLinks } from './social-links';
import styles from './footer.module.css';

export async function Footer(): Promise<React.ReactElement> {
  const data = await getFooterData();
  if (!data) return <></>;
  const hasDesktopColumn = data.links?.length && data.links.length > 4;
  return (
    <footer className={styles.footer}>
      <div className={styles.container} data-desktop-column={hasDesktopColumn ? 'true' : 'false'}>
        <figure
          className={styles.imageWrapper}
          style={{
            aspectRatio: data.logo?.asset?.metadata?.dimensions?.aspectRatio,
          }}
        >
          {data.logo && (
            <Image
              src={data.logo}
              alt={data.logo.asset.altText || 'Logo'}
              fill
              sizes="400px"
              className={styles.image}
            />
          )}
        </figure>
        <div className={styles.rightColumn}>
          {data.links?.length && (
            <nav className={styles.nav}>
              {data.links.map((link: FooterLink) => {
                if (!link?.href) return null;
                return (
                  <Link
                    key={link._key}
                    title={link.label}
                    aria-label={link.label}
                    href={link.href}
                    className={styles.navLink}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          )}
          {data.socialLinks?.length && <SocialLinks links={data.socialLinks} />}
          {data.copyright && <p className={styles.copyright}>{data.copyright}</p>}

          <a
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Website developed by Augustyn Głowacki"
            title="Website developed by Augustyn Głowacki"
            href="https://www.augustynglowacki.com/"
            className={styles.developedBy}
          >
            <p>Website developed by Augustyn Głowacki</p>
          </a>
        </div>
      </div>
    </footer>
  );
}
