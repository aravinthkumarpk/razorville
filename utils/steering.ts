import { Vector3 } from 'three';

const MAX_SPEED = 2.0;
const MAX_FORCE = 0.05;
const SLOW_RADIUS = 3.0;

export const seek = (position: Vector3, target: Vector3, velocity: Vector3): Vector3 => {
  const desired = new Vector3().subVectors(target, position);
  desired.normalize().multiplyScalar(MAX_SPEED);
  const steer = new Vector3().subVectors(desired, velocity);
  steer.clampLength(0, MAX_FORCE);
  return steer;
};

export const arrive = (position: Vector3, target: Vector3, velocity: Vector3): Vector3 => {
  const desired = new Vector3().subVectors(target, position);
  const distance = desired.length();
  let speed = MAX_SPEED;
  
  if (distance < SLOW_RADIUS) {
    speed = MAX_SPEED * (distance / SLOW_RADIUS);
  }
  
  desired.normalize().multiplyScalar(speed);
  const steer = new Vector3().subVectors(desired, velocity);
  steer.clampLength(0, MAX_FORCE);
  return steer;
};

export const avoidObstacles = (
  position: Vector3,
  velocity: Vector3,
  obstacles: { x: number; z: number; radius: number }[],
  agentRadius: number = 0.4,
): Vector3 => {
  const avoidForce = new Vector3();

  for (const obs of obstacles) {
    const dx = position.x - obs.x;
    const dz = position.z - obs.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    const minDist = obs.radius + agentRadius;

    if (dist < minDist && dist > 0.001) {
      // Repel: stronger the closer we are
      const overlap = minDist - dist;
      const strength = overlap / minDist;
      avoidForce.x += (dx / dist) * strength * 0.15;
      avoidForce.z += (dz / dist) * strength * 0.15;
    }
  }

  avoidForce.clampLength(0, MAX_FORCE * 3);
  return avoidForce;
};

export const resolveCollisions = (
  position: Vector3,
  obstacles: { x: number; z: number; radius: number }[],
  agentRadius: number = 0.4,
): void => {
  for (const obs of obstacles) {
    const dx = position.x - obs.x;
    const dz = position.z - obs.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    const minDist = obs.radius + agentRadius;

    if (dist < minDist && dist > 0.001) {
      // Hard push out
      const pushX = (dx / dist) * (minDist - dist);
      const pushZ = (dz / dist) * (minDist - dist);
      position.x += pushX;
      position.z += pushZ;
    }
  }
};

export const wander = (velocity: Vector3, wanderAngle: number): { force: Vector3, angle: number } => {
  const circleDistance = 1.0; // Distance of the wander circle
  const circleRadius = 1.0;   // Radius of the wander circle
  const angleChange = 0.3;    // Random change magnitude

  const circleCenter = velocity.clone().normalize().multiplyScalar(circleDistance);
  
  const displacement = new Vector3(0, 0, -1);
  displacement.multiplyScalar(circleRadius);
  
  // Set displacement angle
  const newAngle = wanderAngle + (Math.random() * angleChange - angleChange * 0.5);
  
  displacement.applyAxisAngle(new Vector3(0, 1, 0), newAngle);
  
  const wanderForce = circleCenter.add(displacement);
  return { force: wanderForce.clampLength(0, MAX_FORCE), angle: newAngle };
};
