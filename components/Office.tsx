import React from 'react';
import { Vector3, Color, DoubleSide } from 'three';
import { Text, Box, RoundedBox, Cylinder, Html } from '@react-three/drei';
import { COLORS, CONNECTOR_DATA, CONNECTOR_ICONS, OFFICE_LAYOUT } from '../constants';

// --- Plant Components ---

const Plant = ({ position, scale = 1, variant = 'bush' }: { position: [number, number, number], scale?: number, variant?: 'bush' | 'tall' | 'fern' | 'succulent' }) => (
  <group position={position} scale={[scale, scale, scale]}>
    {/* Terracotta Pot */}
    <mesh position={[0, 0.4, 0]} castShadow>
      <cylinderGeometry args={[0.35, 0.25, 0.8, 16]} />
      <meshStandardMaterial color={COLORS.furniture.pot} roughness={0.85} />
    </mesh>
    {/* Pot Rim */}
    <mesh position={[0, 0.8, 0]}>
      <cylinderGeometry args={[0.38, 0.35, 0.06, 16]} />
      <meshStandardMaterial color={COLORS.furniture.potDark} roughness={0.85} />
    </mesh>
    {/* Soil */}
    <mesh position={[0, 0.78, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.3, 16]} />
      <meshStandardMaterial color="#5D4037" />
    </mesh>
    {/* Leaves by variant */}
    {variant === 'bush' && (
      <group position={[0, 0.8, 0]}>
        <mesh position={[0, 0.4, 0]} castShadow>
          <dodecahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color={COLORS.furniture.plant} roughness={0.8} />
        </mesh>
        <mesh position={[0.2, 0.6, 0.2]} castShadow>
          <dodecahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color={COLORS.furniture.plant} roughness={0.8} />
        </mesh>
        <mesh position={[-0.2, 0.3, -0.2]} castShadow>
          <dodecahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color={COLORS.furniture.plantDark} roughness={0.8} />
        </mesh>
        <mesh position={[0.1, 0.8, -0.1]} castShadow>
          <dodecahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial color={COLORS.furniture.plantLight} roughness={0.8} />
        </mesh>
      </group>
    )}
    {variant === 'tall' && (
      <group position={[0, 0.8, 0]}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.08, 1.0, 8]} />
          <meshStandardMaterial color="#8B6914" roughness={0.9} />
        </mesh>
        <mesh position={[0, 1.1, 0]} castShadow>
          <dodecahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color={COLORS.furniture.plant} roughness={0.8} />
        </mesh>
        <mesh position={[0.15, 1.3, 0.1]} castShadow>
          <dodecahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color={COLORS.furniture.plantDark} roughness={0.8} />
        </mesh>
      </group>
    )}
    {variant === 'fern' && (
      <group position={[0, 0.8, 0]}>
        {[0, 1.2, 2.4, 3.6, 4.8].map((angle, i) => (
          <mesh key={i} position={[Math.cos(angle) * 0.2, 0.15, Math.sin(angle) * 0.2]}
                rotation={[0.3, angle, 0.5]} castShadow>
            <sphereGeometry args={[0.15, 8, 4]} />
            <meshStandardMaterial color={COLORS.furniture.plantLight} roughness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 0.3, 0]} castShadow>
          <dodecahedronGeometry args={[0.25, 0]} />
          <meshStandardMaterial color={COLORS.furniture.plant} roughness={0.8} />
        </mesh>
      </group>
    )}
    {variant === 'succulent' && (
      <group position={[0, 0.75, 0]}>
        <mesh position={[0, 0.15, 0]} castShadow>
          <dodecahedronGeometry args={[0.2, 0]} />
          <meshStandardMaterial color="#66BB6A" roughness={0.7} />
        </mesh>
        <mesh position={[0.1, 0.1, 0.1]} castShadow>
          <dodecahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial color="#81C784" roughness={0.7} />
        </mesh>
      </group>
    )}
  </group>
);

const HangingPlant = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    <mesh position={[0, 0.3, 0]}>
      <cylinderGeometry args={[0.02, 0.02, 0.6, 6]} />
      <meshStandardMaterial color={COLORS.furniture.metalFrame} />
    </mesh>
    <mesh position={[0, 0, 0]} castShadow>
      <cylinderGeometry args={[0.3, 0.2, 0.4, 12]} />
      <meshStandardMaterial color={COLORS.furniture.pot} roughness={0.85} />
    </mesh>
    {[0, 1.0, 2.0, 3.0, 4.0, 5.0].map((angle, i) => (
      <mesh key={i} position={[Math.cos(angle) * 0.3, -0.2 - i * 0.05, Math.sin(angle) * 0.3]} castShadow>
        <dodecahedronGeometry args={[0.12 + (i % 3) * 0.03, 0]} />
        <meshStandardMaterial color={i % 2 === 0 ? COLORS.furniture.plant : COLORS.furniture.plantLight} roughness={0.8} />
      </mesh>
    ))}
    <mesh position={[0, -0.1, 0]} castShadow>
      <dodecahedronGeometry args={[0.25, 0]} />
      <meshStandardMaterial color={COLORS.furniture.plantDark} roughness={0.8} />
    </mesh>
  </group>
);

// --- Furniture Components ---

const Bookshelf = ({ position, rotation = 0 }: { position: Vector3, rotation?: number }) => (
    <group position={position} rotation={[0, rotation, 0]}>
        <Box args={[2, 2.5, 0.5]} position={[0, 1.25, 0]} castShadow receiveShadow>
             <meshStandardMaterial color={COLORS.furniture.plywood} roughness={0.7} />
        </Box>
        <Box args={[1.8, 0.6, 0.4]} position={[0, 1.8, 0.1]}>
             <meshStandardMaterial color={COLORS.furniture.plywoodLight} />
        </Box>
        <Box args={[1.8, 0.6, 0.4]} position={[0, 0.8, 0.1]}>
             <meshStandardMaterial color={COLORS.furniture.plywoodLight} />
        </Box>
        <group position={[-0.6, 1.8, 0.2]}>
             <Box args={[0.1, 0.4, 0.3]} position={[0, -0.1, 0]}><meshStandardMaterial color={COLORS.category.growRevenue.primary} /></Box>
             <Box args={[0.1, 0.4, 0.3]} position={[0.12, -0.1, 0]}><meshStandardMaterial color={COLORS.category.manageCash.primary} /></Box>
             <Box args={[0.1, 0.4, 0.3]} position={[0.24, -0.1, 0]}><meshStandardMaterial color="#D4C5B0" /></Box>
        </group>
         <group position={[0.4, 0.8, 0.2]}>
             <Box args={[0.15, 0.45, 0.3]} position={[0, -0.05, 0]}><meshStandardMaterial color={COLORS.category.getInsights.primary} /></Box>
             <Box args={[0.1, 0.4, 0.3]} position={[0.15, -0.05, 0]} rotation={[0,0, -0.1]}><meshStandardMaterial color="#B8AFA6" /></Box>
        </group>
        {/* Plant on top */}
        <Plant position={[0.5, 2.5, 0]} scale={0.4} variant="succulent" />
    </group>
);

const MeetingTable = ({ position }: { position: Vector3 }) => (
    <group position={position}>
        <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.8, 1.8, 0.05, 32]} />
            <meshStandardMaterial color={COLORS.furniture.desk} roughness={0.2} metalness={0.1} />
        </mesh>
        <mesh position={[0, 0.35, 0]} castShadow>
             <cylinderGeometry args={[0.2, 0.2, 0.7, 16]} />
             <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
             <cylinderGeometry args={[1, 1, 0.04, 32]} />
             <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.5} />
        </mesh>
        {[0, Math.PI / 2, Math.PI, -Math.PI / 2].map((rot, i) => (
             <group key={i} rotation={[0, rot, 0]}>
                 <group position={[0, 0, 1.4]} rotation={[0, Math.PI, 0]}>
                    <RoundedBox args={[0.6, 0.1, 0.6]} radius={0.05} smoothness={4} position={[0, 0.45, 0]} castShadow>
                        <meshStandardMaterial color={COLORS.furniture.chair} />
                    </RoundedBox>
                    <Box args={[0.05, 0.45, 0.05]} position={[-0.25, 0.225, -0.25]}><meshStandardMaterial color={COLORS.furniture.metalFrame} /></Box>
                    <Box args={[0.05, 0.45, 0.05]} position={[0.25, 0.225, -0.25]}><meshStandardMaterial color={COLORS.furniture.metalFrame} /></Box>
                    <Box args={[0.05, 0.45, 0.05]} position={[-0.25, 0.225, 0.25]}><meshStandardMaterial color={COLORS.furniture.metalFrame} /></Box>
                    <Box args={[0.05, 0.45, 0.05]} position={[0.25, 0.225, 0.25]}><meshStandardMaterial color={COLORS.furniture.metalFrame} /></Box>
                    <RoundedBox args={[0.6, 0.6, 0.1]} radius={0.05} smoothness={4} position={[0, 0.8, -0.25]} castShadow>
                        <meshStandardMaterial color={COLORS.furniture.chair} />
                    </RoundedBox>
                 </group>
             </group>
        ))}
        <mesh position={[0, 0.75, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.15, 0.15, 16]} />
            <meshStandardMaterial color={COLORS.furniture.plywoodLight} />
        </mesh>
    </group>
)

const Partition = ({ position, rotation = 0, width = 4, variant = 'wood' }: { position: Vector3, rotation?: number, width?: number, variant?: 'wood' | 'glass' }) => (
    <group position={position} rotation={[0, rotation, 0]}>
        {/* Metal Frame */}
        <Box args={[width + 0.1, 1.55, 0.06]} position={[0, 0.775, 0]} castShadow>
             <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.6} roughness={0.3} />
        </Box>
        {/* Panel Fill */}
        <Box args={[width - 0.1, 1.4, 0.05]} position={[0, 0.75, 0]} castShadow>
          {variant === 'wood' ? (
            <meshStandardMaterial color={COLORS.furniture.plywood} roughness={0.7} />
          ) : (
            <meshStandardMaterial color={COLORS.furniture.glass} transparent opacity={0.2} roughness={0.05} metalness={0.1} />
          )}
        </Box>
        {/* Bottom rail */}
        <Box args={[width + 0.1, 0.05, 0.08]} position={[0, 0.02, 0]}>
             <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.6} roughness={0.3} />
        </Box>
    </group>
)

const GlassPartition = ({ position, rotation = 0, width = 3, height = 2.5 }: { position: Vector3, rotation?: number, width?: number, height?: number }) => (
  <group position={position} rotation={[0, rotation, 0]}>
    <Box args={[width, height, 0.04]} position={[0, height / 2, 0]} castShadow>
      <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
    </Box>
    <Box args={[width - 0.1, height - 0.1, 0.02]} position={[0, height / 2, 0]}>
      <meshStandardMaterial color="#E8F4FD" transparent opacity={0.12} roughness={0.02} metalness={0.1} />
    </Box>
    <Box args={[width, 0.03, 0.05]} position={[0, height * 0.6, 0]}>
      <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
    </Box>
  </group>
);

const CoffeeMaker = ({ position }: { position: Vector3 }) => (
  <group position={position}>
    <Box args={[0.3, 0.4, 0.3]} position={[0, 0.2, 0]} castShadow>
        <meshStandardMaterial color="#1f2937" roughness={0.2} metalness={0.5} />
    </Box>
    <Box args={[0.28, 0.1, 0.28]} position={[0, 0.45, 0]}>
        <meshStandardMaterial color="#1f2937" />
    </Box>
    <Box args={[0.28, 0.38, 0.05]} position={[0, 0.2, 0.15]}>
         <meshStandardMaterial color="#374151" />
    </Box>
    <Box args={[0.1, 0.05, 0.1]} position={[0, 0.3, 0.2]}>
         <meshStandardMaterial color="#d1d5db" metalness={0.8} />
    </Box>
    <Cylinder args={[0.06, 0.04, 0.08, 16]} position={[0, 0.04, 0.2]} castShadow>
         <meshStandardMaterial color="#ffffff" />
    </Cylinder>
    <Box args={[0.28, 0.02, 0.1]} position={[0, 0.01, 0.2]}>
         <meshStandardMaterial color="#9ca3af" metalness={0.6} />
    </Box>
    <mesh position={[0.1, 0.35, 0.18]}>
       <circleGeometry args={[0.01, 16]} />
       <meshBasicMaterial color="#ef4444" />
    </mesh>
  </group>
)

const CoffeeStation = ({ position, rotation = 0 }: { position: Vector3, rotation?: number }) => (
    <group position={position} rotation={[0, rotation, 0]}>
        <RoundedBox args={[1.5, 0.9, 0.6]} radius={0.05} smoothness={4} position={[0, 0.45, 0]} castShadow>
             <meshStandardMaterial color={COLORS.furniture.plywood} roughness={0.7} />
        </RoundedBox>
        <Box args={[1.6, 0.05, 0.7]} position={[0, 0.925, 0]} castShadow>
             <meshStandardMaterial color="#E0E0E0" roughness={0.15} metalness={0.05} />
        </Box>
        <CoffeeMaker position={new Vector3(0.3, 0.95, 0)} />
        <group position={[-0.4, 0.95, 0.1]}>
            <Cylinder args={[0.05, 0.05, 0.08, 16]} position={[0, 0.04, 0]}>
                 <meshStandardMaterial color="#ef4444" />
            </Cylinder>
            <Cylinder args={[0.05, 0.05, 0.08, 16]} position={[0.12, 0.04, -0.05]}>
                 <meshStandardMaterial color="#3b82f6" />
            </Cylinder>
            <Cylinder args={[0.05, 0.05, 0.08, 16]} position={[-0.05, 0.04, -0.1]}>
                 <meshStandardMaterial color="#10b981" />
            </Cylinder>
        </group>
    </group>
)

// --- Desk ---

interface DeskProps {
  type: string;
  position: Vector3;
  rotation: number;
}

const Desk = ({ type, position, rotation }: DeskProps) => {
  const data = CONNECTOR_DATA[type];

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RoundedBox args={[2.2, 0.08, 1.2]} radius={0.02} smoothness={4} position={[0, 1.0, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={COLORS.furniture.desk} roughness={0.2} />
      </RoundedBox>

      {/* Dark metal legs */}
      <Cylinder args={[0.04, 0.04, 1.0]} position={[-1, 0.5, 0.5]} castShadow><meshStandardMaterial color="#4A4A4A" metalness={0.7} /></Cylinder>
      <Cylinder args={[0.04, 0.04, 1.0]} position={[1, 0.5, 0.5]} castShadow><meshStandardMaterial color="#4A4A4A" metalness={0.7} /></Cylinder>
      <Cylinder args={[0.04, 0.04, 1.0]} position={[-1, 0.5, -0.5]} castShadow><meshStandardMaterial color="#4A4A4A" metalness={0.7} /></Cylinder>
      <Cylinder args={[0.04, 0.04, 1.0]} position={[1, 0.5, -0.5]} castShadow><meshStandardMaterial color="#4A4A4A" metalness={0.7} /></Cylinder>

      <RoundedBox args={[2.2, 0.35, 0.05]} radius={0.02} smoothness={2} position={[0, 1.2, -0.55]} castShadow>
        <meshStandardMaterial color={COLORS.furniture.wood} />
      </RoundedBox>

      <group position={[0, 1.04, 0]}>
         <Box args={[0.6, 0.02, 0.25]} position={[0, 0, -0.2]}>
            <meshStandardMaterial color="#4A4A4A" />
         </Box>
         <Box args={[0.1, 0.03, 0.15]} position={[0.45, 0, -0.2]}>
            <meshStandardMaterial color="#333333" />
         </Box>
         <Box args={[0.3, 0.04, 0.4]} position={[-0.6, 0, 0]} rotation={[0, 0.2, 0]}>
            <meshStandardMaterial color="#F0EDE8" />
         </Box>
         <group position={[0.7, 0, 0.1]}>
             <cylinderGeometry args={[0.06, 0.06, 0.12]} />
             <meshStandardMaterial color="#ef4444" />
         </group>
      </group>

      <group position={[0, 1.05, -0.3]}>
        <Box args={[0.1, 0.2, 0.1]} position={[0, 0.1, 0]}>
          <meshStandardMaterial color="#333" />
        </Box>
        <Box args={[0.8, 0.5, 0.05]} position={[0, 0.35, 0.05]} rotation={[-0.1, 0, 0]}>
          <meshStandardMaterial color="#111" />
        </Box>
        <mesh position={[0, 0.35, 0.08]} rotation={[-0.1, 0, 0]}>
          <planeGeometry args={[0.75, 0.45]} />
          <meshStandardMaterial color="#0a0a0a" roughness={0.2} />
        </mesh>
      </group>

      {/* Chair — dark frame, uses chair color from constants (now mustard for meeting, black for desk) */}
      <group position={[0, 0, 0.7]} rotation={[0, Math.PI, 0]}>
        <mesh position={[0, 0.1, 0]}>
             <cylinderGeometry args={[0.35, 0.35, 0.05]} />
             <meshStandardMaterial color={COLORS.furniture.metalFrame} />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 0.4]} />
            <meshStandardMaterial color="#666" metalness={0.5} />
        </mesh>
        <RoundedBox args={[0.6, 0.1, 0.6]} radius={0.1} smoothness={4} position={[0, 0.5, 0]} castShadow>
          <meshStandardMaterial color="#1a1a1a" />
        </RoundedBox>
         <RoundedBox args={[0.5, 0.6, 0.1]} radius={0.1} smoothness={4} position={[0, 0.8, -0.25]} castShadow>
          <meshStandardMaterial color="#1a1a1a" />
        </RoundedBox>
      </group>

      {/* Connector label with logo — transform keeps it in the desk's 3D plane */}
      <Html position={[0, 2.0, 0]} center transform zIndexRange={[0, 0]} style={{pointerEvents: 'none'}}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0,
          transform: 'scale(0.5)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: '#fff',
            borderRadius: '14px',
            padding: '5px 14px 5px 6px',
            border: `2.5px solid ${data.primaryColor}`,
            boxShadow: `0 2px 12px ${data.primaryColor}40, 0 1px 3px rgba(0,0,0,0.08)`,
            whiteSpace: 'nowrap',
          }}>
            <div style={{
              width: 28,
              height: 28,
              borderRadius: '8px',
              background: `${data.primaryColor}15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              flexShrink: 0,
            }}>
              <img
                src={CONNECTOR_ICONS[type] || ''}
                alt={data.name}
                style={{ width: 20, height: 20, objectFit: 'contain' }}
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            </div>
            <span style={{
              fontSize: 16,
              fontWeight: 800,
              color: '#1a1a1a',
              fontFamily: 'Inter, system-ui, sans-serif',
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
            }}>
              {data.name}
            </span>
          </div>
          {/* Downward pointer anchoring label to desk */}
          <div style={{
            width: 0,
            height: 0,
            borderLeft: '8px solid transparent',
            borderRight: '8px solid transparent',
            borderTop: `8px solid ${data.primaryColor}`,
          }} />
        </div>
      </Html>
    </group>
  );
};

// --- Lounge Area ---

const LoungeArea = () => {
  const segments = 8;
  const sofaRadius = 2.8;
  const startAngle = -Math.PI * 0.2;
  const endAngle = Math.PI * 1.2;
  const angleStep = (endAngle - startAngle) / segments;

  return (
    <group position={[0, 0, 4]}>
      {/* Circular rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[4.5, 32]} />
        <meshStandardMaterial color={COLORS.furniture.rug} roughness={0.95} />
      </mesh>

      {/* Coffee Table */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.8, 0.8, 0.6, 32]} />
        <meshStandardMaterial color={COLORS.furniture.plywood} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.61, 0]} castShadow>
        <cylinderGeometry args={[0.82, 0.82, 0.02, 32]} />
        <meshStandardMaterial color={COLORS.furniture.plywoodLight} roughness={0.4} />
      </mesh>
      <mesh position={[0.2, 0.62, 0.1]}>
         <cylinderGeometry args={[0.08, 0.08, 0.15]} />
         <meshStandardMaterial color="white" />
      </mesh>

      {/* Curved Mustard Yellow Sofa */}
      {Array.from({ length: segments }, (_, i) => {
        const angle = startAngle + i * angleStep + angleStep / 2;
        const x = Math.cos(angle) * sofaRadius;
        const z = Math.sin(angle) * sofaRadius;
        return (
          <group key={i}>
            <RoundedBox
              args={[1.4, 0.5, 1.0]}
              radius={0.15}
              smoothness={4}
              position={[x, 0.35, z]}
              rotation={[0, -angle + Math.PI / 2, 0]}
              castShadow
            >
              <meshStandardMaterial color={COLORS.furniture.sofa} roughness={0.7} />
            </RoundedBox>
            <RoundedBox
              args={[1.4, 0.6, 0.3]}
              radius={0.1}
              smoothness={4}
              position={[
                Math.cos(angle) * (sofaRadius + 0.5),
                0.7,
                Math.sin(angle) * (sofaRadius + 0.5)
              ]}
              rotation={[0, -angle + Math.PI / 2, 0]}
              castShadow
            >
              <meshStandardMaterial color={COLORS.furniture.sofaCushion} roughness={0.75} />
            </RoundedBox>
          </group>
        );
      })}
    </group>
  );
};

// --- Architectural Components ---

const GlobePendantLight = ({ position, cableLength = 2, hasLight = false }: { position: [number, number, number], cableLength?: number, hasLight?: boolean }) => (
  <group position={position}>
    <mesh position={[0, cableLength / 2, 0]}>
      <cylinderGeometry args={[0.01, 0.01, cableLength, 4]} />
      <meshStandardMaterial color={COLORS.furniture.metalFrame} />
    </mesh>
    <mesh castShadow>
      <sphereGeometry args={[0.25, 16, 16]} />
      <meshStandardMaterial color="#FFFDF5" roughness={0.3} emissive="#FFF8E7" emissiveIntensity={0.4} />
    </mesh>
    {hasLight && <pointLight intensity={0.3} distance={8} color="#FFF5E0" decay={2} />}
  </group>
);

const GlobePendantCluster = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    <GlobePendantLight position={[0, 0, 0]} cableLength={2.0} hasLight />
    <GlobePendantLight position={[0.6, 0.3, 0.3]} cableLength={2.5} hasLight />
    <GlobePendantLight position={[-0.5, -0.2, 0.4]} cableLength={1.8} hasLight />
    <GlobePendantLight position={[0.3, 0.5, -0.5]} cableLength={3.0} />
    <GlobePendantLight position={[-0.4, -0.1, -0.3]} cableLength={2.2} />
    <GlobePendantLight position={[0.7, 0.4, -0.2]} cableLength={2.7} />
    <GlobePendantLight position={[-0.2, 0.6, 0.6]} cableLength={1.5} />
  </group>
);

const IndustrialCeiling = () => (
  <group position={[0, 10, 0]}>
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[30, 30]} />
      <meshStandardMaterial color={COLORS.furniture.concrete} roughness={0.9} />
    </mesh>
    {/* Beams along X */}
    {[-10, -5, 0, 5, 10].map((z, i) => (
      <Box key={`bx-${i}`} args={[30, 0.8, 0.6]} position={[0, -0.4, z]}>
        <meshStandardMaterial color="#888888" roughness={0.85} />
      </Box>
    ))}
    {/* Cross beams along Z */}
    {[-10, 0, 10].map((x, i) => (
      <Box key={`bz-${i}`} args={[0.6, 0.6, 30]} position={[x, -0.3, 0]}>
        <meshStandardMaterial color="#888888" roughness={0.85} />
      </Box>
    ))}
    {/* Ductwork */}
    <mesh position={[0, -1.2, -3]} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.35, 0.35, 25, 12]} />
      <meshStandardMaterial color={COLORS.furniture.ductwork} metalness={0.6} roughness={0.3} />
    </mesh>
    <mesh position={[5, -1.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.25, 0.25, 8, 12]} />
      <meshStandardMaterial color={COLORS.furniture.ductwork} metalness={0.6} roughness={0.3} />
    </mesh>
    <mesh position={[-5, -1.2, 2]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.25, 0.25, 10, 12]} />
      <meshStandardMaterial color={COLORS.furniture.ductwork} metalness={0.6} roughness={0.3} />
    </mesh>
  </group>
);

const ArchedGlassWall = () => (
  <group position={[0, 0, -15]}>
    {/* Metal frame pillars */}
    <Box args={[0.3, 6, 0.3]} position={[-10, 3, 0]} castShadow>
      <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
    </Box>
    <Box args={[0.3, 6, 0.3]} position={[10, 3, 0]} castShadow>
      <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
    </Box>
    <Box args={[0.15, 6, 0.15]} position={[0, 3, 0]}>
      <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
    </Box>
    {/* Horizontal bars */}
    <Box args={[20, 0.1, 0.15]} position={[0, 3, 0]}>
      <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
    </Box>
    <Box args={[20, 0.1, 0.15]} position={[0, 5, 0]}>
      <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
    </Box>

    {/* Glass panes */}
    {[-5, 5].map((x, i) => (
      <Box key={i} args={[9.5, 5.8, 0.03]} position={[x, 3, 0]}>
        <meshStandardMaterial color="#E8F4FD" transparent opacity={0.1} roughness={0.02} metalness={0.1} />
      </Box>
    ))}

    {/* Garden behind glass */}
    <group position={[0, 0, -1.5]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]}>
        <planeGeometry args={[25, 8]} />
        <meshStandardMaterial color="#7CB342" roughness={0.9} />
      </mesh>
      {[-8, -4, 0, 4, 8].map((x, i) => (
        <group key={i} position={[x, 0, -4]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.15, 0.2, 1, 8]} />
            <meshStandardMaterial color="#5D4037" roughness={0.9} />
          </mesh>
          <mesh position={[0, 2, 0]} castShadow>
            <dodecahedronGeometry args={[2, 1]} />
            <meshStandardMaterial color="#388E3C" roughness={0.85} />
          </mesh>
          <mesh position={[0.5, 3, -0.5]} castShadow>
            <dodecahedronGeometry args={[1.5, 1]} />
            <meshStandardMaterial color="#2E7D32" roughness={0.85} />
          </mesh>
          <mesh position={[-0.3, 1, 0.3]} castShadow>
            <dodecahedronGeometry args={[1.2, 1]} />
            <meshStandardMaterial color="#43A047" roughness={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  </group>
);

// --- Front Glass Wall with Open Door ---

const FrontGlassWall = () => {
  const doorWidth = 6; // Wide open entrance
  const wallWidth = 15; // Total half-width
  const height = 10;
  const panelWidth = (wallWidth - doorWidth / 2); // Each side panel

  return (
    <group position={[0, 0, 15]}>
      {/* Left glass panel */}
      <group position={[-(doorWidth / 2 + panelWidth / 2), 0, 0]}>
        <Box args={[panelWidth, height, 0.05]} position={[0, height / 2, 0]}>
          <meshStandardMaterial color="#D4ECFA" transparent opacity={0.08} roughness={0.02} metalness={0.1} />
        </Box>
        {/* Vertical mullions */}
        {Array.from({ length: Math.floor(panelWidth / 4) + 1 }, (_, i) => (
          <Box key={`lv-${i}`} args={[0.08, height, 0.12]} position={[-panelWidth / 2 + i * 4, height / 2, 0]}>
            <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
          </Box>
        ))}
        {/* Horizontal mullions */}
        {[2.5, 5, 7.5].map((y, i) => (
          <Box key={`lh-${i}`} args={[panelWidth, 0.06, 0.1]} position={[0, y, 0]}>
            <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
          </Box>
        ))}
      </group>

      {/* Right glass panel */}
      <group position={[(doorWidth / 2 + panelWidth / 2), 0, 0]}>
        <Box args={[panelWidth, height, 0.05]} position={[0, height / 2, 0]}>
          <meshStandardMaterial color="#D4ECFA" transparent opacity={0.08} roughness={0.02} metalness={0.1} />
        </Box>
        {Array.from({ length: Math.floor(panelWidth / 4) + 1 }, (_, i) => (
          <Box key={`rv-${i}`} args={[0.08, height, 0.12]} position={[-panelWidth / 2 + i * 4, height / 2, 0]}>
            <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
          </Box>
        ))}
        {[2.5, 5, 7.5].map((y, i) => (
          <Box key={`rh-${i}`} args={[panelWidth, 0.06, 0.1]} position={[0, y, 0]}>
            <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
          </Box>
        ))}
      </group>

      {/* Door frame — two tall pillars + header beam */}
      <Box args={[0.15, height, 0.2]} position={[-doorWidth / 2, height / 2, 0]}>
        <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
      </Box>
      <Box args={[0.15, height, 0.2]} position={[doorWidth / 2, height / 2, 0]}>
        <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
      </Box>
      <Box args={[doorWidth + 0.15, 0.2, 0.2]} position={[0, height, 0]}>
        <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
      </Box>

      {/* Base rail (no rail across door opening) */}
      <Box args={[panelWidth, 0.3, 0.15]} position={[-(doorWidth / 2 + panelWidth / 2), 0.15, 0]}>
        <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.6} roughness={0.3} />
      </Box>
      <Box args={[panelWidth, 0.3, 0.15]} position={[(doorWidth / 2 + panelWidth / 2), 0.15, 0]}>
        <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.6} roughness={0.3} />
      </Box>

      {/* Top rail */}
      <Box args={[30, 0.15, 0.15]} position={[0, height, 0]}>
        <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.6} roughness={0.3} />
      </Box>
    </group>
  );
};

// --- Tile Grid ---

const TileGrid = () => (
  <group>
    {Array.from({ length: 21 }, (_, i) => {
      const pos = -20 + i * 2;
      return (
        <group key={`tile-${i}`}>
          <Box args={[40, 0.005, 0.03]} position={[0, 0, pos]}>
            <meshStandardMaterial color="#A09890" />
          </Box>
          <Box args={[0.03, 0.005, 40]} position={[pos, 0, 0]}>
            <meshStandardMaterial color="#A09890" />
          </Box>
        </group>
      );
    })}
  </group>
);

// --- Repair Desk ---

const RepairDesk = ({ position }: { position: Vector3 }) => (
  <group position={position}>
    {/* Workbench surface — dark industrial */}
    <RoundedBox args={[3.0, 0.1, 1.5]} radius={0.03} smoothness={4} position={[0, 0.9, 0]} castShadow receiveShadow>
      <meshStandardMaterial color="#4A4A4A" roughness={0.4} metalness={0.3} />
    </RoundedBox>

    {/* Heavy metal legs */}
    {[[-1.4, 0.65], [1.4, 0.65], [-1.4, -0.65], [1.4, -0.65]].map(([x, z], i) => (
      <Box key={i} args={[0.08, 0.9, 0.08]} position={[x, 0.45, z]} castShadow>
        <meshStandardMaterial color="#333333" metalness={0.7} roughness={0.3} />
      </Box>
    ))}

    {/* Warning stripe along front edge */}
    <Box args={[3.0, 0.06, 0.08]} position={[0, 0.93, 0.75]} castShadow>
      <meshStandardMaterial color="#F59E0B" roughness={0.5} />
    </Box>

    {/* Pegboard back panel */}
    <Box args={[3.0, 1.5, 0.08]} position={[0, 1.7, -0.75]} castShadow>
      <meshStandardMaterial color="#5C5C5C" roughness={0.8} />
    </Box>

    {/* Warning sign on pegboard */}
    <Box args={[1.2, 0.6, 0.02]} position={[0, 2.1, -0.7]}>
      <meshStandardMaterial color="#FEF3C7" roughness={0.5} />
    </Box>
    <Box args={[1.15, 0.55, 0.025]} position={[0, 2.1, -0.69]}>
      <meshStandardMaterial color="#F59E0B" roughness={0.5} />
    </Box>
    <Text
      position={[0, 2.15, -0.67]}
      fontSize={0.1}
      color="#78350F"
      anchorX="center"
      anchorY="middle"
      font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
    >
      NEEDS ATTENTION
    </Text>
    <Text
      position={[0, 2.0, -0.67]}
      fontSize={0.22}
      color="#78350F"
      anchorX="center"
      anchorY="middle"
    >
      ⚠
    </Text>

    {/* Tool shelf */}
    <Box args={[2.0, 0.05, 0.3]} position={[0, 1.3, -0.6]} castShadow>
      <meshStandardMaterial color="#666666" metalness={0.5} />
    </Box>
    {/* Tool objects */}
    <Box args={[0.15, 0.12, 0.1]} position={[-0.5, 1.38, -0.55]}>
      <meshStandardMaterial color="#EF4444" roughness={0.3} />
    </Box>
    <Box args={[0.1, 0.15, 0.1]} position={[0, 1.38, -0.55]}>
      <meshStandardMaterial color="#3B82F6" roughness={0.3} />
    </Box>
    <Box args={[0.12, 0.1, 0.1]} position={[0.5, 1.38, -0.55]}>
      <meshStandardMaterial color="#10B981" roughness={0.3} />
    </Box>

    {/* 3 stools for waiting agents */}
    {[-1, 0, 1].map((offset, i) => (
      <group key={i} position={[offset * 1.0, 0, 1.2]}>
        <Cylinder args={[0.25, 0.25, 0.04, 16]} position={[0, 0.08, 0]}>
          <meshStandardMaterial color="#333333" metalness={0.6} />
        </Cylinder>
        <Cylinder args={[0.04, 0.04, 0.4, 8]} position={[0, 0.28, 0]}>
          <meshStandardMaterial color="#555555" metalness={0.5} />
        </Cylinder>
        <Cylinder args={[0.22, 0.22, 0.06, 16]} position={[0, 0.5, 0]} castShadow>
          <meshStandardMaterial color="#F59E0B" roughness={0.6} />
        </Cylinder>
      </group>
    ))}

    {/* Pulsing warning light */}
    <mesh position={[1.3, 2.5, -0.7]}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshStandardMaterial color="#F59E0B" emissive="#F59E0B" emissiveIntensity={0.8} />
    </mesh>
    <pointLight position={[1.3, 2.5, -0.7]} intensity={0.15} distance={3} color="#F59E0B" />

    {/* Floating label */}
    <Text
      position={[0, 3.0, 0]}
      fontSize={0.3}
      color="#B45309"
      outlineWidth={0.015}
      outlineColor="#FDF6EC"
      font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
      anchorX="center"
      anchorY="middle"
    >
      Repair Desk
    </Text>
  </group>
);

// --- Main Scene ---

export const OfficeEnvironment = () => {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color={COLORS.floor} roughness={0.75} metalness={0.02} />
      </mesh>
      <TileGrid />

      {/* Industrial Ceiling */}
      <IndustrialCeiling />

      {/* Structural Pillars - concrete */}
      <Box args={[1, 10, 1]} position={[-14, 5, -14]} castShadow><meshStandardMaterial color={COLORS.furniture.concrete} roughness={0.85} /></Box>
      <Box args={[1, 10, 1]} position={[14, 5, -14]} castShadow><meshStandardMaterial color={COLORS.furniture.concrete} roughness={0.85} /></Box>
      <Box args={[1, 10, 1]} position={[-14, 5, 14]} castShadow><meshStandardMaterial color={COLORS.furniture.concrete} roughness={0.85} /></Box>
      <Box args={[1, 10, 1]} position={[14, 5, 14]} castShadow><meshStandardMaterial color={COLORS.furniture.concrete} roughness={0.85} /></Box>

      {/* Glass Curtain Walls - full height */}
      {[-15, 15].map((x, wi) => (
        <group key={`wall-${wi}`} position={[x, 0, 0]}>
          {/* Glass panes */}
          <Box args={[0.05, 10, 30]} position={[0, 5, 0]}>
            <meshStandardMaterial color="#D4ECFA" transparent opacity={0.08} roughness={0.02} metalness={0.1} />
          </Box>
          {/* Vertical mullions */}
          {[-12, -8, -4, 0, 4, 8, 12].map((z, i) => (
            <Box key={`vm-${i}`} args={[0.12, 10, 0.08]} position={[0, 5, z]}>
              <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
            </Box>
          ))}
          {/* Horizontal mullions */}
          {[2.5, 5, 7.5].map((y, i) => (
            <Box key={`hm-${i}`} args={[0.1, 0.06, 30]} position={[0, y, 0]}>
              <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.7} roughness={0.2} />
            </Box>
          ))}
          {/* Base rail */}
          <Box args={[0.15, 0.3, 30]} position={[0, 0.15, 0]}>
            <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.6} roughness={0.3} />
          </Box>
          {/* Top rail */}
          <Box args={[0.15, 0.15, 30]} position={[0, 10, 0]}>
            <meshStandardMaterial color={COLORS.furniture.metalFrame} metalness={0.6} roughness={0.3} />
          </Box>
        </group>
      ))}

      {/* Arched Glass Wall (back) */}
      <ArchedGlassWall />

      {/* Front Glass Wall with open door */}
      <FrontGlassWall />

      {/* Globe Pendant Lights */}
      <GlobePendantCluster position={[0, 9, 4]} />

      {/* Lounge */}
      <LoungeArea />

      {/* Bookshelves with plants on top */}
      <Bookshelf position={new Vector3(-5, 0, -14)} rotation={0} />
      <Bookshelf position={new Vector3(5, 0, -14)} rotation={0} />
      <Bookshelf position={new Vector3(-14, 0, 0)} rotation={Math.PI/2} />

      {/* Meeting Area */}
      <MeetingTable position={new Vector3(10, 0, 8)} />

      {/* Coffee Station */}
      <CoffeeStation position={new Vector3(-8, 0, 8)} rotation={Math.PI} />

      {/* Partitions */}
      <Partition position={new Vector3(0, 0, -2)} width={6} variant="wood" />
      <GlassPartition position={new Vector3(-5, 0, -5)} rotation={Math.PI / 2} width={3} />
      <GlassPartition position={new Vector3(5, 0, -5)} rotation={Math.PI / 2} width={3} />

      {/* Desks */}
      {Object.entries(OFFICE_LAYOUT).map(([key, layout]) => (
        <group key={key}>
          <Desk
            type={key}
            position={new Vector3(layout.x, 0, layout.z)}
            rotation={layout.rotation}
          />
        </group>
      ))}

      {/* Plants - varied types scattered throughout */}
      <Plant position={[-12, 0, -12]} scale={1.5} variant="tall" />
      <Plant position={[12, 0, -12]} scale={1.5} variant="tall" />
      <Plant position={[-12, 0, 12]} scale={1.5} variant="bush" />
      <Plant position={[12, 0, 12]} scale={1.5} variant="tall" />
      <Plant position={[-4, 0, 2]} scale={0.8} variant="fern" />
      <Plant position={[4, 0, 2]} scale={0.8} variant="succulent" />
      <Plant position={[-8, 0, -13]} scale={1.0} variant="bush" />
      <Plant position={[0, 0, -13]} scale={1.2} variant="tall" />
      <Plant position={[8, 0, -13]} scale={1.0} variant="fern" />
      <Plant position={[-10, 0, 8]} scale={0.7} variant="succulent" />
      <Plant position={[-6, 0, 10]} scale={1.0} variant="bush" />
      <Plant position={[12, 0, 10]} scale={0.9} variant="fern" />
      <Plant position={[8, 0, 10]} scale={0.7} variant="succulent" />
      <Plant position={[-13, 0, -6]} scale={1.0} variant="tall" />
      <Plant position={[-13, 0, 6]} scale={0.9} variant="bush" />
      <Plant position={[13, 0, -6]} scale={1.0} variant="fern" />
      <Plant position={[13, 0, 6]} scale={0.9} variant="tall" />

      {/* Hanging plants */}
      <HangingPlant position={[-3, 8, 5]} />
      <HangingPlant position={[3, 8.5, 5]} />
      <HangingPlant position={[0, 8, -5]} />
      <HangingPlant position={[-7, 8.5, 3]} />

      {/* Repair Desk */}
      <RepairDesk position={new Vector3(6, 0, 10)} />
    </group>
  );
};
