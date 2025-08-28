import type { PortableTextBlock } from '@portabletext/types';
import type { BaseSection } from '@/types/base';
import type { SpeakerData } from '../speakers-section/speakers-section.types';

export interface AgendaSubsession {
  time?: string;
  title?: string;
  description?: PortableTextBlock[];
  speakers?: SpeakerData[];
}

export interface AgendaSession {
  title?: string;
  subsessions?: AgendaSubsession[];
}

export interface AgendaDay {
  day?: string;
  date?: string;
  sessions?: AgendaSession[];
}

export interface AgendaSectionData extends BaseSection {
  _type: 'agendaModule';
  title?: PortableTextBlock[];
  description?: PortableTextBlock[];
  days?: AgendaDay[];
}
