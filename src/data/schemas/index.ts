import { z } from 'zod';

// Reusable sub-schemas
const Vec3Schema = z.object({
  x: z.number(),
  y: z.number(),
  z: z.number(),
});

const Size2Schema = z.object({
  width: z.number(),
  depth: z.number(),
});

const Size3Schema = z.object({
  width: z.number(),
  depth: z.number(),
  height: z.number(),
});

// Theme Token
export const ThemeTokenSchema = z.object({
  name: z.string(),
  colors: z.object({
    background: z.string(),
    foreground: z.string(),
    primary: z.string(),
    secondary: z.string(),
    accent: z.string(),
    muted: z.string(),
    border: z.string(),
    hotspot: z.string(),
  }),
  typography: z.object({
    headingFont: z.string(),
    bodyFont: z.string(),
  }),
  textures: z.object({
    paper: z.string().optional(),
    wall: z.string().optional(),
    roof: z.string().optional(),
  }).optional(),
});

// Project Config
export const ProjectConfigSchema = z.object({
  slug: z.string(),
  title: z.string(),
  subtitle: z.string().optional(),
  region: z.string(),
  theme: ThemeTokenSchema,
  coverImage: z.string().optional(),
  houseModelType: z.enum(['courtyard', 'linear', 'multi-yard', 'waterfront']),
  enabledPages: z.object({
    house: z.boolean(),
    scroll: z.boolean(),
    timeline: z.boolean(),
    people: z.boolean(),
    events: z.boolean(),
    media: z.boolean(),
    about: z.boolean(),
  }),
});

// Courtyard Node
export const CourtyardNodeSchema = z.object({
  id: z.string(),
  name: z.string(),
  position: Vec3Schema,
  size: Size2Schema,
});

// Room Node
export const RoomNodeSchema = z.object({
  id: z.string(),
  name: z.string(),
  type: z.enum([
    'main-hall',
    'side-room',
    'kitchen',
    'bedroom',
    'courtyard-edge',
    'gatehouse',
    'study',
    'storage',
    'unknown',
  ]),
  position: Vec3Schema,
  size: Size3Schema,
  rotation: z.number().optional(),
  labels: z.array(z.string()).optional(),
  hotspotIds: z.array(z.string()).optional(),
});

// Path Node
export const PathNodeSchema = z.object({
  id: z.string(),
  name: z.string(),
  points: z.array(Vec3Schema),
});

// House Layout
export const HouseLayoutSchema = z.object({
  id: z.string(),
  name: z.string(),
  orientation: z.enum(['north-south', 'east-west']).optional(),
  bounds: Size3Schema.optional(),
  courtyards: z.array(CourtyardNodeSchema),
  rooms: z.array(RoomNodeSchema),
  paths: z.array(PathNodeSchema),
});

// Hotspot
export const HotspotSchema = z.object({
  id: z.string(),
  roomId: z.string().optional(),
  position: Vec3Schema,
  title: z.string(),
  summary: z.string().optional(),
  type: z.enum(['person', 'event', 'artifact', 'ritual', 'audio', 'story']),
  linkedEntityIds: z.array(z.string()).optional(),
  mediaIds: z.array(z.string()).optional(),
});

// Timeline Entry
export const TimelineEntrySchema = z.object({
  id: z.string(),
  title: z.string(),
  timeLabel: z.string(),
  startYear: z.number().optional(),
  endYear: z.number().optional(),
  summary: z.string().optional(),
  relatedRoomIds: z.array(z.string()).optional(),
  relatedPeopleIds: z.array(z.string()).optional(),
  mediaIds: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
});

// Person Card
export const PersonCardSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string().optional(),
  generation: z.string().optional(),
  portrait: z.string().optional(),
  shortBio: z.string().optional(),
  relatedRoomIds: z.array(z.string()).optional(),
  relatedEventIds: z.array(z.string()).optional(),
});

// Media Asset
export const MediaAssetSchema = z.object({
  id: z.string(),
  type: z.enum(['image', 'audio', 'video']),
  url: z.string(),
  thumbnailUrl: z.string().optional(),
  caption: z.string().optional(),
  transcript: z.string().optional(),
});

// Narrative Section
export const NarrativeSectionSchema = z.object({
  id: z.string(),
  chapterTitle: z.string(),
  kicker: z.string().optional(),
  body: z.string().optional(),
  media: z.array(MediaAssetSchema).optional(),
  focalRoomIds: z.array(z.string()).optional(),
  focalPersonIds: z.array(z.string()).optional(),
  style: z.enum(['image-left', 'image-right', 'full-bleed', 'text-led', 'timeline']).optional(),
});

// Event Entry
export const EventEntrySchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum([
    'wedding',
    'ancestor-worship',
    'guest-reception',
    'daily-labor',
    'festival',
    'construction',
    'migration',
    'other',
  ]),
  summary: z.string().optional(),
  relatedRoomIds: z.array(z.string()).optional(),
  relatedPeopleIds: z.array(z.string()).optional(),
  mediaIds: z.array(z.string()).optional(),
  timeLabel: z.string().optional(),
});

// Active Focus
export const ActiveFocusSchema = z.object({
  roomId: z.string().optional(),
  personId: z.string().optional(),
  eventId: z.string().optional(),
  timelineEntryId: z.string().optional(),
  narrativeSectionId: z.string().optional(),
});
