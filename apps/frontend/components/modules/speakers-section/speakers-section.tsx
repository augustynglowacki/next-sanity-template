'use client';

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { Heading } from '@/components/elements/heading/heading';
import { Icon } from '@/components/elements/icon/icon';
import { Image } from '@/components/elements/image/image';
import { Description } from '@/components/portable-text-elements/description/description';
import { HeadlineWithHighlight } from '@/components/portable-text-elements/headline-with-highlight/headline-with-highlight';
import { generateIdFromString } from '@/lib/utils/generate-id';
import type { SpeakersSectionData } from './speakers-section.types';
import styles from './speakers-section.module.css';

export default function Speakers(props: SpeakersSectionData) {
  const { title, description, speakers, sectionId } = props;
  const [expandedBioIndices, setExpandedBioIndices] = useState<number[]>([]);

  const toggleBio = (index: number) => {
    setExpandedBioIndices((current) =>
      current.includes(index) ? current.filter((i) => i !== index) : [...current, index]
    );
  };

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (!hash.startsWith('#speaker-')) return;

      const speakerId = hash.replace('#speaker-', '');
      const speakerIndex =
        speakers?.findIndex((s) => generateIdFromString(s.fullName || '') === speakerId) ?? -1;

      if (speakerIndex !== -1 && speakers?.[speakerIndex]?.bio) {
        setExpandedBioIndices((prev) => {
          const newIndices = new Set([...prev, speakerIndex]);
          return Array.from(newIndices);
        });

        // Ensure smooth scroll to the element
        const element = document.getElementById(hash.slice(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    // Run immediately on mount
    handleHashChange();

    // Add event listener for subsequent changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [speakers]);

  return (
    <section className={styles.section} id={sectionId ?? undefined}>
      <div className={styles.container}>
        {title && (
          <HeadlineWithHighlight value={title} size="xl" as="h2" className={styles.title} />
        )}
        {description && <Description value={description} size="l" className={styles.description} />}

        {speakers && speakers.length > 0 && (
          <div className={styles.gridContainer}>
            {speakers.map((speaker, index) => (
              <div
                key={index}
                className={styles.speakerCard}
                data-variant={speaker.bio ? 'with-bio' : undefined}
                id={`speaker-${generateIdFromString(speaker.fullName || '')}`}
              >
                <div className={styles.contentWrapper}>
                  <div className={styles.speakerContent}>
                    <div className={styles.speakerNameWrapper}>
                      <Heading
                        as="h3"
                        size="xs"
                        color="primary-dark"
                        className={styles.speakerName}
                      >
                        {speaker.fullName}
                      </Heading>
                      <Heading
                        as="p"
                        size="xxs"
                        color="primary-light"
                        className={styles.speakerRole}
                      >
                        {speaker.speakerRole}
                      </Heading>
                    </div>
                    {speaker.bio && (
                      <button
                        onClick={() => toggleBio(index)}
                        className={clsx(
                          styles.expandButton,
                          expandedBioIndices.includes(index) && styles.expanded
                        )}
                        aria-expanded={expandedBioIndices.includes(index)}
                        aria-controls={`bio-${index}`}
                      >
                        {expandedBioIndices.includes(index) ? 'Zamknij' : 'O mnie'}
                        <Icon icon="ChevronDownIcon" className={styles.expandArrow} />
                      </button>
                    )}
                  </div>
                  {speaker.image && (
                    <figure className={styles.speakerImageWrapper}>
                      <Image
                        src={speaker.image}
                        alt={speaker.fullName || speaker.image?.asset?.altText || ''}
                        fill
                        className={styles.speakerImage}
                        sizes="96px"
                      />
                    </figure>
                  )}
                </div>
                {speaker.bio && (
                  <div className={styles.bioContainer}>
                    <div
                      id={`bio-${index}`}
                      className={styles.speakerBio}
                      data-is-open={expandedBioIndices.includes(index)}
                      style={{ height: expandedBioIndices.includes(index) ? 'auto' : '0' }}
                    >
                      <Description value={speaker.bio} size="s" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
