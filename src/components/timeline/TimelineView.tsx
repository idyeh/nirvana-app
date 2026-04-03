import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import type { TimelineEntry } from '@/types';
import { useFocusStore } from '@/stores';
import { EmptyState } from '../common/EmptyState';

interface TimelineViewProps {
  entries: TimelineEntry[];
  onEntryClick?: (entry: TimelineEntry) => void;
}

export function TimelineView({ entries, onEntryClick }: TimelineViewProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const focusedEntryId = useFocusStore((s) => s.timelineEntryId);
  const setFocus = useFocusStore((s) => s.setFocus);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    entries.forEach((e) => e.tags?.forEach((t) => tagSet.add(t)));
    return Array.from(tagSet).sort();
  }, [entries]);

  const filtered = useMemo(
    () => (activeTag ? entries.filter((e) => e.tags?.includes(activeTag)) : entries),
    [entries, activeTag],
  );

  const handleEntryClick = (entry: TimelineEntry) => {
    setFocus({ timelineEntryId: entry.id });
    onEntryClick?.(entry);
  };

  if (entries.length === 0) {
    return <EmptyState message="No timeline entries" hint="Timeline data has not been added to this project yet." />;
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-12" style={{ fontFamily: 'var(--font-body)' }}>
      {/* Tag filter pills */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          <button
            onClick={() => setActiveTag(null)}
            className="px-3 py-1 rounded-full text-xs tracking-wide transition-all duration-200"
            style={{
              fontFamily: 'var(--font-body)',
              backgroundColor: activeTag === null ? 'var(--color-primary)' : 'transparent',
              color: activeTag === null ? 'var(--color-bg)' : 'var(--color-muted)',
              border: `1px solid ${activeTag === null ? 'var(--color-primary)' : 'var(--color-border)'}`,
            }}
          >
            All
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(activeTag === tag ? null : tag)}
              className="px-3 py-1 rounded-full text-xs tracking-wide transition-all duration-200"
              style={{
                fontFamily: 'var(--font-body)',
                backgroundColor: activeTag === tag ? 'var(--color-primary)' : 'transparent',
                color: activeTag === tag ? 'var(--color-bg)' : 'var(--color-muted)',
                border: `1px solid ${activeTag === tag ? 'var(--color-primary)' : 'var(--color-border)'}`,
              }}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState message="No matching entries" hint="Try selecting a different tag filter." />
      ) : (
        <div className="relative">
          {/* Central timeline line */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ backgroundColor: 'var(--color-border)', opacity: 0.6 }}
          />

          {filtered.map((entry, index) => {
            const isLeft = index % 2 === 0;
            const isFocused = focusedEntryId === entry.id;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: 0.08 * (index % 6) }}
                className={`relative flex items-start mb-12 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
              >
                {/* Card */}
                <div className={`w-[calc(50%-24px)] ${isLeft ? 'pr-0' : 'pl-0'}`}>
                  <motion.button
                    onClick={() => handleEntryClick(entry)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    className="w-full text-left rounded-lg p-5 transition-shadow duration-300"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      border: `1.5px solid ${isFocused ? 'var(--color-primary)' : 'var(--color-border)'}`,
                      boxShadow: isFocused
                        ? '0 4px 24px rgba(0,0,0,0.10)'
                        : '0 1px 6px rgba(0,0,0,0.04)',
                    }}
                  >
                    {/* Time label */}
                    <span
                      className="block text-xs tracking-widest uppercase mb-1"
                      style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-heading)' }}
                    >
                      {entry.timeLabel}
                    </span>

                    {/* Title */}
                    <h3
                      className="text-base font-semibold leading-snug mb-2"
                      style={{ color: 'var(--color-fg)', fontFamily: 'var(--font-heading)' }}
                    >
                      {entry.title}
                    </h3>

                    {/* Summary */}
                    {entry.summary && (
                      <p
                        className="text-sm leading-relaxed mb-3"
                        style={{ color: 'var(--color-muted)' }}
                      >
                        {entry.summary}
                      </p>
                    )}

                    {/* Tags */}
                    {entry.tags && entry.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] tracking-wide px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: 'var(--color-secondary)',
                              color: 'var(--color-fg)',
                              opacity: 0.7,
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.button>
                </div>

                {/* Center dot */}
                <div className="absolute left-1/2 top-5 -translate-x-1/2 z-10">
                  <div
                    className="w-3 h-3 rounded-full border-2"
                    style={{
                      borderColor: isFocused ? 'var(--color-primary)' : 'var(--color-border)',
                      backgroundColor: isFocused ? 'var(--color-primary)' : 'var(--color-bg)',
                      transition: 'all 0.3s ease',
                    }}
                  />
                </div>

                {/* Spacer for opposite side */}
                <div className="w-[calc(50%-24px)]" />
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
