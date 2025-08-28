import { Button } from '@/components/elements/button/button';
import { RevealOnScroll } from '@/components/elements/reveal-on-scroll/reveal-on-scroll';
import { ScrollIndicator } from '@/components/elements/scroll-indicator/scroll-indicator';
import { Description } from '@/components/portable-text-elements/description/description';
import { HeadlineWithHighlight } from '@/components/portable-text-elements/headline-with-highlight/headline-with-highlight';
import type { HeroSectionData } from './hero-section.types';
import styles from './hero-section.module.css';

export default function Hero(props: HeroSectionData) {
  const {
    title,
    subtitle,
    description,
    ctaButton,
    secondaryButton,
    mobileAnimationsDisabled = true,
  } = props;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.contentContainer}>
          {subtitle && (
            <RevealOnScroll variant="fade-up" delay={0} mobileDisabled={mobileAnimationsDisabled}>
              <div className={styles.dateLocation}>
                <span>{subtitle}</span>
              </div>
            </RevealOnScroll>
          )}
          {title && (
            <RevealOnScroll variant="fade-up" delay={0.1} mobileDisabled={mobileAnimationsDisabled}>
              <HeadlineWithHighlight
                value={title}
                size="3xl"
                as="h1"
                className={styles.title}
                color="primary-dark"
                highlightColor="primary"
              />
            </RevealOnScroll>
          )}
          {description && (
            <>
              <div className={styles.showDesktop}>
                <RevealOnScroll
                  variant="fade-up"
                  delay={0.2}
                  mobileDisabled={mobileAnimationsDisabled}
                >
                  <Description
                    value={description}
                    size="l"
                    className={styles.description}
                    color="gray-600"
                  />
                </RevealOnScroll>
              </div>
              <div className={styles.showMobile}>
                <RevealOnScroll
                  variant="fade-up"
                  delay={0.2}
                  mobileDisabled={mobileAnimationsDisabled}
                >
                  <Description
                    value={description}
                    size="m"
                    className={styles.description}
                    color="gray-600"
                  />
                </RevealOnScroll>
              </div>
            </>
          )}
          {(ctaButton || secondaryButton) && (
            <RevealOnScroll variant="fade-up" delay={0.3} mobileDisabled={mobileAnimationsDisabled}>
              <div className={styles.buttonContainer}>
                {ctaButton && ctaButton.label && (
                  <Button
                    label={ctaButton.label}
                    className={styles.primaryButton}
                    href={ctaButton.href}
                    size="md"
                    variant="primary"
                    showArrow={ctaButton.showArrow}
                  />
                )}
                {secondaryButton && secondaryButton.label && (
                  <Button
                    label={secondaryButton.label}
                    className={styles.secondaryButton}
                    href={secondaryButton.href}
                    variant="secondary"
                    size="md"
                    showArrow={secondaryButton.showArrow}
                  />
                )}
              </div>
            </RevealOnScroll>
          )}
        </div>
      </div>

      <RevealOnScroll variant="fade-up" delay={0.4} mobileDisabled={mobileAnimationsDisabled}>
        <ScrollIndicator />
      </RevealOnScroll>
    </section>
  );
}
