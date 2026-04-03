import { create } from 'zustand';
import type { ActiveFocus } from '@/types';

interface FocusStore extends ActiveFocus {
  setFocus: (focus: Partial<ActiveFocus>) => void;
  clearFocus: () => void;
  focusRoom: (roomId: string) => void;
  focusPerson: (personId: string) => void;
  focusEvent: (eventId: string) => void;
}

export const useFocusStore = create<FocusStore>((set) => ({
  roomId: undefined,
  personId: undefined,
  eventId: undefined,
  timelineEntryId: undefined,
  narrativeSectionId: undefined,
  setFocus: (focus) => set((state) => ({ ...state, ...focus })),
  clearFocus: () => set({ roomId: undefined, personId: undefined, eventId: undefined, timelineEntryId: undefined, narrativeSectionId: undefined }),
  focusRoom: (roomId) => set({ roomId, personId: undefined, eventId: undefined }),
  focusPerson: (personId) => set({ personId, roomId: undefined, eventId: undefined }),
  focusEvent: (eventId) => set({ eventId, roomId: undefined, personId: undefined }),
}));
