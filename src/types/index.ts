// Theme Token
export interface ThemeToken {
  name: string;
  colors: {
    background: string;
    foreground: string;
    primary: string;
    secondary: string;
    accent: string;
    muted: string;
    border: string;
    hotspot: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
  };
  textures?: {
    paper?: string;
    wall?: string;
    roof?: string;
  };
}

export interface ProjectConfig {
  slug: string;
  title: string;
  subtitle?: string;
  region: string;
  theme: ThemeToken;
  coverImage?: string;
  houseModelType: 'courtyard' | 'linear' | 'multi-yard' | 'waterfront';
  enabledPages: {
    house: boolean;
    scroll: boolean;
    timeline: boolean;
    people: boolean;
    events: boolean;
    media: boolean;
    about: boolean;
  };
}

export interface HouseLayout {
  id: string;
  name: string;
  orientation?: 'north-south' | 'east-west';
  bounds?: { width: number; depth: number; height: number };
  courtyards: CourtyardNode[];
  rooms: RoomNode[];
  paths: PathNode[];
}

export interface CourtyardNode {
  id: string;
  name: string;
  position: { x: number; y: number; z: number };
  size: { width: number; depth: number };
}

export interface RoomNode {
  id: string;
  name: string;
  type: 'main-hall' | 'side-room' | 'kitchen' | 'bedroom' | 'courtyard-edge' | 'gatehouse' | 'study' | 'storage' | 'unknown';
  position: { x: number; y: number; z: number };
  size: { width: number; depth: number; height: number };
  rotation?: number;
  labels?: string[];
  hotspotIds?: string[];
}

export interface PathNode {
  id: string;
  name: string;
  points: { x: number; y: number; z: number }[];
}

export interface Hotspot {
  id: string;
  roomId?: string;
  position: { x: number; y: number; z: number };
  title: string;
  summary?: string;
  type: 'person' | 'event' | 'artifact' | 'ritual' | 'audio' | 'story';
  linkedEntityIds?: string[];
  mediaIds?: string[];
}

export interface TimelineEntry {
  id: string;
  title: string;
  timeLabel: string;
  startYear?: number;
  endYear?: number;
  summary?: string;
  relatedRoomIds?: string[];
  relatedPeopleIds?: string[];
  mediaIds?: string[];
  tags?: string[];
}

export interface PersonCard {
  id: string;
  name: string;
  role?: string;
  generation?: string;
  portrait?: string;
  shortBio?: string;
  relatedRoomIds?: string[];
  relatedEventIds?: string[];
}

export interface NarrativeSection {
  id: string;
  chapterTitle: string;
  kicker?: string;
  body?: string;
  media?: MediaAsset[];
  focalRoomIds?: string[];
  focalPersonIds?: string[];
  style?: 'image-left' | 'image-right' | 'full-bleed' | 'text-led' | 'timeline';
}

export interface MediaAsset {
  id: string;
  type: 'image' | 'audio' | 'video';
  url: string;
  thumbnailUrl?: string;
  caption?: string;
  transcript?: string;
}

export interface EventEntry {
  id: string;
  title: string;
  category: 'wedding' | 'ancestor-worship' | 'guest-reception' | 'daily-labor' | 'festival' | 'construction' | 'migration' | 'other';
  summary?: string;
  relatedRoomIds?: string[];
  relatedPeopleIds?: string[];
  mediaIds?: string[];
  timeLabel?: string;
}

export interface ActiveFocus {
  roomId?: string;
  personId?: string;
  eventId?: string;
  timelineEntryId?: string;
  narrativeSectionId?: string;
}
