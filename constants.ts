import { AgentData, ConnectorMetadata } from './types';

// Design Tokens - WARM CO-WORKING SPACE PALETTE
export const COLORS = {
  primary: '#2563EB',
  background: '#FDF6EC',     // Warm cream
  surface: '#F5EDE0',        // Warm beige
  border: '#D4C5B0',         // Sand
  text: '#2D2A26',           // Dark warm brown
  textDim: '#7A7067',        // Warm gray-brown
  floor: '#8E8578',          // Warm gray stone
  grid: '#C9BFB5',
  furniture: {
    desk: '#E8E4DC',
    wood: '#D4B896',          // Birch plywood
    chair: '#E8B931',         // Mustard yellow
    plant: '#4CAF50',         // Warm green
    plantDark: '#2E7D32',     // Deep green
    plantLight: '#81C784',    // Light fern green
    pot: '#C67A4A',           // Terracotta
    potDark: '#A0522D',       // Dark terracotta
    rug: '#E8D5B0',           // Warm sand
    sofa: '#E8B931',          // Mustard yellow
    sofaCushion: '#D4A520',   // Deeper gold
    metalFrame: '#3C3C3C',    // Dark metal
    plywood: '#D4B896',       // Birch panel
    plywoodLight: '#E2CEB0',  // Light birch
    concrete: '#9E9E9E',      // Exposed concrete
    ductwork: '#C0C0C0',      // Silver HVAC
    glass: '#E8F4FD',         // Glass tint
  },
  category: {
    getInsights:  { primary: '#0EA5E9', tint: '#E0F2FE', glow: '#7DD3FC' },
    growRevenue:  { primary: '#10B981', tint: '#D1FAE5', glow: '#6EE7B7' },
    manageCash:   { primary: '#8B5CF6', tint: '#EDE9FE', glow: '#C4B5FD' },
    reduceLosses: { primary: '#F43F5E', tint: '#FFE4E6', glow: '#FDA4AF' },
  },
  connector: {
    razorpay: '#2B83EA',
    shopify: '#95BF47',
    whatsapp: '#25D366',
    shiprocket: '#6551FF',
    slack: '#E01E5A',
    email: '#EA4335',
    tally: '#FCD34D',
    quickbooks: '#2CA01C',
    sms: '#A78BFA',
  }
};

// Map connectors to specific physical desk locations (X, Z)
// Layout: Open plan with a central lounge
export const OFFICE_LAYOUT: Record<string, { x: number; z: number; rotation: number }> = {
  // Finance Cluster (Left)
  razorpay:   { x: -8, z: -4, rotation: Math.PI / 2 },
  tally:      { x: -8, z: 0, rotation: Math.PI / 2 },
  quickbooks: { x: -8, z: 4, rotation: Math.PI / 2 },
  
  // Ops Cluster (Right)
  shopify:    { x: 8, z: -4, rotation: -Math.PI / 2 },
  shiprocket: { x: 8, z: 0, rotation: -Math.PI / 2 },
  
  // Comms Cluster (Back)
  slack:      { x: -3, z: -8, rotation: 0 },
  whatsapp:   { x: 0, z: -8, rotation: 0 },
  email:      { x: 3, z: -8, rotation: 0 },
  sms:        { x: 6, z: -8, rotation: 0 },
};

export const CUBICLE_RADIUS = 12; // Deprecated but kept for type safety if needed

// Repair Desk — where non-healthy agents wait for user attention
export const REPAIR_DESK = {
  position: { x: 6, z: 10 },
  seats: [
    { x: 5.0, z: 11.2, rotation: Math.PI },
    { x: 6.0, z: 11.2, rotation: Math.PI },
    { x: 7.0, z: 11.2, rotation: Math.PI },
  ],
};

// Connector icon SVGs as data URIs — no external dependency, always loads
const svgIcon = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;
export const CONNECTOR_ICONS: Record<string, string> = {
  razorpay: svgIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#2B83EA"/><path d="M20 8l-3 12h-3l-1.5 4H16l4-16h-4l-1 4h3L15 24h3l3-12h3l1-4z" fill="#fff"/></svg>`),
  shopify: svgIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#95BF47"/><path d="M20 7c0 0-0.5 0-1.3 0.3C18.4 6.5 17.8 6 17 6c-0.3 0-0.6 0.1-0.9 0.2 -0.3-0.3-0.6-0.5-1-0.5 -1.5 0-2.9 1.9-3.4 3.7l-1.7 0.5c-0.5 0.2-0.5 0.2-0.6 0.7L8 19l9 2 5-1L20 7z M17 8.5v0.3l-2.5 0.8c0.5-1.6 1.3-2.4 2-2.7C16.8 7.3 17 7.9 17 8.5z M16 7c0.3 0 0.5 0.2 0.7 0.5 -1 0.5-1.8 1.5-2.3 3.2l-1.9 0.6C13 9.5 14.2 7 16 7z" fill="#fff"/><path d="M17 19v7l4-1c0 0-1.7-5.5-1.7-5.6C19 19.2 17 19 17 19z" fill="#fff" opacity="0.6"/></svg>`),
  whatsapp: svgIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#25D366"/><path d="M16 7C11 7 7 11 7 16c0 1.6 0.4 3.1 1.2 4.4L7 25l4.8-1.2C13 24.6 14.5 25 16 25c5 0 9-4 9-9S21 7 16 7zm4.4 12.6c-0.2 0.5-1 1-1.7 1.1 -0.5 0.1-1 0.1-1.6-0.1 -0.9-0.4-1.7-0.8-2.4-1.5 -1.5-1.5-2.4-3.3-2.5-3.5 -0.1-0.2-1-1.3-1-2.5s0.6-1.8 0.9-2c0.2-0.2 0.5-0.3 0.7-0.3h0.5c0.2 0 0.4 0 0.6 0.4 0.2 0.5 0.7 1.7 0.8 1.8 0.1 0.1 0.1 0.3 0 0.5 -0.1 0.2-0.2 0.3-0.3 0.4l-0.4 0.5c-0.1 0.1-0.3 0.3-0.1 0.6 0.2 0.3 0.7 1.2 1.6 1.9 1.1 0.9 2 1.2 2.3 1.3 0.3 0.1 0.4 0.1 0.6-0.1 0.2-0.2 0.6-0.7 0.8-1 0.2-0.3 0.4-0.2 0.6-0.1l2 0.9c0.3 0.1 0.4 0.2 0.5 0.3C20.6 18.6 20.6 19.1 20.4 19.6z" fill="#fff"/></svg>`),
  slack: svgIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#4A154B"/><g fill="#fff"><rect x="7" y="13" width="5" height="2" rx="1"/><rect x="13" y="7" width="2" height="5" rx="1"/><rect x="20" y="13" width="5" height="2" rx="1"/><rect x="13" y="20" width="2" height="5" rx="1"/><rect x="13" y="13" width="6" height="6" rx="1" fill="none" stroke="#fff" stroke-width="2"/><circle cx="10" cy="10" r="2" fill="#E01E5A"/><circle cx="22" cy="10" r="2" fill="#36C5F0"/><circle cx="10" cy="22" r="2" fill="#2EB67D"/><circle cx="22" cy="22" r="2" fill="#ECB22E"/></g></svg>`),
  email: svgIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#EA4335"/><path d="M8 11l8 5 8-5v12H8V11z" fill="#fff" opacity="0.9"/><path d="M8 10l8 6 8-6" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>`),
  tally: svgIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#FCD34D"/><text x="16" y="22" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="18" fill="#78350F">T</text></svg>`),
  quickbooks: svgIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#2CA01C"/><circle cx="16" cy="16" r="9" fill="none" stroke="#fff" stroke-width="2.5"/><text x="16" y="21" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#fff">Q</text></svg>`),
  sms: svgIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#A78BFA"/><path d="M7 10h18v10c0 1-1 2-2 2H14l-4 3v-3H9c-1 0-2-1-2-2V10z" fill="#fff" opacity="0.9"/><circle cx="12" cy="15" r="1.2" fill="#A78BFA"/><circle cx="16" cy="15" r="1.2" fill="#A78BFA"/><circle cx="20" cy="15" r="1.2" fill="#A78BFA"/></svg>`),
  shiprocket: svgIcon(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#6551FF"/><path d="M16 6l-2 4-3 1 3 3-0.5 4L16 16l2.5 2 -0.5-4 3-3-3-1z" fill="#fff"/><path d="M14 20l2 6 2-6" fill="#fff" opacity="0.7"/><path d="M11 18l-2 3h3z M21 18l2 3h-3z" fill="#fff" opacity="0.5"/></svg>`),
};

// Agent activity descriptions per state
export const AGENT_ACTIVITIES: Record<string, string[]> = {
  working: [
    'Processing transactions...',
    'Analyzing data...',
    'Generating report...',
    'Monitoring alerts...',
    'Syncing records...',
    'Running validation...',
    'Checking compliance...',
    'Updating dashboards...',
  ],
  idle: [
    'Waiting for task...',
    'Standing by...',
    'Ready for work...',
  ],
  walking_to_cubicle: ['Heading to desk...'],
  walking_to_queue: ['Returning to lounge...'],
  walking_to_repair: ['Going to repair desk...'],
  waiting_for_repair: ['Needs your attention!'],
};

// Mock Data
export const CONNECTOR_DATA: Record<string, ConnectorMetadata> = {
  razorpay: { type: 'razorpay', name: 'Razorpay', primaryColor: COLORS.connector.razorpay, connected: true, permissions: ['Payments', 'Disputes'] },
  shopify: { type: 'shopify', name: 'Shopify', primaryColor: COLORS.connector.shopify, connected: false, permissions: ['Orders', 'Products'] },
  whatsapp: { type: 'whatsapp', name: 'WhatsApp', primaryColor: COLORS.connector.whatsapp, connected: true, permissions: ['Messages'] },
  shiprocket: { type: 'shiprocket', name: 'Shiprocket', primaryColor: COLORS.connector.shiprocket, connected: false, permissions: ['Logistics'] },
  slack: { type: 'slack', name: 'Slack', primaryColor: COLORS.connector.slack, connected: false, permissions: ['Alerts'] },
  email: { type: 'email', name: 'Email', primaryColor: COLORS.connector.email, connected: false, permissions: ['Communications'] },
  tally: { type: 'tally', name: 'Tally', primaryColor: COLORS.connector.tally, connected: false, permissions: ['Accounting'] },
  quickbooks: { type: 'quickbooks', name: 'QuickBooks', primaryColor: COLORS.connector.quickbooks, connected: false, permissions: ['Accounting'] },
  sms: { type: 'sms', name: 'SMS', primaryColor: COLORS.connector.sms, connected: false, permissions: ['Notifications'] },
};

// Obstacle map for agent collision avoidance (circles on XZ plane)
export const OBSTACLES: { x: number; z: number; radius: number }[] = [
  // Desks (derived from OFFICE_LAYOUT, radius covers desk body)
  ...Object.values(OFFICE_LAYOUT).map(l => ({ x: l.x, z: l.z, radius: 1.0 })),

  // Partition at (0, -2), width 6
  { x: -2, z: -2, radius: 0.8 },
  { x: 0, z: -2, radius: 0.8 },
  { x: 2, z: -2, radius: 0.8 },

  // Glass partitions (rotated π/2, extend along Z)
  { x: -5, z: -4.5, radius: 0.7 },
  { x: -5, z: -5.5, radius: 0.7 },
  { x: 5, z: -4.5, radius: 0.7 },
  { x: 5, z: -5.5, radius: 0.7 },

  // Lounge sofa segments (arc at radius 2.8 from center (0,4))
  // Removed endpoints (-0.628, 3.77) to widen the opening for agent navigation
  ...[0, 0.55, 1.1, 1.65, 2.2, 2.75, 3.3].map(angle => ({
    x: Math.cos(angle) * 2.8,
    z: 4 + Math.sin(angle) * 2.8,
    radius: 0.8,
  })),

  // Coffee table (lounge center) — small radius to keep passage clear
  { x: 0, z: 4, radius: 0.5 },

  // Meeting table
  { x: 10, z: 8, radius: 2.2 },

  // Coffee station
  { x: -8, z: 8, radius: 1.0 },

  // Bookshelves
  { x: -5, z: -14, radius: 1.3 },
  { x: 5, z: -14, radius: 1.3 },
  { x: -14, z: 0, radius: 1.3 },

  // Structural pillars
  { x: -14, z: -14, radius: 0.8 },
  { x: 14, z: -14, radius: 0.8 },
  { x: -14, z: 14, radius: 0.8 },
  { x: 14, z: 14, radius: 0.8 },

  // Repair desk
  { x: 6, z: 10, radius: 1.8 },
  { x: 5.0, z: 11.2, radius: 0.4 },
  { x: 6.0, z: 11.2, radius: 0.4 },
  { x: 7.0, z: 11.2, radius: 0.4 },
];

export const MOCK_AGENTS: AgentData[] = [
  { id: '1', name: 'Dispute Responder', category: 'Reduce Losses', connectors: ['razorpay', 'shopify'], status: 'healthy', metrics: { label: 'Win Rate', value: '72%' } },
  { id: '2', name: 'RTO Risk Analysis', category: 'Reduce Losses', connectors: ['razorpay', 'shiprocket'], status: 'degraded', metrics: { label: 'Risks Blocked', value: '128' } },
  { id: '3', name: 'Subscription Recovery', category: 'Grow Revenue', connectors: ['razorpay', 'whatsapp'], status: 'healthy', metrics: { label: 'Recovered', value: '₹4.2L' } },
  { id: '4', name: 'Revenue Monitor', category: 'Get Insights', connectors: ['razorpay', 'slack'], status: 'healthy', metrics: { label: 'Anomalies', value: '3' } },
  { id: '5', name: 'Cashflow Forecast', category: 'Manage Cash', connectors: ['razorpay', 'tally'], status: 'healthy', metrics: { label: 'Forecast Accuracy', value: '94%' } },
  { id: '6', name: 'Invoice Collector', category: 'Manage Cash', connectors: ['razorpay', 'email'], status: 'paused', metrics: { label: 'Collected', value: '₹12L' } },
  { id: '7', name: 'Fraud Detection', category: 'Reduce Losses', connectors: ['razorpay', 'email'], status: 'healthy', metrics: { label: 'Threats', value: '0' } },
  { id: '8', name: 'Intl Payments', category: 'Grow Revenue', connectors: ['razorpay'], status: 'healthy', metrics: { label: 'Capture Rate', value: '88%' } },
  { id: '9', name: 'Refund Analyzer', category: 'Get Insights', connectors: ['razorpay', 'shopify'], status: 'healthy', metrics: { label: 'Avg Time', value: '2h' } },
  { id: '10', name: 'Settlement Digest', category: 'Get Insights', connectors: ['razorpay', 'slack'], status: 'healthy', metrics: { label: 'Reports', value: 'Daily' } },
  { id: '11', name: 'Auto-Pay Retries', category: 'Grow Revenue', connectors: ['razorpay', 'sms'], status: 'failing', metrics: { label: 'Success', value: '45%' } },
];