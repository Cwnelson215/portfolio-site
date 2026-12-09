// Development stage shown as a tag on every project. Keep labels short; they render in a mono pill.
export const STATUSES = {
  live: { label: 'live', hint: 'Deployed and publicly reachable', color: '#5ee29b' },
  'in-use': { label: 'in use', hint: 'Running and used, but not public', color: '#7cc7ff' },
  'in-development': { label: 'in development', hint: 'Actively being built', color: '#c3a6ff' },
  'deploy-pending': { label: 'deploy pending', hint: 'Built; first deploy not done yet', color: '#f5c26b' },
  offline: { label: 'offline', hint: 'Finished or paused, and not currently hosted', color: '#a0a8b3' },
  retired: { label: 'retired', hint: 'Replaced or shut down for good', color: '#6b7380' },
} as const;

export type Status = keyof typeof STATUSES;
export const STATUS_KEYS = Object.keys(STATUSES) as [Status, ...Status[]];
