import { useState, useRef } from 'react';
import type { MediaAsset } from '@/types';
import { PlaceholderCard } from './PlaceholderCard';

interface MediaPlayerProps {
  asset?: MediaAsset;
  compact?: boolean;
}

export function MediaPlayer({ asset, compact = false }: MediaPlayerProps) {
  if (!asset) {
    return <PlaceholderCard title="No media" description="Media content not available" icon="image" />;
  }

  switch (asset.type) {
    case 'image':
      return <ImageDisplay asset={asset} compact={compact} />;
    case 'audio':
      return <AudioDisplay asset={asset} compact={compact} />;
    case 'video':
      return <VideoDisplay asset={asset} compact={compact} />;
    default:
      return <PlaceholderCard title="Unsupported format" icon="data" />;
  }
}

function ImageDisplay({ asset, compact }: { asset: MediaAsset; compact: boolean }) {
  return (
    <figure className="flex flex-col gap-2">
      <div
        className="overflow-hidden rounded-lg"
        style={{ border: '1px solid var(--color-border)' }}
      >
        <img
          src={asset.url}
          alt={asset.caption || ''}
          className={`w-full object-cover ${compact ? 'max-h-48' : 'max-h-[480px]'}`}
          loading="lazy"
        />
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

function AudioDisplay({ asset, compact }: { asset: MediaAsset; compact: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  };

  return (
    <div
      className={`flex flex-col gap-3 rounded-lg ${compact ? 'p-3' : 'p-5'}`}
      style={{
        backgroundColor: 'var(--color-bg)',
        border: '1px solid var(--color-border)',
        fontFamily: 'var(--font-body)',
      }}
    >
      <audio
        ref={audioRef}
        src={asset.url}
        onEnded={() => setPlaying(false)}
        preload="metadata"
      />

      <div className="flex items-center gap-3">
        <button
          onClick={togglePlay}
          className="flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-colors duration-200"
          style={{
            backgroundColor: 'var(--color-primary)',
            color: 'var(--color-bg)',
          }}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6,4 20,12 6,20" />
            </svg>
          )}
        </button>

        <div className="flex flex-col gap-0.5 min-w-0">
          {asset.caption && (
            <span
              className="text-sm truncate"
              style={{ color: 'var(--color-fg)' }}
            >
              {asset.caption}
            </span>
          )}
          <span className="text-xs" style={{ color: 'var(--color-muted)' }}>
            Audio
          </span>
        </div>

        {asset.transcript && (
          <button
            onClick={() => setShowTranscript(!showTranscript)}
            className="ml-auto text-xs px-3 py-1 rounded transition-colors duration-200"
            style={{
              border: '1px solid var(--color-border)',
              color: showTranscript ? 'var(--color-primary)' : 'var(--color-muted)',
            }}
          >
            {showTranscript ? 'Hide' : 'Transcript'}
          </button>
        )}
      </div>

      {showTranscript && asset.transcript && (
        <div
          className="text-sm leading-relaxed rounded p-3"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--color-bg) 90%, var(--color-fg))',
            color: 'var(--color-fg)',
            opacity: 0.85,
          }}
        >
          {asset.transcript}
        </div>
      )}
    </div>
  );
}

function VideoDisplay({ asset, compact }: { asset: MediaAsset; compact: boolean }) {
  return (
    <figure className="flex flex-col gap-2">
      <div
        className="overflow-hidden rounded-lg"
        style={{ border: '1px solid var(--color-border)' }}
      >
        <video
          src={asset.url}
          poster={asset.thumbnailUrl}
          controls
          className={`w-full ${compact ? 'max-h-48' : 'max-h-[480px]'}`}
          preload="metadata"
        />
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
