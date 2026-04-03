import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useProjectStore, useFocusStore, useUIStore } from '@/stores';

const CATEGORY_LABELS: Record<string, string> = {
  wedding: '婚嫁',
  'ancestor-worship': '祭祖',
  'guest-reception': '迎客',
  'daily-labor': '日常劳作',
  festival: '节庆',
  construction: '营建',
  migration: '迁徙',
  other: '其他',
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  }),
};

export default function EventsPage() {
  const events = useProjectStore((s) => s.events);
  const setFocus = useFocusStore((s) => s.setFocus);
  const openDrawer = useUIStore((s) => s.openDrawer);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = [...new Set(events.map((e) => e.category))];
  const filtered = activeCategory
    ? events.filter((e) => e.category === activeCategory)
    : events;

  const handleClick = useCallback(
    (id: string) => {
      setFocus({ eventId: id });
      openDrawer({ type: 'event', id });
    },
    [setFocus, openDrawer],
  );

  return (
    <motion.div
      style={{ background: 'var(--color-bg)', color: 'var(--color-fg)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto max-w-4xl px-6 py-16">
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
            礼俗与事件
          </h1>
          <p
            className="mt-2 text-sm"
            style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
          >
            发生在这座宅院空间中的生活事件。
          </p>
        </motion.div>

        {/* Category filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className="rounded-full px-4 py-1.5 text-xs transition-all"
            style={{
              fontFamily: 'var(--font-body)',
              background: !activeCategory ? 'var(--color-primary)' : 'transparent',
              color: !activeCategory ? 'var(--color-bg)' : 'var(--color-fg)',
              border: `1px solid ${!activeCategory ? 'var(--color-primary)' : 'var(--color-border)'}`,
              cursor: 'pointer',
            }}
          >
            全部
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="rounded-full px-4 py-1.5 text-xs transition-all"
              style={{
                fontFamily: 'var(--font-body)',
                background: activeCategory === cat ? 'var(--color-primary)' : 'transparent',
                color: activeCategory === cat ? 'var(--color-bg)' : 'var(--color-fg)',
                border: `1px solid ${activeCategory === cat ? 'var(--color-primary)' : 'var(--color-border)'}`,
                cursor: 'pointer',
              }}
            >
              {CATEGORY_LABELS[cat] ?? cat}
            </button>
          ))}
        </div>

        {/* Events */}
        {filtered.length === 0 ? (
          <div
            className="flex min-h-[30vh] items-center justify-center"
            style={{ color: 'var(--color-muted)' }}
          >
            <p style={{ fontFamily: 'var(--font-body)' }}>暂无事件数据</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((event, i) => (
              <motion.div
                key={event.id}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="cursor-pointer rounded-lg p-5 transition-shadow hover:shadow-lg"
                style={{
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-bg)',
                }}
                onClick={() => handleClick(event.id)}
              >
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className="rounded-full px-2 py-0.5 text-[10px]"
                    style={{
                      background: 'var(--color-border)',
                      color: 'var(--color-primary)',
                      fontFamily: 'var(--font-body)',
                    }}
                  >
                    {CATEGORY_LABELS[event.category] ?? event.category}
                  </span>
                  {event.timeLabel && (
                    <span
                      className="text-[10px]"
                      style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
                    >
                      {event.timeLabel}
                    </span>
                  )}
                </div>
                <h3
                  className="text-base font-medium"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
                >
                  {event.title}
                </h3>
                {event.summary && (
                  <p
                    className="mt-2 text-sm leading-relaxed line-clamp-3"
                    style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
                  >
                    {event.summary}
                  </p>
                )}
                {event.relatedRoomIds && event.relatedRoomIds.length > 0 && (
                  <p
                    className="mt-3 text-xs"
                    style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-body)' }}
                  >
                    关联 {event.relatedRoomIds.length} 个空间
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
