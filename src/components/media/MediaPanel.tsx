import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { MediaAsset } from '@/types';
import { EmptyState } from '../common/EmptyState';

interface MediaPanelProps {
  assets: MediaAsset[];
}

export function MediaPanel({ assets }: MediaPanelProps) {
  const [selected, setSelected] = useState<MediaAsset | null>(null);

  if (assets.length === 0) {
    return <EmptyState message="No media assets" hint="Media files have not been added to this project yet." />;
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12" style={{ fontFamily: 'var(--font-body)' }}>
      {/* Thumbnail grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {assets.map((asset) => (
          <motion.button
            key={asset.id}
            whileHover={{ y: -3, boxShadow: '0 6px 20px rgba(0,0,0,0.08)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setSelected(asset)}
            className="flex flex-col gap-2 rounded-lg overflow-hidden text-left"
            style={{
              backgroundColor: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
            }}
          >
            <ThumbnailPreview asset={asset} />
            {asset.caption && (
              <p
                className="text-xs leading-relaxed px-3 pb-3"
                style={{ color: 'var(--color-muted)' }}
              >
                {asset.caption}
              </p>
            )}
          </motion.button>
        ))}
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {selected && (
          <Lightbox asset={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function ThumbnailPreview({ asset }: { asset: MediaAsset }) {
  if (asset.type === 'image') {
    return (
      <div className="aspect-square overflow-hidden">
        <img
          src={asset.thumbnailUrl || asset.url}
          alt={asset.caption || ''}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  if (asset.type === 'video') {
    return (
      <div
        className="relative aspect-square flex items-center justify-center overflow-hidden"
        style={{ backgroundColor: 'var(--color-secondary)' }}
      >
        {asset.thumbnailUrl ? (
          <img src={asset.thumbnailUrl} alt="" className="w-full h-full object-cover" />
        ) : (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="1.5">
            <rect x="2" y="4" width="15" height="16" rx="2" />
            <path d="m17 8 5-3v14l-5-3" />
          </svg>
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'rgba(0,0,0,0.45)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
              <polygon points="8,5 20,12 8,19" />
            </svg>
          </div>
        </div>
      </div>
    );
  }

  // Audio - waveform placeholder
  return (
    <div
      className="aspect-square flex flex-col items-center justify-center gap-3 px-4"
      style={{ backgroundColor: 'var(--color-secondary)' }}
    >
      {/* Waveform bars */}
      <div className="flex items-end gap-0.5 h-10">
        {[0.3, 0.6, 0.9, 0.5, 0.8, 1, 0.7, 0.4, 0.85, 0.55, 0.75, 0.35].map((h, i) => (
          <div
            key={i}
            className="w-1.5 rounded-full"
            style={{
              height: `${h * 100}%`,
              backgroundColor: 'var(--color-primary)',
              opacity: 0.5,
            }}
          />
        ))}
      </div>
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center"
        style={{ backgroundColor: 'var(--color-primary)', opacity: 0.8 }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--color-bg)">
          <polygon points="8,5 20,12 8,19" />
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Lightbox({ asset, onClose }: { asset: MediaAsset; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(0,0,0,0.75)' }}
        onClick={onClose}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 max-w-4xl w-full max-h-[85vh] flex flex-col rounded-lg overflow-hidden"
        style={{ backgroundColor: 'var(--color-bg)' }}
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150"
          style={{
            backgroundColor: 'rgba(0,0,0,0.3)',
            color: '#fff',
          }}
          aria-label="Close"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Media */}
        <div className="flex-1 overflow-auto flex items-center justify-center p-2">
          {asset.type === 'image' && (
            <img
              src={asset.url}
              alt={asset.caption || ''}
              className="max-w-full max-h-[70vh] object-contain rounded"
            />
          )}
          {asset.type === 'video' && (
            <video
              src={asset.url}
              poster={asset.thumbnailUrl}
              controls
              autoPlay
              className="max-w-full max-h-[70vh] rounded"
            />
          )}
          {asset.type === 'audio' && (
            <div className="flex flex-col items-center gap-6 py-12 px-8">
              {/* Waveform */}
              <div className="flex items-end gap-1 h-16">
                {[0.2, 0.5, 0.8, 0.4, 0.9, 0.6, 1, 0.7, 0.3, 0.85, 0.5, 0.65, 0.4, 0.75, 0.55, 0.9, 0.35].map(
                  (h, i) => (
                    <div
                      key={i}
                      className="w-2 rounded-full"
                      style={{
                        height: `${h * 100}%`,
                        backgroundColor: 'var(--color-primary)',
                        opacity: 0.5,
                      }}
                    />
                  ),
                )}
              </div>
              <audio src={asset.url} controls className="w-full max-w-md" />
            </div>
          )}
        </div>

        {/* Caption */}
        {asset.caption && (
          <div
            className="px-5 py-4"
            style={{ borderTop: '1px solid var(--color-border)' }}
          >
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--color-fg)', fontFamily: 'var(--font-body)' }}
            >
              {asset.caption}
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
