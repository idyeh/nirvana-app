import React from 'react';

interface PlaceholderCardProps {
  title: string;
  description?: string;
  icon?: 'image' | 'audio' | 'video' | 'data' | 'person';
}

const icons: Record<string, React.ReactNode> = {
  image: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  ),
  audio: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  ),
  video: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="15" height="16" rx="2" />
      <path d="m17 8 5-3v14l-5-3" />
    </svg>
  ),
  data: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </svg>
  ),
  person: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </svg>
  ),
};

export function PlaceholderCard({ title, description, icon = 'data' }: PlaceholderCardProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 rounded-lg p-8"
      style={{
        border: '1.5px dashed var(--color-border)',
        color: 'var(--color-muted)',
        fontFamily: 'var(--font-body)',
      }}
    >
      <div style={{ opacity: 0.5 }}>
        {icons[icon]}
      </div>
      <p
        className="text-sm font-medium tracking-wide"
        style={{
          fontFamily: 'var(--font-heading)',
          color: 'var(--color-fg)',
          opacity: 0.6,
        }}
      >
        {title}
      </p>
      {description && (
        <p
          className="text-xs max-w-[240px] text-center leading-relaxed"
          style={{ color: 'var(--color-muted)' }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
