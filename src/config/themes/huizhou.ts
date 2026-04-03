import type { ThemeToken } from '@/types';

export const huizhouTheme: ThemeToken = {
  name: '徽州灰白黛瓦',
  colors: {
    background: '#f5f2eb',
    foreground: '#2c2c2c',
    primary: '#4a5568',
    secondary: '#8b7355',
    accent: '#c9a96e',
    muted: '#6b6259',
    border: '#d4cfc4',
    hotspot: '#c9a96e',
  },
  typography: { headingFont: '"Noto Serif SC", serif', bodyFont: '"Noto Sans SC", sans-serif' },
  textures: { wall: '#e8e0d0', roof: '#4a5568' },
};
