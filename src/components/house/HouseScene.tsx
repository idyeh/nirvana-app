import { Suspense, useRef, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { useProjectStore, useUIStore } from '@/stores';
import { useFocusStore } from '@/stores';
import { Room3D } from './Room3D';
import { Courtyard3D } from './Courtyard3D';
import { HotspotMarker } from './HotspotMarker';

// ---------------------------------------------------------------------------
// Camera controller: lerps toward focused room
// ---------------------------------------------------------------------------
function CameraRig() {
  const { camera } = useThree();
  const cameraMode = useUIStore((s) => s.cameraMode);
  const roomId = useFocusStore((s) => s.roomId);
  const house = useProjectStore((s) => s.house);

  const targetPos = useRef(new THREE.Vector3(12, 14, 12));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_state, delta) => {
    if (cameraMode === 'room-focus' && roomId && house) {
      const room = house.rooms.find((r) => r.id === roomId);
      if (room) {
        targetLookAt.current.set(room.position.x, room.size.height / 2, room.position.z);
        targetPos.current.set(
          room.position.x + 5,
          room.size.height + 4,
          room.position.z + 5,
        );
      }
    } else {
      // Overview defaults
      targetPos.current.set(12, 14, 12);
      targetLookAt.current.set(0, 0, 0);
    }

    const lerpSpeed = Math.min(delta * 2, 1);
    camera.position.lerp(targetPos.current, lerpSpeed);

    const currentLookAt = new THREE.Vector3();
    camera.getWorldDirection(currentLookAt).multiplyScalar(10).add(camera.position);
    currentLookAt.lerp(targetLookAt.current, lerpSpeed);
    camera.lookAt(targetLookAt.current);
  });

  return null;
}

// ---------------------------------------------------------------------------
// Ground plane
// ---------------------------------------------------------------------------
function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <meshStandardMaterial color="#D5CEBC" roughness={1} metalness={0} />
    </mesh>
  );
}

// ---------------------------------------------------------------------------
// Scene contents (inside Canvas)
// ---------------------------------------------------------------------------
function SceneContents() {
  const house = useProjectStore((s) => s.house);
  const hotspots = useProjectStore((s) => s.hotspots);
  const layers = useUIStore((s) => s.layers);
  const openDrawer = useUIStore((s) => s.openDrawer);
  const focusRoom = useFocusStore((s) => s.focusRoom);
  const setCameraMode = useUIStore((s) => s.setCameraMode);
  const activeRoomId = useFocusStore((s) => s.roomId);

  const handleRoomClick = useCallback(
    (roomId: string) => {
      focusRoom(roomId);
      setCameraMode('room-focus');
      openDrawer({ type: 'room', id: roomId });
    },
    [focusRoom, setCameraMode, openDrawer],
  );

  const handleHotspotClick = useCallback(
    (hotspotId: string) => {
      openDrawer({ type: 'hotspot', id: hotspotId });
    },
    [openDrawer],
  );

  return (
    <>
      {/* Lights */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[8, 12, 6]}
        intensity={1.1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />

      {/* Fog */}
      <fog attach="fog" args={['#E8E2D6', 25, 60]} />

      {/* Camera animation */}
      <CameraRig />

      {/* Controls */}
      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.12}
        minDistance={3}
        maxDistance={40}
        maxPolarAngle={Math.PI / 2.15}
        minPolarAngle={0.2}
      />

      {/* Ground */}
      <Ground />

      {/* Grid helper for spatial reference */}
      <gridHelper args={[60, 60, '#C4BBA8', '#C4BBA8']} position={[0, 0.005, 0]} />

      {/* Contact shadows */}
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.35}
        scale={40}
        blur={2}
        far={10}
        color="#4A4540"
      />

      {/* Environment lighting */}
      <Suspense fallback={null}>
        <Environment preset="sunset" />
      </Suspense>

      {/* Courtyards */}
      {house?.courtyards.map((courtyard) => (
        <Courtyard3D key={courtyard.id} courtyard={courtyard} />
      ))}

      {/* Rooms */}
      {house?.rooms.map((room) => (
        <Room3D
          key={room.id}
          room={room}
          isActive={activeRoomId === room.id}
          showLabel={layers.roomLabels}
          onClick={() => handleRoomClick(room.id)}
          onHover={() => {}}
        />
      ))}

      {/* Hotspots */}
      {layers.hotspots &&
        hotspots.map((hs) => (
          <HotspotMarker
            key={hs.id}
            hotspot={hs}
            onClick={() => handleHotspotClick(hs.id)}
          />
        ))}
    </>
  );
}

// ---------------------------------------------------------------------------
// Exported component
// ---------------------------------------------------------------------------
export function HouseScene() {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <Canvas
        shadows
        camera={{ position: [12, 14, 12], fov: 45, near: 0.1, far: 100 }}
        style={{ background: '#E8E2D6' }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <SceneContents />
        </Suspense>
      </Canvas>
    </div>
  );
}
