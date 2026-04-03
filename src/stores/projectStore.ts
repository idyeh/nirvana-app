import { create } from 'zustand';
import type { ProjectConfig, HouseLayout, Hotspot, TimelineEntry, PersonCard, NarrativeSection, EventEntry, MediaAsset } from '@/types';

interface ProjectStore {
  config: ProjectConfig | null;
  house: HouseLayout | null;
  hotspots: Hotspot[];
  timeline: TimelineEntry[];
  people: PersonCard[];
  narrative: NarrativeSection[];
  events: EventEntry[];
  media: MediaAsset[];
  setProjectData: (data: {
    config: ProjectConfig;
    house: HouseLayout;
    hotspots: Hotspot[];
    timeline: TimelineEntry[];
    people: PersonCard[];
    narrative: NarrativeSection[];
    events: EventEntry[];
    media: MediaAsset[];
  }) => void;
}

export const useProjectStore = create<ProjectStore>((set) => ({
  config: null,
  house: null,
  hotspots: [],
  timeline: [],
  people: [],
  narrative: [],
  events: [],
  media: [],
  setProjectData: (data) => set(data),
}));
