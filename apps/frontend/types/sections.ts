import type { AboutSectionData } from '@/components/modules/about-section/about-section.types';
import type { AgendaSectionData } from '@/components/modules/agenda-section/agenda-section.types';
import type { CTASectionData } from '@/components/modules/cta-section/cta-section.types';
import type { HeroSectionData } from '@/components/modules/hero-section/hero-section.types';
import type { LogosSectionData } from '@/components/modules/logos-section/logos-section.types';
import type { SpeakersSectionData } from '@/components/modules/speakers-section/speakers-section.types';
import type { TwoColumnContentSectionData } from '@/components/modules/two-column-content-section/two-column-content-section.types';

export type Section =
  | AboutSectionData
  | AgendaSectionData
  | TwoColumnContentSectionData
  | CTASectionData
  | HeroSectionData
  | LogosSectionData
  | SpeakersSectionData;
