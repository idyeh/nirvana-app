import { motion } from 'framer-motion';
import type { PersonCard } from '@/types';

interface PersonCardComponentProps {
  person: PersonCard;
  isActive: boolean;
  onClick: () => void;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function initialsColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 35%, 55%)`;
}

export function PersonCardComponent({ person, isActive, onClick }: PersonCardComponentProps) {
  const bioExcerpt =
    person.shortBio && person.shortBio.length > 100
      ? person.shortBio.slice(0, 100).trimEnd() + '\u2026'
      : person.shortBio;

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ y: -4, boxShadow: '0 8px 28px rgba(0,0,0,0.10)' }}
      whileTap={{ scale: 0.97 }}
      animate={{
        scale: isActive ? 1.02 : 1,
        borderColor: isActive ? 'var(--color-primary)' : 'var(--color-border)',
      }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="flex flex-col items-center gap-3 rounded-lg p-5 text-center w-full"
      style={{
        backgroundColor: 'var(--color-bg)',
        border: `1.5px solid ${isActive ? 'var(--color-primary)' : 'var(--color-border)'}`,
        boxShadow: isActive ? '0 4px 20px rgba(0,0,0,0.08)' : '0 1px 4px rgba(0,0,0,0.03)',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* Portrait */}
      {person.portrait ? (
        <div
          className="w-16 h-16 rounded-full overflow-hidden"
          style={{ border: '2px solid var(--color-border)' }}
        >
          <img
            src={person.portrait}
            alt={person.name}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-lg font-semibold"
          style={{
            backgroundColor: initialsColor(person.name),
            color: '#fff',
            fontFamily: 'var(--font-heading)',
          }}
        >
          {getInitials(person.name)}
        </div>
      )}

      {/* Name */}
      <h4
        className="text-sm font-semibold leading-tight"
        style={{ color: 'var(--color-fg)', fontFamily: 'var(--font-heading)' }}
      >
        {person.name}
      </h4>

      {/* Role */}
      {person.role && (
        <span
          className="text-xs tracking-wide"
          style={{ color: 'var(--color-primary)', opacity: 0.85 }}
        >
          {person.role}
        </span>
      )}

      {/* Generation */}
      {person.generation && (
        <span
          className="text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full"
          style={{
            backgroundColor: 'var(--color-border)',
            color: 'var(--color-muted)',
          }}
        >
          {person.generation}
        </span>
      )}

      {/* Short bio excerpt */}
      {bioExcerpt && (
        <p
          className="text-xs leading-relaxed mt-1"
          style={{ color: 'var(--color-muted)' }}
        >
          {bioExcerpt}
        </p>
      )}

      {/* Related counts */}
      <div className="flex gap-3 mt-auto pt-2">
        {person.relatedRoomIds && person.relatedRoomIds.length > 0 && (
          <span className="text-[10px]" style={{ color: 'var(--color-muted)' }}>
            {person.relatedRoomIds.length} room{person.relatedRoomIds.length !== 1 ? 's' : ''}
          </span>
        )}
        {person.relatedEventIds && person.relatedEventIds.length > 0 && (
          <span className="text-[10px]" style={{ color: 'var(--color-muted)' }}>
            {person.relatedEventIds.length} event{person.relatedEventIds.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>
    </motion.button>
  );
}
