import React from 'react';
import { Canvas } from '@react-three/fiber';
import { ACESFilmicToneMapping } from 'three';
import { OrbitControls, Environment, SoftShadows, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom, TiltShift } from '@react-three/postprocessing';
import { OfficeEnvironment } from './Office';
import { AgentManager } from './Agents';
import { MOCK_AGENTS, COLORS } from '../constants';

export const World = ({ onAgentSelect, selectedAgentId }: { onAgentSelect: (id: string | null) => void, selectedAgentId: string | null }) => {
  return (
    <Canvas
      shadows
      camera={{ position: [20, 25, 20], fov: 30 }}
      dpr={[1, 2]}
      gl={{ antialias: true, toneMapping: ACESFilmicToneMapping, toneMappingExposure: 0.9 }}
    >
      <color attach="background" args={[COLORS.background]} />
      <fog attach="fog" args={[COLORS.background, 45, 100]} />

      {/* Lighting - Warm natural daylight */}
      <ambientLight intensity={0.3} color="#FFF8E7" />
      <directionalLight
        position={[10, 30, 15]}
        intensity={1.4}
        color="#FFF5E0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
        shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-20, 20, 20, -20]} />
      </directionalLight>

      {/* Warm fill light */}
      <directionalLight position={[-10, 15, -10]} intensity={0.3} color="#FFE8CC" />

      {/* Overhead skylight */}
      <directionalLight position={[0, 30, 0]} intensity={0.15} color="#FFFFFF" />

      {/* Warm interior reflections */}
      <Environment preset="apartment" blur={0.5} environmentIntensity={0.25} />

      {/* Shadows */}
      <SoftShadows size={15} focus={0.5} samples={12} />

      {/* Ground Contact Shadows */}
      <ContactShadows resolution={1024} scale={50} blur={2.5} opacity={0.15} far={10} color="#5C4A3A" />

      {/* Scene Content */}
      <group position={[0, -2, 0]}>
        <OfficeEnvironment />
        <AgentManager 
            agents={MOCK_AGENTS} 
            selectedId={selectedAgentId} 
            onSelect={(id) => onAgentSelect(id === selectedAgentId ? null : id)} 
        />
      </group>

      {/* Controls */}
      <OrbitControls 
        makeDefault 
        minPolarAngle={Math.PI / 6} 
        maxPolarAngle={Math.PI / 2.2}
        minDistance={15}
        maxDistance={60}
        enablePan={false}
        autoRotate={!selectedAgentId}
        autoRotateSpeed={0.8}
        enableDamping
      />

      {/* Post Processing - Subtle polish */}
      <EffectComposer disableNormalPass>
        {/* Soft bloom for a dreamy but clean look */}
        <Bloom luminanceThreshold={0.9} mipmapBlur intensity={0.15} radius={0.4} />
        <TiltShift focusArea={0.6} feather={0.3} /> 
      </EffectComposer>
    </Canvas>
  );
};