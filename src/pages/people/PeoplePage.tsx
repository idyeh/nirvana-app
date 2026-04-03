import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useProjectStore, useFocusStore, useUIStore } from '@/stores';
import { PeopleGraph } from '@/components/people';
import type { PersonCard } from '@/types';

export default function PeoplePage() {
  const people = useProjectStore((s) => s.people);
  const setFocus = useFocusStore((s) => s.setFocus);
  const openDrawer = useUIStore((s) => s.openDrawer);

  const handlePersonClick = useCallback(
    (person: PersonCard) => {
      setFocus({ personId: person.id });
      openDrawer({ type: 'person', id: person.id });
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
      <div className="mx-auto max-w-5xl px-6 py-16">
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
            人物
          </h1>
          <p
            className="mt-2 text-sm"
            style={{ color: 'var(--color-muted)', fontFamily: 'var(--font-body)' }}
          >
            在这座宅院中生活过的人们，他们的角色与故事。
          </p>
        </motion.div>

        <PeopleGraph people={people} onPersonClick={handlePersonClick} />
      </div>
    </motion.div>
  );
}
