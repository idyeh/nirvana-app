import { create } from 'zustand';

type CameraMode = 'overview' | 'room-focus' | 'story-guided';

interface UIStore {
  drawerOpen: boolean;
  drawerContent: { type: string; id: string } | null;
  cameraMode: CameraMode;
  layers: {
    roomLabels: boolean;
    hotspots: boolean;
    people: boolean;
    rituals: boolean;
    paths: boolean;
  };
  openDrawer: (content: { type: string; id: string }) => void;
  closeDrawer: () => void;
  setCameraMode: (mode: CameraMode) => void;
  toggleLayer: (layer: keyof UIStore['layers']) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  drawerOpen: false,
  drawerContent: null,
  cameraMode: 'overview',
  layers: {
    roomLabels: true,
    hotspots: true,
    people: false,
    rituals: false,
    paths: false,
  },
  openDrawer: (content) => set({ drawerOpen: true, drawerContent: content }),
  closeDrawer: () => set({ drawerOpen: false, drawerContent: null }),
  setCameraMode: (mode) => set({ cameraMode: mode }),
  toggleLayer: (layer) => set((state) => ({ layers: { ...state.layers, [layer]: !state.layers[layer] } })),
}));
