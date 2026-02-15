import { Vector3 } from 'three';

const MAX_SPEED = 2.0;
const MAX_FORCE = 0.05;
const SLOW_RADIUS = 3.0;

// Reusable temp vectors to avoid per-frame allocations
const _desired = new Vector3();
const _steer = new Vector3();
const _avoidForce = new Vector3();
const _circleCenter = new Vector3();
const _displacement = new Vector3();
const _yAxis = new Vector3(0, 1, 0);

export const seek = (position: Vector3, target: Vector3, velocity: Vector3): Vector3 => {
  _desired.subVectors(target, position).normalize().multiplyScalar(MAX_SPEED);
  _steer.subVectors(_desired, velocity).clampLength(0, MAX_FORCE);
  return _steer;
};

export const arrive = (position: Vector3, target: Vector3, velocity: Vector3): Vector3 => {
  _desired.subVectors(target, position);
  const distance = _desired.length();
  let speed = MAX_SPEED;

  if (distance < SLOW_RADIUS) {
    speed = MAX_SPEED * (distance / SLOW_RADIUS);
  }

  _desired.normalize().multiplyScalar(speed);
  _steer.subVectors(_desired, velocity).clampLength(0, MAX_FORCE);
  return _steer;
};

export const avoidObstacles = (
  position: Vector3,
  velocity: Vector3,
  obstacles: { x: number; z: number; radius: number }[],
  agentRadius: number = 0.4,
): Vector3 => {
  _avoidForce.set(0, 0, 0);

  for (const obs of obstacles) {
    const dx = position.x - obs.x;
    const dz = position.z - obs.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    const minDist = obs.radius + agentRadius;

    if (dist < minDist && dist > 0.001) {
      // Repel: stronger the closer we are
      const overlap = minDist - dist;
      const strength = overlap / minDist;
      _avoidForce.x += (dx / dist) * strength * 0.15;
      _avoidForce.z += (dz / dist) * strength * 0.15;
    }
  }

  _avoidForce.clampLength(0, MAX_FORCE * 3);
  return _avoidForce;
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

  _circleCenter.copy(velocity).normalize().multiplyScalar(circleDistance);

  _displacement.set(0, 0, -1).multiplyScalar(circleRadius);

  // Set displacement angle
  const newAngle = wanderAngle + (Math.random() * angleChange - angleChange * 0.5);

  _displacement.applyAxisAngle(_yAxis, newAngle);

  _circleCenter.add(_displacement).clampLength(0, MAX_FORCE);
  return { force: _circleCenter, angle: newAngle };
};
