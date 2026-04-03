export {
  chengkanConfig,
  chengkanHouse,
  chengkanHotspots,
  chengkanTimeline,
  chengkanPeople,
  chengkanNarrative,
  chengkanEvents,
  chengkanMedia,
} from './chengkan';

export {
  liliConfig,
  liliHouse,
  liliHotspots,
  liliTimeline,
  liliPeople,
  liliNarrative,
  liliEvents,
  liliMedia,
} from './lili';

import { chengkanConfig, chengkanHouse, chengkanHotspots, chengkanTimeline, chengkanPeople, chengkanNarrative, chengkanEvents, chengkanMedia } from './chengkan';
import { liliConfig, liliHouse, liliHotspots, liliTimeline, liliPeople, liliNarrative, liliEvents, liliMedia } from './lili';
import type { ProjectConfig, HouseLayout, Hotspot, TimelineEntry, PersonCard, NarrativeSection, EventEntry, MediaAsset } from '@/types';

export const projects = [chengkanConfig, liliConfig];

interface ProjectData {
  config: ProjectConfig;
  house: HouseLayout;
  hotspots: Hotspot[];
  timeline: TimelineEntry[];
  people: PersonCard[];
  narrative: NarrativeSection[];
  events: EventEntry[];
  media: MediaAsset[];
}

const projectDataMap: Record<string, ProjectData> = {
  chengkan: {
    config: chengkanConfig,
    house: chengkanHouse,
    hotspots: chengkanHotspots,
    timeline: chengkanTimeline,
    people: chengkanPeople,
    narrative: chengkanNarrative,
    events: chengkanEvents,
    media: chengkanMedia,
  },
  lili: {
    config: liliConfig,
    house: liliHouse,
    hotspots: liliHotspots,
    timeline: liliTimeline,
    people: liliPeople,
    narrative: liliNarrative,
    events: liliEvents,
    media: liliMedia,
  },
};

export function getProjectData(slug: string): ProjectData | undefined {
  return projectDataMap[slug];
}
