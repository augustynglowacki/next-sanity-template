'use client';

import React, { useState } from 'react';
import { Accordion } from '@/components/elements/accordion/accordion';
import { Heading } from '@/components/elements/heading/heading';
import { Image } from '@/components/elements/image/image';
import { Paragraph } from '@/components/elements/paragraph/paragraph';
import type { SpeakerData } from '@/components/modules/speakers-section/speakers-section.types';
import { Description } from '@/components/portable-text-elements/description/description';
import { HeadlineWithHighlight } from '@/components/portable-text-elements/headline-with-highlight/headline-with-highlight';
import { generateIdFromString } from '@/lib/utils/generate-id';
import type {
  AgendaDay,
  AgendaSectionData,
  AgendaSession,
  AgendaSubsession,
} from './agenda-section.types';
import styles from './agenda-section.module.css';

export default function Agenda(props: AgendaSectionData) {
  const { title, description, days, sectionId } = props;
  const [selectedDay, setSelectedDay] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleDayChange = (idx: number) => {
    if (idx === selectedDay || isTransitioning) return;
    setIsTransitioning(true);
    setSelectedDay(idx);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  return (
    <section className={styles.section} id={sectionId ?? undefined}>
      <div className={styles.container}>
        {title && (
          <HeadlineWithHighlight value={title} size="xl" as="h2" className={styles.title} />
        )}
        {description && <Description value={description} size="l" className={styles.description} />}

        {days && days.length > 0 && (
          <>
            <div className={styles.tabs}>
              {days.map((day: AgendaDay, idx: number) => (
                <button
                  key={idx}
                  className={styles.tab + (selectedDay === idx ? ' ' + styles.tabActive : '')}
                  type="button"
                  onClick={() => handleDayChange(idx)}
                  disabled={isTransitioning}
                >
                  {day.day}
                </button>
              ))}
            </div>
            <div className={styles.days}>
              {days.map((day: AgendaDay, idx: number) => (
                <div
                  key={idx}
                  className={`${styles.day} ${selectedDay === idx ? styles.dayActive : styles.dayInactive}`}
                >
                  <div className={styles.dayHeader}>
                    <Heading as="h3" size="l" color="primary" className={styles.dayTitle}>
                      {day.day}
                    </Heading>
                    <Heading as="p" size="xs" color="gray-600" className={styles.dayDate}>
                      {day.date}
                    </Heading>
                  </div>
                  <div className={styles.sessions}>
                    <Accordion
                      items={(day.sessions || []).map((session: AgendaSession) => ({
                        title: session.title || '',
                        children: (
                          <>
                            {(session.subsessions || []).map(
                              (subsession: AgendaSubsession, subsessionIndex: number) => (
                                <div key={subsessionIndex} className={styles.subsession}>
                                  <div className={styles.subsessionHeader}>
                                    <span className={styles.subsessionTime}>{subsession.time}</span>
                                    <span className={styles.subsessionTitle}>
                                      {subsession.title}
                                    </span>
                                  </div>
                                  <div className={styles.sessionContent}>
                                    {subsession.description && (
                                      <Description
                                        value={subsession.description}
                                        size="m"
                                        className={styles.sessionDescription}
                                      />
                                    )}
                                    {subsession.speakers && subsession.speakers.length > 0 && (
                                      <div className={styles.speakers}>
                                        {subsession.speakers.map(
                                          (speaker: SpeakerData, speakerIndex: number) => (
                                            <a
                                              key={speakerIndex}
                                              href={`#speaker-${generateIdFromString(
                                                speaker.fullName || ''
                                              )}`}
                                              className={styles.speakerCard}
                                            >
                                              <div className={styles.speakerContent}>
                                                <Heading
                                                  as="p"
                                                  size="xxs"
                                                  color="primary-dark"
                                                  className={styles.speakerName}
                                                >
                                                  {speaker.fullName}
                                                </Heading>
                                                <Paragraph
                                                  as="p"
                                                  size="s"
                                                  color="gray-600"
                                                  className={styles.speakerRole}
                                                >
                                                  {speaker.speakerRole}
                                                </Paragraph>
                                              </div>
                                              {speaker.image && (
                                                <figure
                                                  className={styles.speakerImageWrapper}
                                                  style={{
                                                    aspectRatio:
                                                      speaker.image?.asset?.metadata?.dimensions
                                                        ?.aspectRatio,
                                                  }}
                                                >
                                                  <Image
                                                    src={speaker.image}
                                                    alt={
                                                      speaker.fullName ||
                                                      speaker.image?.asset?.altText ||
                                                      ''
                                                    }
                                                    fill
                                                    className={styles.speakerImage}
                                                    sizes="80px"
                                                  />
                                                </figure>
                                              )}
                                            </a>
                                          )
                                        )}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )
                            )}
                          </>
                        ),
                      }))}
                      defaultOpenIndex={0}
                      allOpenByDefault={true}
                    />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
