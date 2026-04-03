import { useEffect } from 'react';
import { useProjectStore } from '@/stores/projectStore';

export function useTheme() {
  const theme = useProjectStore((s) => s.config?.theme);

  useEffect(() => {
    if (!theme) return;
    const root = document.documentElement;
    root.style.setProperty('--color-bg', theme.colors.background);
    root.style.setProperty('--color-fg', theme.colors.foreground);
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-muted', theme.colors.muted);
    root.style.setProperty('--color-border', theme.colors.border);
    root.style.setProperty('--color-hotspot', theme.colors.hotspot);
    root.style.setProperty('--font-heading', theme.typography.headingFont);
    root.style.setProperty('--font-body', theme.typography.bodyFont);
  }, [theme]);
}
