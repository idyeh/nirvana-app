import { useEffect } from 'react';
import { useProjectStore } from '@/stores/projectStore';
import { getProjectData } from '@/data/mock';

export function useProjectData(slug: string | undefined) {
  const setProjectData = useProjectStore((s) => s.setProjectData);
  const config = useProjectStore((s) => s.config);

  useEffect(() => {
    if (!slug) return;
    const data = getProjectData(slug);
    if (data) {
      setProjectData(data);
    }
  }, [slug, setProjectData]);

  return { loaded: config?.slug === slug };
}
