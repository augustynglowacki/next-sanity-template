import React from 'react';
import clsx from 'clsx';
import { Button } from '@/components/elements/button/button';
import { Link } from '@/components/elements/link/link';
import { Paragraph } from '@/components/elements/paragraph/paragraph';
import { RevealOnScroll } from '@/components/elements/reveal-on-scroll/reveal-on-scroll';
import type { LinkComponent } from '@/types/link';
import styles from './banner.module.css';

interface BannerProps {
  content: string;
  button?: LinkComponent;
  showBanner?: boolean;
  mobileAnimationsDisabled?: boolean;
}

export function Banner({
  content,
  button,
  showBanner,
  mobileAnimationsDisabled = true,
}: BannerProps): React.ReactElement {
  if (!content || !showBanner) return <></>;

  const contentElement = (
    <div className={styles.container}>
      <div className={styles.content}>
        <RevealOnScroll variant="fade-down" delay={0} mobileDisabled={mobileAnimationsDisabled}>
          <Paragraph size="m" weight="regular" color="white">
            {content}
          </Paragraph>
        </RevealOnScroll>
        {button?.href && button.label && (
          <RevealOnScroll variant="fade-down" delay={0.1} mobileDisabled={mobileAnimationsDisabled}>
            <Button
              label={button.label}
              variant="tertiary-white"
              size="md"
              showArrow={button.showArrow}
              className={clsx(styles.button, styles.showDesktop)}
            />
          </RevealOnScroll>
        )}
        {button?.href && button.label && (
          <RevealOnScroll variant="fade-down" delay={0.1} mobileDisabled={mobileAnimationsDisabled}>
            <Button
              label={button.label}
              variant="tertiary-white"
              size="sm"
              showArrow={button.showArrow}
              className={clsx(styles.button, styles.showMobile)}
            />
          </RevealOnScroll>
        )}
      </div>
    </div>
  );

  return button?.href ? (
    <Link href={button.href} className={styles.banner}>
      {contentElement}
    </Link>
  ) : (
    <div className={styles.banner}>{contentElement}</div>
  );
}
