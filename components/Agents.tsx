import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Vector3, Group, MathUtils, Euler } from 'three';
import { Html, Text } from '@react-three/drei';
import { AgentData, SimAgent, ConnectorType } from '../types';
import { COLORS, OFFICE_LAYOUT, OBSTACLES, REPAIR_DESK, AGENT_ACTIVITIES } from '../constants';
import { seek, arrive, wander, avoidObstacles, resolveCollisions } from '../utils/steering';

// Module-level constants to avoid per-frame allocations
const WANDER_CENTER = new Vector3(0, 0, -1);
const _force = new Vector3();

// Helper to find position of a specific connector DESK
const getConnectorTarget = (type: ConnectorType): { pos: Vector3, rotation: number } => {
  const layout = OFFICE_LAYOUT[type];
  if (!layout) return { pos: new Vector3(0, 0, 0), rotation: 0 };

  // Position agent at the chair (0.7 units from desk center, matching chair placement)
  const chairOffset = 0.7;
  const x = layout.x + Math.sin(layout.rotation) * chairOffset;
  const z = layout.z + Math.cos(layout.rotation) * chairOffset;

  return { 
      pos: new Vector3(x, 0, z),
      rotation: layout.rotation + Math.PI // Face opposite to desk rotation to look at monitor
  };
};

// Helper to find position of a repair desk seat
const getRepairSeatTarget = (seatIndex: number): { pos: Vector3, rotation: number } => {
  const seat = REPAIR_DESK.seats[seatIndex] || REPAIR_DESK.seats[0];
  return {
    pos: new Vector3(seat.x, 0, seat.z),
    rotation: seat.rotation,
  };
};

// New Component: Active Monitor Overlay
// This renders a glowing screen interface at the exact position of the desk's monitor
const ActiveMonitor: React.FC<{ connector: ConnectorType; agent: SimAgent }> = ({ connector, agent }) => {
  const layout = OFFICE_LAYOUT[connector];
  if (!layout) return null;

  // Calculate Monitor Position in World Space
  // Desk Center: layout.x, layout.z
  // Monitor Group Offset (from Desk.tsx): [0, 1.05, -0.3]
  // Screen Mesh Offset (from Desk.tsx): [0, 0.35, 0.08]
  // Total Local Offset: [0, 1.4, -0.22] relative to desk center
  // Screen Rotation (from Desk.tsx): [-0.1, 0, 0] (Tilt X)
  
  const deskPos = new Vector3(layout.x, 0, layout.z);
  const localOffset = new Vector3(0, 1.4, -0.22);
  
  // Rotate offset by desk rotation
  localOffset.applyAxisAngle(new Vector3(0, 1, 0), layout.rotation);
  
  const monitorPos = deskPos.clone().add(localOffset);

  // Animation Refs
  const barRef = useRef<Group>(null);
  
  useFrame((state) => {
    if(barRef.current) {
        barRef.current.position.y = (Math.sin(state.clock.elapsedTime * 5) * 0.1) - 0.05;
        barRef.current.scale.x = 0.5 + Math.sin(state.clock.elapsedTime * 10) * 0.2;
    }
  });

  return (
    <group position={monitorPos} rotation={new Euler(-0.1, layout.rotation, 0, 'YXZ')}>
        {/* Dark screen background */}
        <mesh position={[0, 0, 0.005]}>
            <planeGeometry args={[0.73, 0.43]} />
            <meshBasicMaterial color="#111111" />
        </mesh>

        {/* Subtle category glow overlay */}
        <mesh position={[0, 0, 0.01]}>
            <planeGeometry args={[0.73, 0.43]} />
            <meshBasicMaterial color={agent.color} transparent opacity={0.08} />
        </mesh>

        {/* Header Bar — full width, top of screen */}
        <mesh position={[0, 0.16, 0.015]}>
            <planeGeometry args={[0.71, 0.06]} />
            <meshBasicMaterial color={agent.color} />
        </mesh>

        {/* Text: Agent Name — centered in header */}
        <Text
            position={[0, 0.16, 0.02]}
            fontSize={0.025}
            color="white"
            anchorX="center"
            anchorY="middle"
            maxWidth={0.65}
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
        >
            {agent.name.toUpperCase()}
        </Text>

        {/* Metric Value — large, centered */}
        <Text
            position={[0, 0.02, 0.02]}
            fontSize={0.08}
            color="white"
            anchorX="center"
            anchorY="middle"
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
        >
            {agent.metrics.value}
        </Text>

        {/* Metric Label — below value */}
        <Text
            position={[0, -0.06, 0.02]}
            fontSize={0.025}
            color="#94A3B8"
            anchorX="center"
            anchorY="middle"
            font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
        >
            {agent.metrics.label}
        </Text>

        {/* Animated Loading Bar — bottom of screen */}
        <group position={[0, -0.15, 0.015]} ref={barRef}>
             <mesh>
                <planeGeometry args={[0.5, 0.02]} />
                <meshBasicMaterial color={agent.color} />
             </mesh>
        </group>
    </group>
  )
}

// Rotating activity label that cycles through activity descriptions
const ActivityLabel = ({ state, seed }: { state: string; seed: number }) => {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const activities = AGENT_ACTIVITIES[state] || AGENT_ACTIVITIES.idle;
    // Start at a seed-based offset so agents don't all show the same text
    setIndex(Math.floor(seed * 100) % activities.length);
    if (activities.length <= 1) return;
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % activities.length);
    }, 3000 + seed * 1000); // Stagger intervals per agent
    return () => clearInterval(interval);
  }, [state, seed]);

  const activities = AGENT_ACTIVITIES[state] || AGENT_ACTIVITIES.idle;
  const text = activities[index % activities.length];

  return <span>{text}</span>;
};

const AgentMesh = ({ agent, isSelected }: { agent: SimAgent; isSelected: boolean }) => {
  const groupRef = useRef<Group>(null);
  const headRef = useRef<Group>(null);
  const bobOffset = useRef(Math.random() * 100);
  
  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // Bobbing animation based on state
    const time = state.clock.getElapsedTime();
    let yPos = 0.3; // Base height (legs + half body)
    
    // Default rotations
    let targetHeadY = 0;
    let targetHeadZ = 0;
    let targetHeadX = 0;
    let jitter = 0;

    if (agent.state === 'walking_to_cubicle' || agent.state === 'walking_to_queue' || agent.state === 'walking_to_repair') {
       // Walking Animation
       yPos += Math.sin((time + bobOffset.current) * 15) * 0.05; // Fast bob walk
       groupRef.current.rotation.x = 0.1; // Lean forward

       // Head looks slightly towards destination (simplified)
       targetHeadX = -0.1; // Chin down slightly

    } else if (agent.state === 'waiting_for_repair') {
       // Seated on repair stool — slumped, nervous
       yPos = 0.55; // Stool seat height

       // Subtle nervous fidget
       yPos += Math.sin(time * 4 + bobOffset.current) * 0.01;
       groupRef.current.rotation.x = 0.08; // Slight forward slump

       // Nervous head animation — looking around, looking down
       targetHeadX = 0.2 + Math.sin(time * 1.5 + bobOffset.current) * 0.1; // Head down
       targetHeadY = Math.sin(time * 0.8 + bobOffset.current) * 0.4; // Look around nervously
       targetHeadZ = Math.sin(time * 0.6 + bobOffset.current) * 0.05; // Slight tilt

    } else if (agent.state === 'working') {
       // Seated Working Animation — agent is on the chair
       yPos = 0.55; // Chair seat height

       // Subtle seated sway (typing motion)
       yPos += Math.sin(time * 3 + bobOffset.current) * 0.008;
       groupRef.current.rotation.x = 0;

       // Micro movements (typing jitter) — applied as absolute offset after lerp below
       jitter = Math.sin(time * 20) * 0.002;

       // Head focused on screen
       targetHeadX = 0.15; // Look down at monitor

       // Occasional scan
       if (Math.sin(time * 0.5 + bobOffset.current) > 0.8) {
         targetHeadY = Math.sin(time * 2) * 0.1;
       }

    } else {
       // Idle / Thinking Animation
       // Slower, deeper breathing bob
       yPos += Math.sin((time + bobOffset.current) * 2) * 0.02;
       groupRef.current.rotation.x = 0;

       // Head Animation: "Thinking"
       // 1. Look around slowly
       targetHeadY = Math.sin((time + bobOffset.current) * 0.5) * 0.5; // Look left/right
       
       // 2. Head Tilt (Contemplating)
       targetHeadZ = Math.sin((time + bobOffset.current) * 0.3) * 0.1;
       
       // 3. Occasional Nod (Decision made?)
       const nodTrigger = Math.sin((time + bobOffset.current) * 1.5);
       if (nodTrigger > 0.9) {
          targetHeadX = 0.15;
       }
    }
    
    // Apply Smooth Transitions
    // We need to sync with the passed prop position for X/Z, but add our Y offset.
    groupRef.current.position.x = MathUtils.lerp(groupRef.current.position.x, agent.position.x, 0.2) + jitter;
    groupRef.current.position.z = MathUtils.lerp(groupRef.current.position.z, agent.position.z, 0.2);
    // Faster Y lerp when hopping onto/off chair, normal lerp otherwise
    const yLerpSpeed = agent.state === 'working' || agent.state === 'walking_to_queue' || agent.state === 'waiting_for_repair' ? 0.15 : 0.1;
    groupRef.current.position.y = MathUtils.lerp(groupRef.current.position.y, yPos, yLerpSpeed);

    // Apply Body Rotation Logic (Facing direction)
    if (agent.state === 'waiting_for_repair') {
        // Face the repair desk (Math.PI = face toward negative Z = face the desk)
        const targetRot = Math.PI;
        let rotDiff = targetRot - groupRef.current.rotation.y;
        while (rotDiff > Math.PI) rotDiff -= Math.PI * 2;
        while (rotDiff < -Math.PI) rotDiff += Math.PI * 2;
        groupRef.current.rotation.y += rotDiff * delta * 5;
    } else if (agent.state === 'working' && agent.currentConnector) {
        const { rotation } = getConnectorTarget(agent.currentConnector);
        let rotDiff = rotation - groupRef.current.rotation.y;
        while (rotDiff > Math.PI) rotDiff -= Math.PI * 2;
        while (rotDiff < -Math.PI) rotDiff += Math.PI * 2;
        groupRef.current.rotation.y += rotDiff * delta * 5;
    } else if (agent.velocity.lengthSq() > 0.01) {
        const targetRotation = Math.atan2(agent.velocity.x, agent.velocity.z);
        let rotDiff = targetRotation - groupRef.current.rotation.y;
        while (rotDiff > Math.PI) rotDiff -= Math.PI * 2;
        while (rotDiff < -Math.PI) rotDiff += Math.PI * 2;
        groupRef.current.rotation.y += rotDiff * delta * 10;
    }
    
    // Apply Head Rotation
    if (headRef.current) {
        headRef.current.rotation.x = MathUtils.lerp(headRef.current.rotation.x, targetHeadX, delta * 5);
        headRef.current.rotation.y = MathUtils.lerp(headRef.current.rotation.y, targetHeadY, delta * 5);
        headRef.current.rotation.z = MathUtils.lerp(headRef.current.rotation.z, targetHeadZ, delta * 5);
    }
  });

  const categoryColors = {
    'Reduce Losses': COLORS.category.reduceLosses,
    'Grow Revenue': COLORS.category.growRevenue,
    'Get Insights': COLORS.category.getInsights,
    'Manage Cash': COLORS.category.manageCash,
  };
  const colorSet = categoryColors[agent.category];

  return (
    <group ref={groupRef}>
      {/* Selection Ring */}
      {isSelected && (
        <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, -0.28, 0]}>
            <ringGeometry args={[0.5, 0.6, 32]} />
            <meshBasicMaterial color={COLORS.primary} opacity={0.6} transparent />
        </mesh>
      )}

      {/* Body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <capsuleGeometry args={[0.15, 0.25, 4, 16]} />
        <meshStandardMaterial 
            color={colorSet.primary} 
            roughness={0.3}
            metalness={0.1}
        />
      </mesh>

      {/* Head Group - Moving independently */}
      <group position={[0, 0.25, 0]} ref={headRef}>
        {/* Head Shape */}
        <mesh castShadow>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial 
                color={colorSet.primary} 
                roughness={0.3}
                metalness={0.1}
            />
        </mesh>

        {/* Face/Visor */}
        <mesh position={[0, 0, 0.12]}>
            <capsuleGeometry args={[0.08, 0.12, 4, 8]} />
            <meshStandardMaterial color="#3C3C3C" roughness={0.2} metalness={0.5} />
        </mesh>
      </group>

      {/* Arms (Show when working to simulate typing) */}
      {agent.state === 'working' && (
         <group>
             <mesh position={[0.2, 0.1, 0.15]} rotation={[1.2, 0, -0.2]}>
                <capsuleGeometry args={[0.04, 0.15]} />
                <meshStandardMaterial color={colorSet.primary} />
             </mesh>
             <mesh position={[-0.2, 0.1, 0.15]} rotation={[1.2, 0, 0.2]}>
                <capsuleGeometry args={[0.04, 0.15]} />
                <meshStandardMaterial color={colorSet.primary} />
             </mesh>
         </group>
      )}

      {/* Single floating label — status dot + activity */}
      <Html position={[0, 0.65, 0]} center distanceFactor={12} zIndexRange={[0, 0]} style={{pointerEvents: 'none'}}>
        <div className={`
            px-2.5 py-1 rounded-lg text-[9px] font-semibold whitespace-nowrap shadow-sm border
            flex items-center gap-1.5 transition-all duration-200
            ${isSelected ? 'scale-110' : 'scale-100'}
            ${agent.state === 'waiting_for_repair' || agent.state === 'walking_to_repair'
              ? 'bg-amber-50 border-amber-400 text-amber-800'
              : 'bg-white/95 border-stone-200 text-stone-600'}
        `}>
          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0
            ${agent.status === 'healthy' ? 'bg-green-500' : ''}
            ${agent.status === 'degraded' ? 'bg-yellow-500 animate-pulse' : ''}
            ${agent.status === 'failing' ? 'bg-red-500 animate-pulse' : ''}
            ${agent.status === 'paused' ? 'bg-slate-400' : ''}
          `}></div>
          <ActivityLabel state={agent.state} seed={bobOffset.current} />
        </div>
      </Html>
    </group>
  );
};

export const AgentManager = ({ agents, selectedId, onSelect }: { agents: AgentData[], selectedId: string | null, onSelect: (id: string) => void }) => {
  
  // Initialize Simulation Agents
  const simAgents = useMemo(() => {
    // Track occupied desks so each agent gets a unique seat
    const occupiedDesks = new Set<string>();
    // Track assigned repair seats
    let nextRepairSeat = 0;

    return agents.map((a): SimAgent => {
      const categoryColors = {
        'Reduce Losses': COLORS.category.reduceLosses,
        'Grow Revenue': COLORS.category.growRevenue,
        'Get Insights': COLORS.category.getInsights,
        'Manage Cash': COLORS.category.manageCash,
      };

      const isUnhealthy = a.status === 'degraded' || a.status === 'failing' || a.status === 'paused';

      // Non-healthy agents go to the repair desk
      if (isUnhealthy && nextRepairSeat < REPAIR_DESK.seats.length) {
        const seatIdx = nextRepairSeat++;
        const { pos } = getRepairSeatTarget(seatIdx);
        // Spawn near front door area (clear of lounge obstacles) for easy walk to repair desk
        return {
          ...a,
          position: new Vector3(2 + Math.random() * 2, 0, 13 + Math.random()),
          velocity: new Vector3(),
          targetPosition: pos,
          state: 'walking_to_repair' as const,
          color: categoryColors[a.category].primary,
          tint: categoryColors[a.category].tint,
          stateTimer: 999,
          wanderAngle: Math.random() * Math.PI * 2,
          currentConnector: undefined,
        };
      }

      // Pick an unoccupied connector desk for this agent
      let startConnector: ConnectorType | undefined;
      for (const c of a.connectors) {
        if (!occupiedDesks.has(c)) {
          startConnector = c as ConnectorType;
          break;
        }
      }

      // If all their connectors are taken, find any free desk
      if (!startConnector) {
        const allDesks = Object.keys(OFFICE_LAYOUT);
        for (const d of allDesks) {
          if (!occupiedDesks.has(d)) {
            startConnector = d as ConnectorType;
            break;
          }
        }
      }

      // If somehow every desk is taken, idle in lounge
      if (!startConnector) {
        return {
          ...a,
          position: new Vector3(Math.random() * 2 - 1, 0, Math.random() * 2 - 1),
          velocity: new Vector3(),
          targetPosition: null,
          state: 'idle' as const,
          color: categoryColors[a.category].primary,
          tint: categoryColors[a.category].tint,
          stateTimer: 2 + Math.random() * 3,
          wanderAngle: Math.random() * Math.PI * 2,
          currentConnector: undefined,
        };
      }

      occupiedDesks.add(startConnector);
      const { pos } = getConnectorTarget(startConnector);

      return {
        ...a,
        position: pos.clone(),
        velocity: new Vector3(),
        targetPosition: null,
        state: 'working',
        color: categoryColors[a.category].primary,
        tint: categoryColors[a.category].tint,
        stateTimer: 3 + Math.random() * 6,
        wanderAngle: Math.random() * Math.PI * 2,
        currentConnector: startConnector,
      };
    });
  }, [agents]);

  // Logic Loop
  useFrame((state, delta) => {
    simAgents.forEach(agent => {
        agent.stateTimer -= delta;

        // State Machine
        if (agent.stateTimer <= 0) {
            if (agent.state === 'idle') {
                // Non-healthy agents should not work — redirect to repair
                const isUnhealthy = agent.status === 'degraded' || agent.status === 'failing' || agent.status === 'paused';
                if (isUnhealthy) {
                    // Find a repair seat (pick first available)
                    const seatIdx = Math.min(2, Math.floor(Math.random() * REPAIR_DESK.seats.length));
                    const { pos } = getRepairSeatTarget(seatIdx);
                    agent.targetPosition = pos;
                    agent.state = 'walking_to_repair';
                    agent.stateTimer = 999;
                    // Cache filtered obstacles excluding repair seat
                    (agent as any)._cachedObstacles = OBSTACLES.filter(o => {
                        const dx = Math.abs(o.x - pos.x);
                        const dz = Math.abs(o.z - pos.z);
                        return !(dx < 0.5 && dz < 0.5);
                    });
                } else if (agent.connectors.length > 0 && Math.random() > 0.3) {
                    const targetConn = agent.connectors[Math.floor(Math.random() * agent.connectors.length)];
                    const target = getConnectorTarget(targetConn);
                    agent.targetPosition = target.pos;
                    agent.state = 'walking_to_cubicle';
                    agent.currentConnector = targetConn;
                    // Cache filtered obstacles excluding target desk
                    const layout = OFFICE_LAYOUT[targetConn];
                    if (layout) {
                        (agent as any)._cachedObstacles = OBSTACLES.filter(o =>
                            !(Math.abs(o.x - layout.x) < 0.1 && Math.abs(o.z - layout.z) < 0.1)
                        );
                    }
                } else {
                    agent.stateTimer = 2 + Math.random() * 3; // Stay idle
                }
            } else if (agent.state === 'walking_to_cubicle') {
                 agent.state = 'working';
                 agent.stateTimer = 5 + Math.random() * 8; // Work duration
            } else if (agent.state === 'working') {
                 // Finish work
                 agent.state = 'walking_to_queue';
                 agent.targetPosition = WANDER_CENTER.clone(); // Back to wander area
            } else if (agent.state === 'walking_to_queue') {
                agent.state = 'idle';
                agent.stateTimer = 3 + Math.random() * 5;
                agent.currentConnector = undefined;
                (agent as any)._cachedObstacles = undefined;
            } else if (agent.state === 'walking_to_repair') {
                // Arrived at repair desk — sit and wait
                agent.state = 'waiting_for_repair';
                agent.stateTimer = 999; // Wait indefinitely
            }
            // waiting_for_repair: stays indefinitely, no timer transition
        }

        // Steering Logic
        const isStationary = agent.state === 'working' || agent.state === 'waiting_for_repair';
        _force.set(0, 0, 0);

        // Use cached filtered obstacles (computed on state transitions below)
        const activeObstacles = (agent as any)._cachedObstacles ?? OBSTACLES;

        if (agent.state === 'idle') {
            // Wander near center — offset slightly south to avoid sofa trap
            const { force: wanderForce, angle } = wander(agent.velocity, agent.wanderAngle || 0);
            agent.wanderAngle = angle;
            _force.add(wanderForce);

            // Keep within wander radius
            if (agent.position.distanceTo(WANDER_CENTER) > 3.5) {
                _force.add(seek(agent.position, WANDER_CENTER, agent.velocity));
            }
        } else if ((agent.state === 'walking_to_cubicle' || agent.state === 'walking_to_queue' || agent.state === 'walking_to_repair') && agent.targetPosition) {
            _force.add(arrive(agent.position, agent.targetPosition, agent.velocity));

            // Check arrival
            if (agent.position.distanceTo(agent.targetPosition) < 0.2) {
                // Advance state immediately if arrived
                agent.stateTimer = 0;
            }
        }

        // Obstacle avoidance steering (skip when stationary)
        if (!isStationary) {
            _force.add(avoidObstacles(agent.position, agent.velocity, activeObstacles));

            // Agent-to-agent separation + lateral deflection for head-on collisions
            const AGENT_RADIUS = 0.35;
            const SEPARATION_DIST = AGENT_RADIUS * 2 + 0.2;
            for (const other of simAgents) {
                if (other.id === agent.id) continue;
                // Skip stationary agents from head-on detection (but still separate)
                const otherStationary = other.state === 'working' || other.state === 'waiting_for_repair';

                const dx = agent.position.x - other.position.x;
                const dz = agent.position.z - other.position.z;
                const dist = Math.sqrt(dx * dx + dz * dz);
                if (dist < SEPARATION_DIST && dist > 0.001) {
                    const strength = (SEPARATION_DIST - dist) / SEPARATION_DIST;
                    // Radial separation
                    _force.x += (dx / dist) * strength * 0.08;
                    _force.z += (dz / dist) * strength * 0.08;

                    // Lateral deflection to break head-on deadlocks
                    if (!otherStationary && agent.velocity.lengthSq() > 0.01 && other.velocity.lengthSq() > 0.01) {
                        // Check if heading toward each other (dot product of velocities)
                        const dotVel = agent.velocity.x * other.velocity.x + agent.velocity.z * other.velocity.z;
                        if (dotVel < -0.01) {
                            // Head-on: add perpendicular sidestep force
                            // Perpendicular to connecting line: (-dz, dx)
                            const perpX = -dz / dist;
                            const perpZ = dx / dist;
                            // Use ID comparison for consistent sidestep direction
                            const side = agent.id < other.id ? 1 : -1;
                            _force.x += perpX * side * strength * 0.15;
                            _force.z += perpZ * side * strength * 0.15;
                        }
                    }
                }
            }
        }

        // Apply Physics
        if (!isStationary) {
            agent.velocity.add(_force);
            agent.velocity.clampLength(0, 2.0); // Max Speed
            _force.copy(agent.velocity).multiplyScalar(delta);
            agent.position.add(_force);
            agent.position.y = 0; // Keep on floor

            // Hard collision resolution — uses same filtered obstacles as steering
            resolveCollisions(agent.position, activeObstacles);

            // Hard agent-agent collision resolution with lateral jitter
            const AGENT_MIN_DIST = 0.6;
            for (const other of simAgents) {
                if (other.id === agent.id) continue;
                const dx = agent.position.x - other.position.x;
                const dz = agent.position.z - other.position.z;
                const dist = Math.sqrt(dx * dx + dz * dz);
                if (dist < AGENT_MIN_DIST && dist > 0.001) {
                    const push = (AGENT_MIN_DIST - dist) * 0.5;
                    // Add 15% lateral component to break symmetry
                    const lateralSign = agent.id < other.id ? 1 : -1;
                    agent.position.x += (dx / dist) * push + (-dz / dist) * push * 0.15 * lateralSign;
                    agent.position.z += (dz / dist) * push + (dx / dist) * push * 0.15 * lateralSign;
                }
            }

            // Boundary clamping — keep agents inside office walls (glass walls at ±15)
            const BOUNDARY = 14;
            agent.position.x = MathUtils.clamp(agent.position.x, -BOUNDARY, BOUNDARY);
            agent.position.z = MathUtils.clamp(agent.position.z, -BOUNDARY, BOUNDARY);
        } else {
             agent.velocity.set(0,0,0);
        }
    });
  });

  return (
    <group>
      {/* Agents */}
      {simAgents.map((agent) => (
        <group 
            key={agent.id} 
            onClick={(e) => { e.stopPropagation(); onSelect(agent.id); }}
            onPointerOver={() => document.body.style.cursor = 'pointer'}
            onPointerOut={() => document.body.style.cursor = 'default'}
        >
            <AgentMesh agent={agent} isSelected={selectedId === agent.id} />
        </group>
      ))}

      {/* Active Monitors Overlays */}
      {simAgents.map((agent) => (
         agent.state === 'working' && agent.currentConnector ? (
            <ActiveMonitor 
                key={`${agent.id}-monitor`}
                connector={agent.currentConnector} 
                agent={agent} 
            />
         ) : null
      ))}
    </group>
  );
};
