import { Heading } from '@/components/elements/heading/heading';
import { Image } from '@/components/elements/image/image';
import { Link } from '@/components/elements/link/link';
import type { LogosSectionData } from './logos-section.types';
import styles from './logos-section.module.css';

export function LogosClient({
  displayVariant,
  subline,
  logos,
  showColorfulLogos,
}: LogosSectionData) {
  const renderLogo = (logo: NonNullable<LogosSectionData['logos']>[number], key: string) => {
    if (!logo.logo) return null;

    const LogoContent = (
      <figure
        className={styles.logoItemMarquee}
        style={{
          height: `${(logo?.height ?? 24) * 3}px`,
          aspectRatio: `${logo?.logo?.asset?.metadata?.dimensions?.aspectRatio}`,
        }}
        data-colorful={showColorfulLogos}
      >
        <Image
          src={logo.logo}
          alt={logo.name || logo.logo?.asset?.altText || ''}
          fill
          className="object-contain"
          sizes="(max-width: 500px) 200px, 250px"
        />
      </figure>
    );

    return logo.href ? (
      <Link key={key} href={logo.href} className={styles.logoLink}>
        {LogoContent}
      </Link>
    ) : (
      <div key={key}>{LogoContent}</div>
    );
  };

  const renderLogos = (key: string) => {
    return logos?.map((logo, index) => renderLogo(logo, `${key}-${index}`)) || [];
  };

  const logoCount = logos?.length || 0;

  if (displayVariant !== 'double-column') {
    return (
      <div className={styles.container}>
        <div className={styles.content}>
          {subline && (
            <Heading size="xs" as="h2" className={styles.subline} color="secondary-darker">
              {subline}
            </Heading>
          )}
          <div className={styles.desktopLogos}>
            {logos?.map((logo, index) => renderLogo(logo, `desktop-${index}`))}
          </div>
          <div className={styles.marqueeWrapper}>
            <div className={styles.gradientOverlayLeft} />
            <div className={styles.gradientOverlayRight} />
            <div className={styles.marqueeTrack} data-logo-count={logoCount}>
              {renderLogos('set1')}
              {renderLogos('set2')}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.doubleColumnContent}>
        <div>
          {subline && (
            <Heading
              size="xs"
              as="h2"
              className={styles.doubleColumnSubline}
              color="secondary-darker"
            >
              {subline}
            </Heading>
          )}
        </div>
        <div className="relative overflow-hidden">
          <div className={styles.gradientOverlayLeft} />
          <div className={styles.gradientOverlayRight} />
          <div className={styles.marqueeWrapper}>
            <div className={styles.marqueeTrack} data-logo-count={logoCount}>
              {renderLogos('set1')}
              {renderLogos('set2')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
