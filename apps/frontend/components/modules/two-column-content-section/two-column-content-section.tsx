import { Image } from '@/components/elements/image/image';
import { Description } from '@/components/portable-text-elements/description/description';
import { HeadlineWithHighlight } from '@/components/portable-text-elements/headline-with-highlight/headline-with-highlight';
import type {
  ContentColumn,
  TwoColumnContentSectionData,
} from './two-column-content-section.types';
import styles from './two-column-content-section.module.css';

export default function TwoColumnContentSection(props: TwoColumnContentSectionData) {
  const { title, leftContent, rightContent, sectionId, styles: sectionStyles } = props;

  function renderCol(col?: ContentColumn) {
    return (
      <div className={styles.col}>
        {col?.description && (
          <Description
            value={col.description}
            size="l"
            color="gray-600"
            linkClassName={styles.link}
          />
        )}
        {col?.image?.asset ? (
          <figure
            className={styles.imageWrapper}
            style={{
              aspectRatio: col.image?.asset?.metadata?.dimensions?.aspectRatio,
            }}
          >
            <Image
              src={col.image}
              alt={col.image?.asset?.altText || ''}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={styles.image}
            />
          </figure>
        ) : null}
      </div>
    );
  }

  return (
    <section className={styles.section} id={sectionId ?? undefined}>
      <div
        className={styles.container}
        data-no-margin-top={sectionStyles?.removeTopSpacing}
        data-no-margin-bottom={sectionStyles?.removeBottomSpacing}
      >
        {title && (
          <HeadlineWithHighlight value={title} size="xl" as="h2" className={styles.title} />
        )}
        <div className={styles.gridContent}>
          {renderCol(leftContent)}
          {renderCol(rightContent)}
        </div>
      </div>
    </section>
  );
}
