import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useProjectStore, useFocusStore, useUIStore } from '@/stores';
import { HouseScene } from '@/components/house/HouseScene';
import { HouseControls } from '@/components/house/HouseControls';

export default function HousePage() {
  const house = useProjectStore((s) => s.house);
  const config = useProjectStore((s) => s.config);
  const focusRoom = useFocusStore((s) => s.focusRoom);
  const roomId = useFocusStore((s) => s.roomId);
  const openDrawer = useUIStore((s) => s.openDrawer);

  const handleRoomClick = useCallback(
    (id: string) => {
      focusRoom(id);
      openDrawer({ type: 'room', id });
    },
    [focusRoom, openDrawer],
  );

  const rooms = house?.rooms ?? [];

  return (
    <motion.div
      className="relative flex flex-col"
      style={{
        height: 'calc(100vh - 56px)',
        background: 'var(--color-bg)',
        color: 'var(--color-fg)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* 3D scene area */}
      <div className="relative flex-1 overflow-hidden">
        {house ? (
          <HouseScene />
        ) : (
          <div
            className="flex h-full items-center justify-center"
            style={{ color: 'var(--color-muted)' }}
          >
            <p style={{ fontFamily: 'var(--font-body)' }}>加载建筑模型中...</p>
          </div>
        )}

        {/* Controls overlay - top right */}
        <div className="absolute right-4 top-4 z-10">
          <HouseControls />
        </div>

        {/* Project title overlay - top left */}
        {config && (
          <div className="absolute left-4 top-4 z-10">
            <h2
              className="text-lg font-medium"
              style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-fg)' }}
            >
              {config.title}
            </h2>
            {config.subtitle && (
              <p className="text-xs" style={{ color: 'var(--color-muted)' }}>
                {config.subtitle}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Bottom bar - room chips */}
      <div
        className="shrink-0 border-t"
        style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg)' }}
      >
        <div className="flex gap-2 overflow-x-auto px-4 py-3">
          {rooms
            .filter((r) => r.type !== 'courtyard-edge')
            .map((room) => {
              const isActive = roomId === room.id;
              return (
                <button
                  key={room.id}
                  onClick={() => handleRoomClick(room.id)}
                  className="shrink-0 rounded-full px-4 py-1.5 text-xs transition-all"
                  style={{
                    fontFamily: 'var(--font-body)',
                    background: isActive ? 'var(--color-primary)' : 'transparent',
                    color: isActive ? 'var(--color-bg)' : 'var(--color-fg)',
                    border: `1px solid ${isActive ? 'var(--color-primary)' : 'var(--color-border)'}`,
                    cursor: 'pointer',
                  }}
                >
                  {room.name}
                </button>
              );
            })}
        </div>
      </div>
    </motion.div>
  );
}
