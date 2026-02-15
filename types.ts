import { Vector3 } from 'three';

export type AgentCategory = 'Reduce Losses' | 'Grow Revenue' | 'Get Insights' | 'Manage Cash';
export type AgentState = 'idle' | 'walking_to_cubicle' | 'working' | 'celebrating' | 'blocked' | 'walking_to_queue' | 'walking_to_repair' | 'waiting_for_repair';
export type ConnectorType = 'razorpay' | 'shopify' | 'whatsapp' | 'shiprocket' | 'slack' | 'email' | 'tally' | 'quickbooks' | 'sms';

export interface AgentData {
  id: string;
  name: string;
  category: AgentCategory;
  connectors: ConnectorType[];
  status: 'healthy' | 'degraded' | 'paused' | 'failing';
  metrics: { label: string; value: string };
  avatarGrid?: boolean[][]; // Simplified for this demo
}

export interface ConnectorMetadata {
  type: ConnectorType;
  name: string;
  primaryColor: string;
  connected: boolean;
  permissions: string[];
}

export interface SimAgent extends AgentData {
  position: Vector3;
  velocity: Vector3;
  targetPosition: Vector3 | null;
  state: AgentState;
  color: string;
  tint: string;
  currentConnector?: ConnectorType;
  stateTimer: number;
  wanderAngle?: number;
}