import { useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import type { NarrativeSection, MediaAsset } from '@/types';
import { useFocusStore } from '@/stores';
import { EmptyState } from '../common/EmptyState';

interface NarrativeScrollProps {
  sections: NarrativeSection[];
  onSectionVisible?: (section: NarrativeSection) => void;
}

export function NarrativeScroll({ sections, onSectionVisible }: NarrativeScrollProps) {
  const setFocus = useFocusStore((s) => s.setFocus);
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());
  const visibleCallback = useRef(onSectionVisible);
  visibleCallback.current = onSectionVisible;

  const setSectionRef = useCallback((id: string, el: HTMLElement | null) => {
    if (el) {
      sectionRefs.current.set(id, el);
    } else {
      sectionRefs.current.delete(id);
    }
  }, []);

  useEffect(() => {
    const elements = Array.from(sectionRefs.current.entries());
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('data-section-id');
            const section = sections.find((s) => s.id === sectionId);
            if (section) {
              setFocus({ narrativeSectionId: section.id });
              visibleCallback.current?.(section);
            }
          }
        });
      },
      { threshold: 0.4 },
    );

    elements.forEach(([, el]) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections, setFocus]);

  if (sections.length === 0) {
    return <EmptyState message="No narrative content" hint="Narrative sections have not been added yet." />;
  }

  return (
    <div className="w-full" style={{ fontFamily: 'var(--font-body)' }}>
      {sections.map((section, index) => (
        <div
          key={section.id}
          ref={(el) => setSectionRef(section.id, el)}
          data-section-id={section.id}
        >
          <SectionBlock section={section} index={index} />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */

function SectionBlock({ section, index }: { section: NarrativeSection; index: number }) {
  const style = section.style || 'text-led';

  switch (style) {
    case 'image-left':
      return <ImageSideLayout section={section} index={index} imageOnLeft />;
    case 'image-right':
      return <ImageSideLayout section={section} index={index} imageOnLeft={false} />;
    case 'full-bleed':
      return <FullBleedLayout section={section} index={index} />;
    case 'timeline':
      return <MiniTimelineLayout section={section} index={index} />;
    case 'text-led':
    default:
      return <TextLedLayout section={section} index={index} />;
  }
}

/* Shared heading block */
function SectionHeading({ kicker, title }: { kicker?: string; title: string }) {
  return (
    <div className="mb-6">
      {kicker && (
        <span
          className="block text-xs tracking-[0.2em] uppercase mb-2"
          style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-body)' }}
        >
          {kicker}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl font-bold leading-tight"
        style={{ color: 'var(--color-fg)', fontFamily: 'var(--font-heading)' }}
      >
        {title}
      </h2>
    </div>
  );
}

function BodyText({ text }: { text: string }) {
  return (
    <p
      className="text-base sm:text-lg leading-relaxed max-w-prose"
      style={{ color: 'var(--color-fg)', opacity: 0.85, fontFamily: 'var(--font-body)' }}
    >
      {text}
    </p>
  );
}

function MediaThumb({ asset }: { asset: MediaAsset }) {
  return (
    <figure className="flex flex-col gap-2">
      <div
        className="rounded-lg overflow-hidden"
        style={{ border: '1px solid var(--color-border)' }}
      >
        {asset.type === 'image' && (
          <img
            src={asset.thumbnailUrl || asset.url}
            alt={asset.caption || ''}
            className="w-full h-auto object-cover"
            loading="lazy"
          />
        )}
        {asset.type === 'video' && (
          <div
            className="relative flex items-center justify-center aspect-video"
            style={{ backgroundColor: 'var(--color-secondary)' }}
          >
            {asset.thumbnailUrl ? (
              <img src={asset.thumbnailUrl} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full" />
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                  <polygon points="8,5 20,12 8,19" />
                </svg>
              </div>
            </div>
          </div>
        )}
        {asset.type === 'audio' && (
          <div
            className="flex items-center justify-center gap-3 py-8 px-4"
            style={{ backgroundColor: 'var(--color-secondary)' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5">
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
            <span className="text-sm" style={{ color: 'var(--color-muted)' }}>
              Audio
            </span>
          </div>
        )}
      </div>
      {asset.caption && (
        <figcaption
          className="text-xs leading-relaxed px-1"
          style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
        >
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ---------- Layout variants ---------- */

function ImageSideLayout({
  section,
  imageOnLeft,
}: {
  section: NarrativeSection;
  index: number;
  imageOnLeft: boolean;
}) {
  const firstMedia = section.media?.[0];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className={`flex flex-col md:flex-row gap-10 items-center ${imageOnLeft ? '' : 'md:flex-row-reverse'}`}>
        {/* Media */}
        <motion.div
          className="w-full md:w-1/2"
          initial={{ opacity: 0, x: imageOnLeft ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {firstMedia ? <MediaThumb asset={firstMedia} /> : <MediaPlaceholder />}
        </motion.div>

        {/* Text */}
        <motion.div
          className="w-full md:w-1/2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          <SectionHeading kicker={section.kicker} title={section.chapterTitle} />
          {section.body && <BodyText text={section.body} />}
        </motion.div>
      </div>
    </section>
  );
}

function FullBleedLayout({ section }: { section: NarrativeSection; index: number }) {
  const firstMedia = section.media?.[0];

  return (
    <section className="relative w-full min-h-[60vh] flex items-end overflow-hidden">
      {/* Background */}
      {firstMedia?.type === 'image' ? (
        <img
          src={firstMedia.url}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="absolute inset-0" style={{ backgroundColor: 'var(--color-secondary)' }} />
      )}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.15) 60%, transparent 100%)',
        }}
      />

      {/* Text overlay */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-8 py-16 w-full"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
      >
        {section.kicker && (
          <span className="block text-xs tracking-[0.2em] uppercase mb-3" style={{ color: 'rgba(255,255,255,0.7)' }}>
            {section.kicker}
          </span>
        )}
        <h2
          className="text-3xl sm:text-5xl font-bold leading-tight mb-4"
          style={{ color: '#fff', fontFamily: 'var(--font-heading)' }}
        >
          {section.chapterTitle}
        </h2>
        {section.body && (
          <p
            className="text-base sm:text-lg leading-relaxed max-w-prose"
            style={{ color: 'rgba(255,255,255,0.85)', fontFamily: 'var(--font-body)' }}
          >
            {section.body}
          </p>
        )}
      </motion.div>
    </section>
  );
}

function TextLedLayout({ section }: { section: NarrativeSection; index: number }) {
  return (
    <section className="max-w-3xl mx-auto px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeading kicker={section.kicker} title={section.chapterTitle} />
        {section.body && (
          <p
            className="text-base sm:text-lg leading-relaxed mx-auto max-w-prose mb-8"
            style={{ color: 'var(--color-fg)', opacity: 0.85, fontFamily: 'var(--font-body)' }}
          >
            {section.body}
          </p>
        )}
      </motion.div>

      {section.media && section.media.length > 0 && (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {section.media.map((asset) => (
            <MediaThumb key={asset.id} asset={asset} />
          ))}
        </motion.div>
      )}
    </section>
  );
}

function MiniTimelineLayout({ section }: { section: NarrativeSection; index: number }) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeading kicker={section.kicker} title={section.chapterTitle} />
        {section.body && <BodyText text={section.body} />}
      </motion.div>

      {/* Mini timeline representation */}
      <div className="relative mt-10 pl-6">
        <div
          className="absolute left-2 top-0 bottom-0 w-px"
          style={{ backgroundColor: 'var(--color-border)', opacity: 0.5 }}
        />
        {section.media?.map((asset, i) => (
          <motion.div
            key={asset.id}
            className="relative pl-8 pb-8"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <div
              className="absolute left-0 top-1.5 w-4 h-4 rounded-full border-2"
              style={{
                borderColor: 'var(--color-primary)',
                backgroundColor: 'var(--color-bg)',
              }}
            />
            <MediaThumb asset={asset} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function MediaPlaceholder() {
  return (
    <div
      className="flex items-center justify-center aspect-video rounded-lg"
      style={{
        border: '1.5px dashed var(--color-border)',
        color: 'var(--color-muted)',
      }}
    >
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-5-5L5 21" />
      </svg>
    </div>
  );
}
