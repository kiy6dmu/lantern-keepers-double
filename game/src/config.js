// Layout and palette for The Lantern Keeper's Double. The stage is a fixed
// 1280x720 logical area; the renderer scales it to the window, so every
// difference coordinate below is in panel space and never depends on screen size.

export const FIELD = { width: 1280, height: 720 };

// The two pictures. Each panel is 600x470 of painted scene.
export const PANEL = { width: 600, height: 470, top: 118, leftX: 24, rightX: 656 };

export const HEADER = { height: 104 };
export const FOOTER = { top: 604 };

export const RULES = {
  diffsPerScene: 8,
  wrongClickSeconds: 5,
  hintCost: 150,
  findPoints: 200,
  streakBonus: 40,
  sceneClearBonusPerSecond: 4,
  lensZoom: 1.9,
  lensRadius: 68,
};

// Difficulty (D cycles): relaxed gives time, brisk pays for speed.
export const DIFFICULTIES = [
  { name: 'Relaxed', time: 1.4, score: 0.8 },
  { name: 'Standard', time: 1, score: 1 },
  { name: 'Brisk', time: 0.72, score: 1.5 },
];

export const PALETTE = {
  backdrop: '#141a2e',
  backdropEdge: '#0d1120',
  panelFrame: '#f3e5c3',
  panelShadow: 'rgba(0,0,0,0.45)',
  ink: '#f7efdc',
  muted: '#a9b2cc',
  gold: '#f2c14e',
  lantern: '#ffb347',
  found: '#57e389',
  foundDark: '#14532d',
  wrong: '#ff5d5d',
  hint: '#6ee7ff',
  chip: 'rgba(255,255,255,0.08)',
  chipEdge: 'rgba(255,255,255,0.18)',
};

export const FONT = 'Georgia, "Times New Roman", serif';
export const FONT_UI = 'system-ui, -apple-system, "Segoe UI", sans-serif';
