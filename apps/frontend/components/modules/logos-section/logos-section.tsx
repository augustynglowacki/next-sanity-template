import type { LogosSectionData } from './logos-section.types';
import { LogosClient } from './logos-section-client';
import styles from './logos-section.module.css';

export default function Logos(props: LogosSectionData) {
  if (props.hideSection) return null;

  return (
    <section className={styles.section} id={props.sectionId ?? undefined}>
      <LogosClient {...props} />
    </section>
  );
}
