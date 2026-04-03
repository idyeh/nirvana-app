import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import type { Mesh } from 'three';
import type { RoomNode } from '@/types';

interface Room3DProps {
  room: RoomNode;
  isActive: boolean;
  showLabel: boolean;
  onClick: () => void;
  onHover: (hovering: boolean) => void;
}

const ROOM_COLORS: Record<RoomNode['type'], string> = {
  'main-hall': '#8B7355',
  'kitchen': '#C2714F',
  'bedroom': '#7A8FA6',
  'study': '#8DA47E',
  'gatehouse': '#5C5C5C',
  'side-room': '#A89880',
  'courtyard-edge': '#9B9077',
  'storage': '#7A7264',
  'unknown': '#8A8278',
};

export function Room3D({ room, isActive, showLabel, onClick, onHover }: Room3DProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const baseColor = useMemo(() => ROOM_COLORS[room.type] ?? ROOM_COLORS.unknown, [room.type]);

  useFrame((_state, delta) => {
    if (!meshRef.current) return;

    // Active elevation animation
    const targetY = room.size.height / 2 + (isActive ? 0.15 : 0);
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * Math.min(delta * 4, 1);

    // Hover scale pulse
    const targetScale = hovered ? 1.02 : 1;
    meshRef.current.scale.x += (targetScale - meshRef.current.scale.x) * Math.min(delta * 6, 1);
    meshRef.current.scale.z += (targetScale - meshRef.current.scale.z) * Math.min(delta * 6, 1);
  });

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setHovered(true);
    onHover(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    onHover(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <group
      position={[room.position.x, room.position.y, room.position.z]}
      rotation={room.rotation ? [0, room.rotation, 0] : undefined}
    >
      <mesh
        ref={meshRef}
        position={[0, room.size.height / 2, 0]}
        castShadow
        receiveShadow
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <boxGeometry args={[room.size.width, room.size.height, room.size.depth]} />
        <meshStandardMaterial
          color={isActive ? '#E8D8C4' : baseColor}
          emissive={hovered ? baseColor : '#000000'}
          emissiveIntensity={hovered ? 0.15 : 0}
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>

      {/* Outline / glow when hovered */}
      {hovered && (
        <mesh position={[0, room.size.height / 2, 0]}>
          <boxGeometry args={[
            room.size.width + 0.06,
            room.size.height + 0.06,
            room.size.depth + 0.06,
          ]} />
          <meshBasicMaterial
            color={baseColor}
            transparent
            opacity={0.12}
            depthWrite={false}
          />
        </mesh>
      )}

      {showLabel && (
        <Html
          position={[0, room.size.height + 0.4, 0]}
          center
          distanceFactor={12}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: 'rgba(30, 27, 24, 0.78)',
              color: '#F0EBE3',
              padding: '3px 8px',
              borderRadius: '4px',
              fontSize: '11px',
              fontFamily: 'var(--font-body, sans-serif)',
              whiteSpace: 'nowrap',
              letterSpacing: '0.02em',
            }}
          >
            {room.name}
          </div>
        </Html>
      )}
    </group>
  );
}
