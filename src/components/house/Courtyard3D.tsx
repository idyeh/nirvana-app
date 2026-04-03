import type { CourtyardNode } from '@/types';

interface Courtyard3DProps {
  courtyard: CourtyardNode;
}

export function Courtyard3D({ courtyard }: Courtyard3DProps) {
  return (
    <mesh
      position={[courtyard.position.x, 0.01, courtyard.position.z]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[courtyard.size.width, courtyard.size.depth]} />
      <meshStandardMaterial
        color="#B8AD9E"
        roughness={0.95}
        metalness={0}
      />
    </mesh>
  );
}
