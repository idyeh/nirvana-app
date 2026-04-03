import { useState, useMemo } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import type { PersonCard } from '@/types';
import { useFocusStore } from '@/stores';
import { EmptyState } from '../common/EmptyState';
import { PersonCardComponent } from './PersonCardComponent';

interface PeopleGraphProps {
  people: PersonCard[];
  onPersonClick?: (person: PersonCard) => void;
}

export function PeopleGraph({ people, onPersonClick }: PeopleGraphProps) {
  const [activeGeneration, setActiveGeneration] = useState<string | null>(null);
  const focusedPersonId = useFocusStore((s) => s.personId);
  const setFocus = useFocusStore((s) => s.setFocus);

  const generations = useMemo(() => {
    const genSet = new Set<string>();
    people.forEach((p) => {
      if (p.generation) genSet.add(p.generation);
    });
    return Array.from(genSet).sort();
  }, [people]);

  const filtered = useMemo(
    () =>
      activeGeneration
        ? people.filter((p) => p.generation === activeGeneration)
        : people,
    [people, activeGeneration],
  );

  const handlePersonClick = (person: PersonCard) => {
    setFocus({ personId: person.id });
    onPersonClick?.(person);
  };

  if (people.length === 0) {
    return <EmptyState message="No people recorded" hint="Person data has not been added to this project yet." />;
  }

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-12" style={{ fontFamily: 'var(--font-body)' }}>
      {/* Generation filter pills */}
      {generations.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          <button
            onClick={() => setActiveGeneration(null)}
            className="px-4 py-1.5 rounded-full text-xs tracking-wide transition-all duration-200"
            style={{
              fontFamily: 'var(--font-heading)',
              backgroundColor: activeGeneration === null ? 'var(--color-primary)' : 'transparent',
              color: activeGeneration === null ? 'var(--color-bg)' : 'var(--color-muted)',
              border: `1px solid ${activeGeneration === null ? 'var(--color-primary)' : 'var(--color-border)'}`,
            }}
          >
            All
          </button>
          {generations.map((gen) => (
            <button
              key={gen}
              onClick={() => setActiveGeneration(activeGeneration === gen ? null : gen)}
              className="px-4 py-1.5 rounded-full text-xs tracking-wide transition-all duration-200"
              style={{
                fontFamily: 'var(--font-heading)',
                backgroundColor: activeGeneration === gen ? 'var(--color-primary)' : 'transparent',
                color: activeGeneration === gen ? 'var(--color-bg)' : 'var(--color-muted)',
                border: `1px solid ${activeGeneration === gen ? 'var(--color-primary)' : 'var(--color-border)'}`,
              }}
            >
              {gen}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState message="No people in this generation" hint="Try selecting a different filter." />
      ) : (
        <LayoutGroup>
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((person) => (
                <motion.div
                  key={person.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                >
                  <PersonCardComponent
                    person={person}
                    isActive={focusedPersonId === person.id}
                    onClick={() => handlePersonClick(person)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      )}
    </div>
  );
}
