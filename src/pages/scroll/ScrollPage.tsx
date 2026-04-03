import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useProjectStore, useFocusStore } from '@/stores';
import type { NarrativeSection } from '@/types';

export default function ScrollPage() {
  const narrative = useProjectStore((s) => s.narrative);
  const setFocus = useFocusStore((s) => s.setFocus);
  const activeSectionId = useFocusStore((s) => s.narrativeSectionId);

  return (
    <motion.div
      className="relative"
      style={{ background: 'var(--color-bg)', color: 'var(--color-fg)' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex">
        {/* Main narrative content */}
        <div className="flex-1">
          <div className="mx-auto max-w-3xl px-6 py-16">
            {narrative.length === 0 ? (
              <div
                className="flex min-h-[50vh] items-center justify-center"
                style={{ color: 'var(--color-muted)' }}
              >
                <p style={{ fontFamily: 'var(--font-body)' }}>暂无叙事内容</p>
              </div>
            ) : (
              narrative.map((section, i) => (
                <NarrativeSectionBlock
                  key={section.id}
                  section={section}
                  index={i}
                  onVisible={() => {
                    setFocus({
                      narrativeSectionId: section.id,
                      roomId: section.focalRoomIds?.[0],
                      personId: section.focalPersonIds?.[0],
                    });
                  }}
                />
              ))
            )}
          </div>
        </div>

        {/* Chapter progress sidebar */}
        {narrative.length > 0 && (
          <div className="sticky top-16 hidden h-fit py-16 pr-6 lg:block">
            <nav className="flex flex-col items-center gap-3">
              {narrative.map((section) => {
                const isActive = activeSectionId === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => {
                      document
                        .getElementById(`section-${section.id}`)
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="group relative flex items-center"
                    style={{ cursor: 'pointer', background: 'none', border: 'none' }}
                    title={section.chapterTitle}
                  >
                    <span
                      className="block rounded-full transition-all duration-300"
                      style={{
                        width: isActive ? 10 : 6,
                        height: isActive ? 10 : 6,
                        background: isActive ? 'var(--color-primary)' : 'var(--color-border)',
                      }}
                    />
                    <span
                      className="absolute right-6 whitespace-nowrap text-xs opacity-0 transition-opacity group-hover:opacity-100"
                      style={{
                        color: 'var(--color-muted)',
                        fontFamily: 'var(--font-body)',
                      }}
                    >
                      {section.chapterTitle}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Individual narrative section                                        */
/* ------------------------------------------------------------------ */

function NarrativeSectionBlock({
  section,
  onVisible,
}: {
  section: NarrativeSection;
  index: number;
  onVisible: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onVisible();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [onVisible]);

  return (
    <motion.div
      ref={ref}
      id={`section-${section.id}`}
      className="mb-24"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {/* Kicker */}
      {section.kicker && (
        <p
          className="mb-2 text-xs uppercase tracking-[0.25em]"
          style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-body)' }}
        >
          {section.kicker}
        </p>
      )}

      {/* Chapter title */}
      <h2
        className="mb-6 text-3xl font-light leading-snug"
        style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
      >
        {section.chapterTitle}
      </h2>

      {/* Media placeholder */}
      {section.media && section.media.length > 0 && (
        <div
          className="mb-6 overflow-hidden rounded-lg"
          style={{
            background: 'var(--color-secondary)',
            border: '1px solid var(--color-border)',
          }}
        >
          <div className="flex aspect-[16/9] items-center justify-center" style={{ color: 'var(--color-muted)' }}>
            <div className="flex flex-col items-center gap-2">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>
              <span className="text-xs" style={{ fontFamily: 'var(--font-body)' }}>
                {section.media[0].caption ?? '影像资料'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Body text */}
      {section.body && (
        <p
          className="text-base leading-[1.9] tracking-wide"
          style={{
            fontFamily: 'var(--font-body)',
            color: 'var(--color-fg)',
            opacity: 0.85,
          }}
        >
          {section.body}
        </p>
      )}
    </motion.div>
  );
}
