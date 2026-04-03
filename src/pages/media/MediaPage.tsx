import { useState } from 'react';
import { motion } from 'framer-motion';
import { useProjectStore } from '@/stores';
import { MediaPanel } from '@/components/media';

type FilterType = 'all' | 'image' | 'audio' | 'video';

const TABS: { key: FilterType; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'image', label: '图片' },
  { key: 'audio', label: '音频' },
  { key: 'video', label: '视频' },
];

export default function MediaPage() {
  const media = useProjectStore((s) => s.media);
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = filter === 'all' ? media : media.filter((m) => m.type === filter);

  return (
    <motion.div
      style={{ background: 'var(--color-bg)', color: 'var(--color-fg)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto max-w-5xl px-6 py-16">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1
            className="text-3xl font-light tracking-wide"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            影像与声音
          </h1>
          <p
            className="mt-2 text-sm"
            style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
          >
            采集自古宅与村落的影像、口述录音与视频资料。
          </p>
        </motion.div>

        {/* Tabs */}
        <div
          className="mb-8 flex gap-1 rounded-lg p-1"
          style={{ background: 'var(--color-border)', display: 'inline-flex' }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className="rounded-md px-4 py-1.5 text-xs transition-all"
              style={{
                fontFamily: 'var(--font-body)',
                background: filter === tab.key ? 'var(--color-bg)' : 'transparent',
                color: filter === tab.key ? 'var(--color-fg)' : 'var(--color-primary)',
                cursor: 'pointer',
                border: 'none',
                boxShadow: filter === tab.key ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <MediaPanel assets={filtered} />
      </div>
    </motion.div>
  );
}
