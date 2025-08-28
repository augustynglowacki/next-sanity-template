import { Heading } from '@/components/elements/heading/heading';
import { Icon } from '@/components/elements/icon/icon';
import { Description } from '@/components/portable-text-elements/description/description';
import { HeadlineWithHighlight } from '@/components/portable-text-elements/headline-with-highlight/headline-with-highlight';
import type { AboutSectionData } from './about-section.types';
import styles from './about-section.module.css';

export default function About(props: AboutSectionData) {
  const { title, description, keyTopics, targetAudience, sectionId } = props;

  return (
    <section className={styles.section} id={sectionId ?? undefined}>
      <div className={styles.container}>
        <div className={styles.gridContainer}>
          <div className={styles.contentContainer}>
            {title && (
              <HeadlineWithHighlight value={title} size="xl" as="h2" className={styles.title} />
            )}
            {description && (
              <Description
                value={description}
                size="l"
                className={styles.description}
                color="gray-600"
                linkClassName={styles.link}
              />
            )}
          </div>

          <div className={styles.contentContainer}>
            {keyTopics && keyTopics.length > 0 && (
              <div className={styles.topic}>
                <div className={styles.iconGroup}>
                  <div className={styles.iconWrapper} aria-hidden="true">
                    <Icon
                      icon={keyTopics[0].icon?.icon || 'BookOpenIcon'}
                      className="text-white"
                      width={24}
                      height={24}
                    />
                  </div>
                  <Heading size="xs" as="h3" className={styles.subtitle} color="primary-accent">
                    Etap 1
                  </Heading>
                </div>
                <div className="space-y-4">
                  {keyTopics.map(
                    (topic, index) =>
                      topic.description && (
                        <div key={index}>
                          <Description
                            value={topic.description}
                            size="m"
                            className={styles.topicDescription}
                            color="gray-600"
                            linkClassName={styles.link}
                          />
                        </div>
                      )
                  )}
                </div>
              </div>
            )}

            {targetAudience && targetAudience.length > 0 && (
              <div className={styles.audience}>
                <div className={styles.iconGroup}>
                  <div className={styles.iconWrapper} aria-hidden="true">
                    <Icon
                      icon={targetAudience[0].icon?.icon || 'UsersIcon'}
                      className="text-white"
                      width={24}
                      height={24}
                    />
                  </div>
                  <Heading size="xs" as="h3" className={styles.subtitle} color="primary-accent">
                    Etap 2
                  </Heading>
                </div>
                <div className="space-y-4">
                  {targetAudience.map(
                    (audience, index) =>
                      audience.description && (
                        <div key={index}>
                          <Description
                            value={audience.description}
                            size="m"
                            className={styles.audienceDescription}
                            color="gray-600"
                            linkClassName={styles.link}
                          />
                        </div>
                      )
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
