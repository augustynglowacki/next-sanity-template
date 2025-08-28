import { Button } from '@/components/elements/button/button';
import { Paragraph } from '@/components/elements/paragraph/paragraph';
import { Description } from '@/components/portable-text-elements/description/description';
import { HeadlineWithHighlight } from '@/components/portable-text-elements/headline-with-highlight/headline-with-highlight';
import type { CTASectionData } from './cta-section.types';
import styles from './cta-section.module.css';

export default function CTA(props: CTASectionData) {
  const { title, description, button, note } = props;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Top left decoration */}
        {/* <div className={styles.decorationTopLeft} aria-hidden="true">
          <Icon icon="SmallLeafIcon" width="100%" height="100%" />
        </div> */}

        {/* Bottom right decoration */}
        {/* <div className={styles.decorationBottomRight} aria-hidden="true">
          <Icon icon="LargeLeafIcon" width="100%" height="100%" />
        </div> */}
        <div className={styles.contentContainer}>
          {title && (
            <HeadlineWithHighlight
              value={title}
              size="xxl"
              as="h2"
              className={styles.title}
              color="white"
              highlightColor="highlight"
            />
          )}
          {description && (
            <Description
              value={description}
              size="xl"
              className={styles.description}
              color="white"
            />
          )}
          {button?.label && (
            <div className={styles.buttonContainer}>
              <Button
                label={button.label}
                href={button.href}
                size="md"
                variant="secondary"
                showArrow={button.showArrow}
                className={styles.button}
              />
            </div>
          )}
          {note && (
            <Paragraph size="m" className={styles.note} color="primary">
              {note}
            </Paragraph>
          )}
        </div>
      </div>
    </section>
  );
}
