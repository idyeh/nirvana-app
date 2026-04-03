import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/stores/uiStore';
import { useProjectStore } from '@/stores/projectStore';
import { MediaPlayer } from './MediaPlayer';

export function InfoDrawer() {
  const { drawerOpen, drawerContent, closeDrawer } = useUIStore();
  const store = useProjectStore();

  return (
    <AnimatePresence>
      {drawerOpen && drawerContent && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.3)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
          />

          {/* Drawer */}
          <motion.aside
            className="fixed top-0 right-0 bottom-0 z-50 w-[400px] max-w-[90vw] overflow-y-auto"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderLeft: '1px solid var(--color-border)',
              fontFamily: 'var(--font-body)',
              color: 'var(--color-fg)',
            }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            {/* Close button */}
            <div className="flex items-center justify-end p-4">
              <button
                onClick={closeDrawer}
                className="flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-200"
                style={{
                  color: 'var(--color-muted)',
                  border: '1px solid var(--color-border)',
                }}
                aria-label="Close drawer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="px-6 pb-8">
              <DrawerBody type={drawerContent.type} id={drawerContent.id} store={store} />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function DrawerBody({
  type,
  id,
  store,
}: {
  type: string;
  id: string;
  store: ReturnType<typeof useProjectStore.getState>;
}) {
  switch (type) {
    case 'room': {
      const room = store.house?.rooms.find((r) => r.id === id);
      if (!room) return <NotFound />;
      const roomHotspots = store.hotspots.filter((h) => h.roomId === id);
      return (
        <div className="flex flex-col gap-5">
          <SectionTitle label={room.name} />
          {room.labels && room.labels.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {room.labels.map((label) => (
                <Tag key={label} text={label} />
              ))}
            </div>
          )}
          <Detail label="Type" value={room.type.replace('-', ' ')} />
          <Detail label="Position" value={`${room.position.x}, ${room.position.y}, ${room.position.z}`} />
          <Detail label="Size" value={`${room.size.width} x ${room.size.depth} x ${room.size.height}`} />
          {roomHotspots.length > 0 && (
            <div className="flex flex-col gap-2">
              <SubTitle text="Hotspots" />
              {roomHotspots.map((h) => (
                <div
                  key={h.id}
                  className="text-sm rounded px-3 py-2"
                  style={{ backgroundColor: 'color-mix(in srgb, var(--color-bg) 92%, var(--color-fg))' }}
                >
                  <span style={{ color: 'var(--color-hotspot)' }} className="mr-2">&#9679;</span>
                  {h.title}
                  {h.summary && (
                    <span className="block mt-1 text-xs" style={{ color: 'var(--color-muted)' }}>
                      {h.summary}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    case 'person': {
      const person = store.people.find((p) => p.id === id);
      if (!person) return <NotFound />;
      const portraitAsset = person.portrait
        ? store.media.find((m) => m.id === person.portrait || m.url === person.portrait)
        : undefined;
      return (
        <div className="flex flex-col gap-5">
          {portraitAsset ? (
            <MediaPlayer asset={portraitAsset} compact />
          ) : person.portrait ? (
            <div className="overflow-hidden rounded-lg" style={{ border: '1px solid var(--color-border)' }}>
              <img src={person.portrait} alt={person.name} className="w-full max-h-60 object-cover" />
            </div>
          ) : null}
          <SectionTitle label={person.name} />
          {person.role && <Detail label="Role" value={person.role} />}
          {person.generation && <Detail label="Generation" value={person.generation} />}
          {person.shortBio && (
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-fg)', opacity: 0.85 }}>
              {person.shortBio}
            </p>
          )}
        </div>
      );
    }

    case 'event': {
      const event = store.events.find((e) => e.id === id);
      if (!event) return <NotFound />;
      return (
        <div className="flex flex-col gap-5">
          <SectionTitle label={event.title} />
          <Tag text={event.category.replace('-', ' ')} />
          {event.timeLabel && <Detail label="Time" value={event.timeLabel} />}
          {event.summary && (
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-fg)', opacity: 0.85 }}>
              {event.summary}
            </p>
          )}
          {event.mediaIds && event.mediaIds.length > 0 && (
            <div className="flex flex-col gap-3">
              <SubTitle text="Media" />
              {event.mediaIds.map((mid) => {
                const asset = store.media.find((m) => m.id === mid);
                return asset ? <MediaPlayer key={mid} asset={asset} compact /> : null;
              })}
            </div>
          )}
        </div>
      );
    }

    case 'hotspot': {
      const hotspot = store.hotspots.find((h) => h.id === id);
      if (!hotspot) return <NotFound />;
      return (
        <div className="flex flex-col gap-5">
          <SectionTitle label={hotspot.title} />
          <Tag text={hotspot.type} />
          {hotspot.summary && (
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-fg)', opacity: 0.85 }}>
              {hotspot.summary}
            </p>
          )}
          {hotspot.mediaIds && hotspot.mediaIds.length > 0 && (
            <div className="flex flex-col gap-3">
              <SubTitle text="Media" />
              {hotspot.mediaIds.map((mid) => {
                const asset = store.media.find((m) => m.id === mid);
                return asset ? <MediaPlayer key={mid} asset={asset} compact /> : null;
              })}
            </div>
          )}
        </div>
      );
    }

    case 'timeline': {
      const entry = store.timeline.find((t) => t.id === id);
      if (!entry) return <NotFound />;
      return (
        <div className="flex flex-col gap-5">
          <SectionTitle label={entry.title} />
          <Detail label="Period" value={entry.timeLabel} />
          {entry.tags && entry.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {entry.tags.map((tag) => (
                <Tag key={tag} text={tag} />
              ))}
            </div>
          )}
          {entry.summary && (
            <p className="text-sm leading-relaxed" style={{ color: 'var(--color-fg)', opacity: 0.85 }}>
              {entry.summary}
            </p>
          )}
        </div>
      );
    }

    default:
      return <NotFound />;
  }
}

/* --- Small helper components --- */

function SectionTitle({ label }: { label: string }) {
  return (
    <h2
      className="text-xl font-medium tracking-wide"
      style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
    >
      {label}
    </h2>
  );
}

function SubTitle({ text }: { text: string }) {
  return (
    <h3
      className="text-xs font-medium uppercase tracking-widest"
      style={{ color: 'var(--color-muted)' }}
    >
      {text}
    </h3>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3 text-sm">
      <span className="shrink-0" style={{ color: 'var(--color-muted)' }}>{label}</span>
      <span style={{ color: 'var(--color-fg)' }}>{value}</span>
    </div>
  );
}

function Tag({ text }: { text: string }) {
  return (
    <span
      className="text-xs px-2.5 py-0.5 rounded-full capitalize"
      style={{
        border: '1px solid var(--color-border)',
        color: 'var(--color-secondary)',
      }}
    >
      {text}
    </span>
  );
}

function NotFound() {
  return (
    <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
      Content not found.
    </p>
  );
}
