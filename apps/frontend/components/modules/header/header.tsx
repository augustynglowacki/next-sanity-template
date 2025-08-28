import React from 'react';
import clsx from 'clsx';
import Link from 'next/link';
import { Button } from '@/components/elements/button/button';
import { Image } from '@/components/elements/image/image';
import { RevealOnScroll } from '@/components/elements/reveal-on-scroll/reveal-on-scroll';
import { getHeaderData } from '@/lib/sanity/queries';
import { Banner } from './banner';
import type { HeaderLink } from './header.types';
import styles from './header.module.css';

export async function Header(): Promise<React.ReactElement> {
  const data = await getHeaderData();
  if (!data) return <></>;

  const mobileAnimationsDisabled = data.mobileAnimationsDisabled ?? true;

  return (
    <>
      <Banner
        content={data.banner?.content || ''}
        button={data.banner?.button}
        showBanner={data.banner?.showBanner}
        mobileAnimationsDisabled={mobileAnimationsDisabled}
      />
      <header className={styles.header}>
        <div className={styles.container}>
          <RevealOnScroll variant="fade-down" delay={0} mobileDisabled={mobileAnimationsDisabled}>
            <div className={styles.logoWrapper}>
              <Link
                href="/"
                title="Logo Link"
                aria-label="Go to the home page"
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
                    priority
                    sizes="400px"
                  />
                )}
              </Link>
            </div>
          </RevealOnScroll>

          <RevealOnScroll variant="fade-down" delay={0.1} mobileDisabled={mobileAnimationsDisabled}>
            <nav className={styles.nav}>
              {data.links?.map((link: HeaderLink) => {
                if (!link?.href) return null;
                return (
                  <Link
                    key={link._key}
                    title={link.label}
                    aria-label={link.label}
                    href={link.href}
                    className={styles.navLink}
                    target={link.openInNewTab ? '_blank' : undefined}
                    rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </RevealOnScroll>

          {data.ctaButton?.href && (
            <RevealOnScroll
              variant="fade-down"
              delay={0.2}
              mobileDisabled={mobileAnimationsDisabled}
            >
              <div className={clsx(styles.ctaWrapper, styles.showDesktop)}>
                <Button
                  label={data.ctaButton.label}
                  href={data.ctaButton.href}
                  variant="primary"
                  size="md"
                  showArrow={data.ctaButton.showArrow}
                />
              </div>
            </RevealOnScroll>
          )}
          {/* {data.ctaButton?.href && (
            <div className={clsx(styles.ctaWrapper, styles.hideDesktop)}>
              <Button
                label={data.ctaButton.label}
                href={data.ctaButton.href}
                variant="primary"
                size="sm"
                showArrow={data.ctaButton.showArrow}
              />
            </div>
          )} */}
        </div>
      </header>
    </>
  );
}
