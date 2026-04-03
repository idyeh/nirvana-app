import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Billboard } from '@react-three/drei';
import type { Mesh } from 'three';
import type { Hotspot } from '@/types';

interface HotspotMarkerProps {
  hotspot: Hotspot;
  onClick: () => void;
}

const HOTSPOT_COLORS: Record<Hotspot['type'], string> = {
  person: '#4A90D9',
  event: '#D97A3A',
  artifact: '#D4A843',
  ritual: '#C24B4B',
  audio: '#4BAF6A',
  story: '#8B5EC2',
};

export function HotspotMarker({ hotspot, onClick }: HotspotMarkerProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const color = HOTSPOT_COLORS[hotspot.type] ?? '#999999';

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    // Gentle float
    meshRef.current.position.y =
      hotspot.position.y + 0.6 + Math.sin(t * 1.8 + hotspot.position.x) * 0.08;

    // Pulse scale
    const pulse = 1 + Math.sin(t * 2.4 + hotspot.position.z) * 0.06;
    meshRef.current.scale.setScalar(pulse);
  });

  const handlePointerOver = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <Billboard position={[hotspot.position.x, 0, hotspot.position.z]}>
      <mesh
        ref={meshRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {/* Diamond shape via rotated octahedron */}
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.6 : 0.25}
          roughness={0.3}
          metalness={0.2}
          transparent
          opacity={0.9}
        />
      </mesh>

      {hovered && (
        <Html
          position={[0, 1.0, 0]}
          center
          distanceFactor={10}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: 'rgba(30, 27, 24, 0.85)',
              color: '#F0EBE3',
              padding: '4px 10px',
              borderRadius: '4px',
              fontSize: '11px',
              fontFamily: 'var(--font-body, sans-serif)',
              whiteSpace: 'nowrap',
              letterSpacing: '0.02em',
              borderLeft: `3px solid ${color}`,
            }}
          >
            {hotspot.title}
          </div>
        </Html>
      )}
    </Billboard>
  );
}
