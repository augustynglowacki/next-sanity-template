import About from '@/components/modules/about-section/about-section';
import Agenda from '@/components/modules/agenda-section/agenda-section';
import CTA from '@/components/modules/cta-section/cta-section';
import Hero from '@/components/modules/hero-section/hero-section';
import Logos from '@/components/modules/logos-section/logos-section';
import Speakers from '@/components/modules/speakers-section/speakers-section';
import TwoColumnContentSection from '@/components/modules/two-column-content-section/two-column-content-section';
import { mapDataToSection } from '@/lib/utils/map-data-to-section';
import { BaseLayout } from '../base-layout/base-layout';
import type { PageLayoutProps, SectionType } from './page-layout.types';

function Section({ section }: { section: SectionType }) {
  switch (section._type) {
    case 'heroModule':
      return <Hero {...mapDataToSection(section)} />;
    case 'aboutModule':
      return <About {...mapDataToSection(section)} />;
    case 'agendaModule':
      return <Agenda {...mapDataToSection(section)} />;
    case 'speakersModule':
      return <Speakers {...mapDataToSection(section)} />;
    case 'ctaModule':
      return <CTA {...mapDataToSection(section)} />;
    case 'logosModule':
      return <Logos {...mapDataToSection(section)} />;
    case 'twoColumnContentSectionModule':
      return <TwoColumnContentSection {...mapDataToSection(section)} />;
    default:
      return null;
  }
}

export default function PageLayout({ sections }: PageLayoutProps) {
  return (
    <BaseLayout>
      <main>
        {sections?.length > 0 &&
          sections.map((section) => <Section section={section} key={section._key} />)}
      </main>
    </BaseLayout>
  );
}
