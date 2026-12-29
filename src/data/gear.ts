export interface GearItem {
  id: string;
  category: string;
  name: string;
  icon: 'laptop' | 'monitor' | 'phone' | 'audio' | 'code' | 'workflow' | 'video';
}

export const hardwareGear: GearItem[] = [
  {
    id: 'laptop',
    category: 'Laptop',
    name: 'MSI GF63 Thin · Intel Core i5 · RTX 3050 · 8GB RAM',
    icon: 'laptop',
  },
  {
    id: 'laptop-asus',
    category: 'Laptop',
    name: 'ASUS Vivobook · Intel Core i9 · Iris Xe · 16GB RAM',
    icon: 'laptop',
  },
  {
    id: 'monitor',
    category: 'Monitor',
    name: 'Acer KB252Q G0bi 24.5" IPS Full HD Zero',
    icon: 'monitor',
  },
  { id: 'phone', category: 'Phone', name: 'iPhone 16', icon: 'phone' },
  { id: 'audio', category: 'Audio', name: 'AirPods Pro', icon: 'audio' },
];

export const softwareGear: GearItem[] = [
  {
    id: 'development',
    category: 'Development',
    name: 'VS Code · ChatGPT · Claude · Antigravity · Codex · Cursor',
    icon: 'code',
  },
  {
    id: 'automation',
    category: 'Automation',
    name: 'n8n · Hermes',
    icon: 'workflow',
  },
  {
    id: 'ai-video',
    category: 'AI Video Editing',
    name: 'Google Flow · CapCut',
    icon: 'video',
  },
];

/** Shown on the Gear page while Video Editing is on. The hardware list is shared. */
export const videoSoftwareGear: GearItem[] = [
  { id: 'video-editing', category: 'Video Editing', name: 'CapCut', icon: 'video' },
  { id: 'video-generation', category: 'AI Video Generation', name: 'Google Flow', icon: 'video' },
  { id: 'ai-assistants', category: 'AI Assistants', name: 'ChatGPT · Claude', icon: 'workflow' },
];
