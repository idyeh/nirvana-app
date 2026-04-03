import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProjectStore, useFocusStore, useUIStore } from '@/stores';
import type { TimelineEntry } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

export default function TimelinePage() {
  const timeline = useProjectStore((s) => s.timeline);
  const config = useProjectStore((s) => s.config);
  const setFocus = useFocusStore((s) => s.setFocus);
  const openDrawer = useUIStore((s) => s.openDrawer);
  const navigate = useNavigate();

  const handleEntryClick = useCallback(
    (entry: TimelineEntry) => {
      setFocus({ timelineEntryId: entry.id, roomId: entry.relatedRoomIds?.[0] });
      openDrawer({ type: 'timeline', id: entry.id });
    },
    [setFocus, openDrawer],
  );

  const handleNavigateToRoom = useCallback(
    (roomId: string) => {
      useFocusStore.getState().focusRoom(roomId);
      if (config) {
        navigate(`/projects/${config.slug}/house`);
      }
    },
    [config, navigate],
  );

  return (
    <motion.div
      style={{ background: 'var(--color-bg)', color: 'var(--color-fg)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto max-w-4xl px-6 py-16">
        {/* Page header */}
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
            时间线
          </h1>
          <p
            className="mt-2 text-sm"
            style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
          >
            从始建到当代，一座宅院的时间叙事。
          </p>
        </motion.div>

        {/* Timeline entries */}
        {timeline.length === 0 ? (
          <div className="flex min-h-[30vh] items-center justify-center" style={{ color: 'var(--color-muted)' }}>
            <p style={{ fontFamily: 'var(--font-body)' }}>暂无时间线数据</p>
          </div>
        ) : (
          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-[7px] top-2 bottom-2 w-px"
              style={{ background: 'var(--color-border)' }}
            />

            <div className="flex flex-col gap-10">
              {timeline.map((entry, i) => (
                <motion.div
                  key={entry.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-20px' }}
                  className="group relative cursor-pointer pl-8"
                  onClick={() => handleEntryClick(entry)}
                >
                  {/* Dot on the timeline */}
                  <div
                    className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 transition-colors"
                    style={{
                      borderColor: 'var(--color-primary)',
                      background: 'var(--color-bg)',
                    }}
                  />

                  {/* Time label */}
                  <p
                    className="mb-1 text-xs tracking-wide"
                    style={{
                      color: 'var(--color-primary)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {entry.timeLabel}
                  </p>

                  {/* Title */}
                  <h3
                    className="text-lg font-medium leading-snug transition-colors"
                    style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
                  >
                    {entry.title}
                  </h3>

                  {/* Summary */}
                  {entry.summary && (
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{
                        color: 'var(--color-muted)',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      {entry.summary}
                    </p>
                  )}

                  {/* Tags and related rooms */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {entry.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full px-2.5 py-0.5 text-xs"
                        style={{
                          background: 'var(--color-muted)',
                          color: 'var(--color-bg)',
                          fontFamily: 'var(--font-body)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                    {entry.relatedRoomIds?.map((rid) => (
                      <button
                        key={rid}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNavigateToRoom(rid);
                        }}
                        className="rounded-full px-2.5 py-0.5 text-xs underline decoration-dotted underline-offset-2 transition-colors"
                        style={{
                          background: 'transparent',
                          color: 'var(--color-accent)',
                          border: 'none',
                          cursor: 'pointer',
                          fontFamily: 'var(--font-body)',
                        }}
                      >
                        查看空间
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
