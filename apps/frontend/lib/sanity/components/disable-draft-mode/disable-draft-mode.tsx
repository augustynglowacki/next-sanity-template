// src/components/DisableDraftMode.tsx

'use client';

import { useDraftModeEnvironment } from 'next-sanity/hooks';
import { Button } from '@/components/elements/button/button';
import { Icon } from '@/components/elements/icon/icon';
import styles from './disable-draft-mode.module.css';

export function DisableDraftMode() {
  const environment = useDraftModeEnvironment();

  if (environment !== 'live' && environment !== 'unknown') {
    return null;
  }

  return (
    <div className={styles.banner}>
      <div className={styles.container}>
        <div className={styles.header}>
          <Icon icon="BookOpenIcon" width={24} height={24} className="text-white" />
          <span className={styles.title}>Preview Mode</span>
        </div>
        <p className={styles.description}>You are viewing draft content</p>
        <Button variant="primary" size="sm" label="Exit Preview" href="/api/draft-mode/disable" />
      </div>
    </div>
  );
}
