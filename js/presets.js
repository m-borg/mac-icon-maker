/**
 * macOS 26 (Tahoe) Liquid Glass Presets, Mesh Palettes & Vector Glyphs
 */

export const GRADIENT_PRESETS = [
  {
    id: 'folder-sky-27',
    name: 'macOS Folder Blue',
    category: 'Folders',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#72cff7', pos: 0 },
        { color: '#5ec1ed', pos: 50 },
        { color: '#47b1e2', pos: 100 },
      ],
    },
    glass: { sheen: 0.08, rimIntensity: 0.45, rimWidth: 2.5, innerGlow: 0.15 },
  },
  {
    id: 'folder-yellow-27',
    name: 'macOS Folder Gold',
    category: 'Folders',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#ffd669', pos: 0 },
        { color: '#f7ca3b', pos: 50 },
        { color: '#e3b935', pos: 100 },
      ],
    },
    glass: { sheen: 0.08, rimIntensity: 0.45, rimWidth: 2.5, innerGlow: 0.15 },
  },
  {
    id: 'folder-pink-27',
    name: 'Utilities Pink',
    category: 'Folders',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#ff7ec3', pos: 0 },
        { color: '#f24ca3', pos: 55 },
        { color: '#d42c85', pos: 100 },
      ],
    },
    glass: { sheen: 0.08, rimIntensity: 0.45, rimWidth: 2.5, innerGlow: 0.15 },
  },
  {
    id: 'golden-gate-27',
    name: 'Golden Gate 27',
    category: 'macOS 27',
    appearance: 'default',
    background: {
      type: 'mesh',
      angle: 150,
      stops: [
        { color: '#ff6b4a', pos: 0 },
        { color: '#f02e46', pos: 48 },
        { color: '#3b1548', pos: 100 },
      ],
    },
    glass: { sheen: 0.14, rimIntensity: 0.94, rimWidth: 3.5, innerGlow: 0.28 },
  },
  {
    id: 'apple-intel-27',
    name: 'Intelligence 27',
    category: 'macOS 27',
    appearance: 'default',
    background: {
      type: 'mesh',
      angle: 135,
      stops: [
        { color: '#58b9ff', pos: 0 },
        { color: '#a855f7', pos: 38 },
        { color: '#ff5d8f', pos: 72 },
        { color: '#ff9a3c', pos: 100 },
      ],
    },
    glass: { sheen: 0.16, rimIntensity: 0.96, rimWidth: 3.5, innerGlow: 0.32 },
  },
  {
    id: 'bay-fog-27',
    name: 'Bay Fog 27',
    category: 'macOS 27',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 165,
      stops: [
        { color: '#eef6ff', pos: 0 },
        { color: '#9ec5eb', pos: 52 },
        { color: '#456b96', pos: 100 },
      ],
    },
    glass: { sheen: 0.16, rimIntensity: 0.94, rimWidth: 3.5, innerGlow: 0.3 },
  },
  {
    id: 'clear-dark-27',
    name: 'Clear Dark 27',
    category: 'macOS 27',
    appearance: 'clear-dark',
    background: {
      type: 'linear',
      angle: 145,
      stops: [
        { color: '#2b3242', pos: 0 },
        { color: '#10131c', pos: 100 },
      ],
    },
    glass: { sheen: 0.18, rimIntensity: 0.92, rimWidth: 3.5, innerGlow: 0.38 },
  },
  {
    id: 'tahoe-glass',
    name: 'Tahoe Crystal',
    category: 'Liquid Glass',
    appearance: 'default',
    background: {
      type: 'mesh',
      angle: 145,
      stops: [
        { color: '#7ce8ff', pos: 0 },
        { color: '#2b7fff', pos: 48 },
        { color: '#152c9e', pos: 100 },
      ],
    },
    glass: { sheen: 0.34, rimIntensity: 0.88, rimWidth: 5, innerGlow: 0.42 },
  },
  {
    id: 'mail-sky',
    name: 'Mail Sky',
    category: 'Apple Apps',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#39b6ff', pos: 0 },
        { color: '#1472ff', pos: 100 },
      ],
    },
    glass: { sheen: 0.26, rimIntensity: 0.78, rimWidth: 4.5, innerGlow: 0.32 },
  },
  {
    id: 'books-amber',
    name: 'Books Sunset',
    category: 'Apple Apps',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#ffae2b', pos: 0 },
        { color: '#ff5d14', pos: 100 },
      ],
    },
    glass: { sheen: 0.28, rimIntensity: 0.78, rimWidth: 4.5, innerGlow: 0.32 },
  },
  {
    id: 'facetime-emerald',
    name: 'FaceTime Mint',
    category: 'Apple Apps',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#5eff78', pos: 0 },
        { color: '#0dc43b', pos: 100 },
      ],
    },
    glass: { sheen: 0.28, rimIntensity: 0.76, rimWidth: 4.5, innerGlow: 0.3 },
  },
  {
    id: 'podcasts-violet',
    name: 'Podcasts Iris',
    category: 'Apple Apps',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#d878ff', pos: 0 },
        { color: '#7a25d6', pos: 100 },
      ],
    },
    glass: { sheen: 0.3, rimIntensity: 0.82, rimWidth: 4.5, innerGlow: 0.35 },
  },
  {
    id: 'journal-twilight',
    name: 'Journal Dusk',
    category: 'Apple Apps',
    appearance: 'default',
    background: {
      type: 'mesh',
      angle: 155,
      stops: [
        { color: '#5c73f2', pos: 0 },
        { color: '#8b3dff', pos: 50 },
        { color: '#151736', pos: 100 },
      ],
    },
    glass: { sheen: 0.28, rimIntensity: 0.85, rimWidth: 5, innerGlow: 0.4 },
  },
  {
    id: 'preview-aura',
    name: 'Preview Prism',
    category: 'Apple Apps',
    appearance: 'default',
    background: {
      type: 'mesh',
      angle: 135,
      stops: [
        { color: '#7ef3ff', pos: 0 },
        { color: '#6ab4ff', pos: 35 },
        { color: '#ff89d6', pos: 70 },
        { color: '#586cff', pos: 100 },
      ],
    },
    glass: { sheen: 0.38, rimIntensity: 0.9, rimWidth: 5, innerGlow: 0.45 },
  },
  {
    id: 'music-crimson',
    name: 'Music Coral',
    category: 'Apple Apps',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 170,
      stops: [
        { color: '#ff5d78', pos: 0 },
        { color: '#fa233b', pos: 55 },
        { color: '#c40f2a', pos: 100 },
      ],
    },
    glass: { sheen: 0.3, rimIntensity: 0.8, rimWidth: 4.5, innerGlow: 0.35 },
  },
  {
    id: 'clear-frost',
    name: 'Clear Glass',
    category: 'Liquid Glass',
    appearance: 'clear',
    background: {
      type: 'linear',
      angle: 145,
      stops: [
        { color: '#ffffff', pos: 0 },
        { color: '#d8ecff', pos: 100 },
      ],
    },
    glass: { sheen: 0.52, rimIntensity: 0.96, rimWidth: 6, innerGlow: 0.58 },
  },
  {
    id: 'obsidian-pro',
    name: 'Obsidian Metal',
    category: 'Dark',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#3b3e47', pos: 0 },
        { color: '#1b1d22', pos: 55 },
        { color: '#0d0e11', pos: 100 },
      ],
    },
    glass: { sheen: 0.25, rimIntensity: 0.72, rimWidth: 4.5, innerGlow: 0.36 },
  },
  {
    id: 'shortcuts-neon',
    name: 'Shortcuts Pop',
    category: 'Vibrant',
    appearance: 'default',
    background: {
      type: 'mesh',
      angle: 135,
      stops: [
        { color: '#ff5ca8', pos: 0 },
        { color: '#3b82f6', pos: 50 },
        { color: '#1c1642', pos: 100 },
      ],
    },
    glass: { sheen: 0.32, rimIntensity: 0.85, rimWidth: 5, innerGlow: 0.42 },
  },
  {
    id: 'siri-mercury',
    name: 'Mercury Pearl',
    category: 'Liquid Glass',
    appearance: 'default',
    background: {
      type: 'radial',
      angle: 145,
      stops: [
        { color: '#f8fafc', pos: 0 },
        { color: '#cbd5e1', pos: 55 },
        { color: '#64748b', pos: 100 },
      ],
    },
    glass: { sheen: 0.44, rimIntensity: 0.92, rimWidth: 5, innerGlow: 0.48 },
  },
  {
    id: 'paper-ceramic',
    name: 'Clean Ceramic',
    category: 'Light',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#ffffff', pos: 0 },
        { color: '#e9eef6', pos: 100 },
      ],
    },
    glass: { sheen: 0.35, rimIntensity: 0.95, rimWidth: 5, innerGlow: 0.3 },
  },
  {
    id: 'terminal-matrix',
    name: 'Terminal Carbon',
    category: 'Dark',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 180,
      stops: [
        { color: '#272a30', pos: 0 },
        { color: '#0f1013', pos: 100 },
      ],
    },
    glass: { sheen: 0.22, rimIntensity: 0.68, rimWidth: 4.5, innerGlow: 0.32 },
  },
  {
    id: 'aurora-borealis',
    name: 'Tahoe Aurora',
    category: 'Vibrant',
    appearance: 'default',
    background: {
      type: 'mesh',
      angle: 140,
      stops: [
        { color: '#2bf2b5', pos: 0 },
        { color: '#38bdf8', pos: 45 },
        { color: '#6366f1', pos: 80 },
        { color: '#091124', pos: 100 },
      ],
    },
    glass: { sheen: 0.36, rimIntensity: 0.88, rimWidth: 5, innerGlow: 0.45 },
  },
  {
    id: 'rose-gold',
    name: 'Rose Quartz',
    category: 'Vibrant',
    appearance: 'default',
    background: {
      type: 'linear',
      angle: 145,
      stops: [
        { color: '#ffc2d1', pos: 0 },
        { color: '#ff6b9d', pos: 50 },
        { color: '#b5179e', pos: 100 },
      ],
    },
    glass: { sheen: 0.35, rimIntensity: 0.86, rimWidth: 5, innerGlow: 0.4 },
  },
];

/**
 * Crisp SF-style vector glyphs rendered onto SVG paths (24x24 viewBox)
 * so users can design icons from scratch even without dropping an image.
 */
export const VECTOR_GLYPHS = [
  {
    id: 'sparkle',
    name: 'AI Sparkle',
    viewBox: '0 0 24 24',
    paths: [
      // Smooth concave 4-point Apple Intelligence main star + accent star
      'M10.5 2C11.1 7.2 13.3 9.4 18.5 10C13.3 10.6 11.1 12.8 10.5 18C9.9 12.8 7.7 10.6 2.5 10C7.7 9.4 9.9 7.2 10.5 2Z',
      'M18.2 13.5C18.5 15.9 19.6 17 22 17.3C19.6 17.6 18.5 18.7 18.2 21.1C17.9 18.7 16.8 17.6 14.4 17.3C16.8 17 17.9 15.9 18.2 13.5Z',
      'M17.5 3C17.7 4.4 18.3 5 19.7 5.2C18.3 5.4 17.7 6 17.5 7.4C17.3 6 16.7 5.4 15.3 5.2C16.7 5 17.3 4.4 17.5 3Z',
    ],
  },
  {
    id: 'rocket',
    name: 'Launch',
    viewBox: '0 0 24 24',
    paths: [
      // Sleek symmetrical 45-degree rocket with porthole window (evenodd), swept fins, and thruster flame
      'M20.6 3.4C17.2 3.2 13.1 4.7 10.1 7.7L8.7 9.1L5.4 8.7C4.8 8.6 4.2 8.9 3.9 9.5L2.4 12.3C2.2 12.7 2.4 13.2 2.9 13.3L6.2 14.1L9.9 17.8L10.7 21.1C10.8 21.6 11.3 21.8 11.7 21.6L14.5 20.1C15.1 19.8 15.4 19.2 15.3 18.6L14.9 15.3L16.3 13.9C19.3 10.9 20.8 6.8 20.6 3.4ZM15.1 10.7A1.9 1.9 0 1 1 15.1 6.9A1.9 1.9 0 1 1 15.1 10.7Z',
      'M6.4 15.8C4.8 16.4 3.6 18 3.2 20.8C6 20.4 7.6 19.2 8.2 17.6L6.4 15.8Z',
    ],
  },
  {
    id: 'terminal',
    name: 'Terminal',
    viewBox: '0 0 24 24',
    paths: [
      // Rounded terminal window with crisp evenodd `>_` prompt cutout
      'M4.5 4H19.5A2.5 2.5 0 0 1 22 6.5V17.5A2.5 2.5 0 0 1 19.5 20H4.5A2.5 2.5 0 0 1 2 17.5V6.5A2.5 2.5 0 0 1 4.5 4ZM6.6 8.6L5.3 9.9L8.2 12.5L5.3 15.1L6.6 16.4L11 12.5L6.6 8.6ZM12 14.8V16.6H18.2V14.8H12Z',
    ],
  },
  {
    id: 'camera',
    name: 'Camera',
    viewBox: '0 0 24 24',
    paths: [
      // Classic Apple camera silhouette with evenodd lens ring + flash dot
      'M9.2 4.5C8.5 4.5 7.9 4.9 7.6 5.5L6.9 6.8H4.5A2.5 2.5 0 0 0 2 9.3V17.5A2.5 2.5 0 0 0 4.5 20H19.5A2.5 2.5 0 0 0 22 17.5V9.3A2.5 2.5 0 0 0 19.5 6.8H17.1L16.4 5.5C16.1 4.9 15.5 4.5 14.8 4.5H9.2ZM12 9.3A4.1 4.1 0 1 1 12 17.5A4.1 4.1 0 1 1 12 9.3ZM18.4 9.1A1 1 0 1 1 18.4 11.1A1 1 0 1 1 18.4 9.1Z',
      'M12 11.1A2.3 2.3 0 1 0 12 15.7A2.3 2.3 0 1 0 12 11.1Z',
    ],
  },
  {
    id: 'music',
    name: 'Music',
    viewBox: '0 0 24 24',
    paths: [
      // Apple Music style beamed double eighth note
      'M19.2 3.1L9.6 5.1C9 5.2 8.6 5.7 8.6 6.3V15.4C8 15.1 7.3 14.9 6.5 15C4.8 15.2 3.5 16.5 3.6 18.1C3.7 19.6 5.1 20.8 6.9 20.6C8.6 20.4 10 19.1 10 17.5V9.6L18.4 7.8V13.6C17.8 13.3 17.1 13.1 16.3 13.2C14.6 13.4 13.3 14.7 13.4 16.3C13.5 17.8 14.9 19 16.7 18.8C18.4 18.6 19.8 17.3 19.8 15.7V3.9C19.8 3.4 19.6 3 19.2 3.1Z',
    ],
  },
  {
    id: 'bolt',
    name: 'Flash',
    viewBox: '0 0 24 24',
    paths: [
      // Crisp balanced lightning bolt
      'M13.4 2.2C13.1 1.9 12.6 2 12.4 2.4L4.6 12.7C4.3 13.1 4.6 13.8 5.2 13.8H11.1L9.9 21.2C9.8 21.8 10.6 22.1 11 21.6L19.4 11.3C19.7 10.9 19.4 10.2 18.8 10.2H12.9L14.1 2.8C14.1 2.5 13.8 2.3 13.4 2.2Z',
    ],
  },
  {
    id: 'compass',
    name: 'Compass',
    viewBox: '0 0 24 24',
    paths: [
      // Safari-inspired compass ring with crisp diagonal needle cutout (evenodd)
      'M12 2.2A9.8 9.8 0 1 0 12 21.8A9.8 9.8 0 1 0 12 2.2ZM16.8 7.2L14 14L7.2 16.8L10 10L16.8 7.2Z',
      'M12 10.8A1.2 1.2 0 1 0 12 13.2A1.2 1.2 0 1 0 12 10.8Z',
    ],
  },
  {
    id: 'folder',
    name: 'Folder',
    viewBox: '0 0 24 24',
    paths: [
      // Smooth macOS folder silhouette with curved tab shoulder
      'M4.5 4.2H9.1C9.8 4.2 10.4 4.5 10.8 5.1L12.1 6.7H19.5A2.5 2.5 0 0 1 22 9.2V17.5A2.5 2.5 0 0 1 19.5 20H4.5A2.5 2.5 0 0 1 2 17.5V6.7A2.5 2.5 0 0 1 4.5 4.2Z',
    ],
  },
  {
    id: 'layers',
    name: 'Layers',
    viewBox: '0 0 24 24',
    paths: [
      // Crisp 3-tier isometric stack
      'M12 2.8L2.6 7.8L12 12.8L21.4 7.8L12 2.8Z',
      'M2.6 12.1L12 17.1L21.4 12.1L19.6 11.1L12 15.1L4.4 11.1L2.6 12.1Z',
      'M2.6 16.3L12 21.3L21.4 16.3L19.6 15.3L12 19.3L4.4 15.3L2.6 16.3Z',
    ],
  },
  {
    id: 'shield',
    name: 'Shield',
    viewBox: '0 0 24 24',
    paths: [
      // Smooth Apple Security shield with crisp evenodd checkmark cutout
      'M12 2.2L4.2 5.4V11.2C4.2 16.2 7.5 20.6 12 22C16.5 20.6 19.8 16.2 19.8 11.2V5.4L12 2.2ZM10.7 15.8L7.3 12.4L8.8 10.9L10.7 12.8L15.3 8.2L16.8 9.7L10.7 15.8Z',
    ],
  },
  {
    id: 'heart',
    name: 'Heart',
    viewBox: '0 0 24 24',
    paths: [
      // Smooth Apple Health heart
      'M12 21.2C11.7 21.2 11.4 21.1 11.1 20.9C6.1 17.1 2.4 13.7 2.4 9.1C2.4 5.7 5 3.2 8.2 3.2C10 3.2 11.4 4.1 12 5.2C12.6 4.1 14 3.2 15.8 3.2C19 3.2 21.6 5.7 21.6 9.1C21.6 13.7 17.9 17.1 12.9 20.9C12.6 21.1 12.3 21.2 12 21.2Z',
    ],
  },
  {
    id: 'cloud',
    name: 'Cloud',
    viewBox: '0 0 24 24',
    paths: [
      // Balanced Apple iCloud silhouette
      'M7.2 19.2H17.6C20 19.2 21.8 17.4 21.8 15.1C21.8 13 20.3 11.3 18.3 11C18.1 7.5 15.2 4.8 11.7 4.8C8.6 4.8 6 7 5.3 9.9C3.4 10.4 2.2 12.1 2.2 14.1C2.2 16.9 4.4 19.2 7.2 19.2Z',
    ],
  },
  {
    id: 'sliders',
    name: 'Controls',
    viewBox: '0 0 24 24',
    paths: [
      // 3 circular slider knobs
      'M15.5 4.2A2.3 2.3 0 1 0 15.5 8.8A2.3 2.3 0 1 0 15.5 4.2Z',
      'M8.5 9.7A2.3 2.3 0 1 0 8.5 14.3A2.3 2.3 0 1 0 8.5 9.7Z',
      'M15.5 15.2A2.3 2.3 0 1 0 15.5 19.8A2.3 2.3 0 1 0 15.5 15.2Z',
    ],
    strokes: [
      { d: 'M3.5 6.5H11.8M19.2 6.5H20.5', width: 2.1 },
      { d: 'M3.5 12H4.8M12.2 12H20.5', width: 2.1 },
      { d: 'M3.5 17.5H11.8M19.2 17.5H20.5', width: 2.1 },
    ],
  },
  {
    id: 'cube',
    name: '3D Cube',
    viewBox: '0 0 24 24',
    paths: [
      // Clean 3-facet isometric 3D cube with crisp negative-space seams
      'M12 2.4L3.6 7.1L12 11.8L20.4 7.1L12 2.4Z',
      'M3 8.4V17.2L11.2 21.7V12.9L3 8.4Z',
      'M21 8.4L12.8 12.9V21.7L21 17.2V8.4Z',
    ],
  },
  {
    id: 'bell',
    name: 'Alerts',
    viewBox: '0 0 24 24',
    paths: [
      // Clean macOS notification bell + clapper
      'M12 2.2C11.2 2.2 10.6 2.8 10.5 3.6C7.6 4.3 5.6 6.9 5.6 10.1V14.4L3.6 16.9C3.2 17.4 3.6 18.2 4.3 18.2H19.7C20.4 18.2 20.8 17.4 20.4 16.9L18.4 14.4V10.1C18.4 6.9 16.4 4.3 13.5 3.6C13.4 2.8 12.8 2.2 12 2.2Z',
      'M9.6 19.6C10 20.9 10.9 21.8 12 21.8C13.1 21.8 14 20.9 14.4 19.6H9.6Z',
    ],
  },
  {
    id: 'wand',
    name: 'Magic',
    viewBox: '0 0 24 24',
    paths: [
      // Sleek diagonal magic wand with bright tip segment + crisp 4-point sparkles
      'M15.4 6.8L17.2 8.6L5.5 20.3C5 20.8 4.2 20.8 3.7 20.3C3.2 19.8 3.2 19 3.7 18.5L15.4 6.8Z',
      'M18.6 3.6C19.1 3.1 19.9 3.1 20.4 3.6C20.9 4.1 20.9 4.9 20.4 5.4L18.5 7.3L16.7 5.5L18.6 3.6Z',
      'M10.2 2.2C10.5 4.1 11.2 4.8 13.1 5.1C11.2 5.4 10.5 6.1 10.2 8C9.9 6.1 9.2 5.4 7.3 5.1C9.2 4.8 9.9 4.1 10.2 2.2Z',
      'M19.2 11.6C19.4 13.1 20 13.7 21.5 13.9C20 14.1 19.4 14.7 19.2 16.2C19 14.7 18.4 14.1 16.9 13.9C18.4 13.7 19 13.1 19.2 11.6Z',
      'M5.2 7.2C5.4 8.3 5.8 8.7 6.9 8.9C5.8 9.1 5.4 9.5 5.2 10.6C5 9.5 4.6 9.1 3.5 8.9C4.6 8.7 5 8.3 5.2 7.2Z',
    ],
  },
  {
    id: 'code',
    name: 'Code',
    viewBox: '0 0 24 24',
    paths: [],
    strokes: [
      // Bold geometric </> developer symbol
      { d: 'M8 7L2.8 12L8 17', width: 2.3 },
      { d: 'M16 7L21.2 12L16 17', width: 2.3 },
      { d: 'M13.8 5.2L10.2 18.8', width: 2.2 },
    ],
  },
  {
    id: 'globe',
    name: 'Web',
    viewBox: '0 0 24 24',
    paths: [],
    strokes: [
      // Clean SF-style wireframe globe (outer circle + meridian ellipse + 2 parallels)
      { d: 'M12 2.6A9.4 9.4 0 1 0 12 21.4A9.4 9.4 0 1 0 12 2.6Z', width: 1.9 },
      { d: 'M12 2.6C9.3 5.3 7.8 8.5 7.8 12C7.8 15.5 9.3 18.7 12 21.4C14.7 18.7 16.2 15.5 16.2 12C16.2 8.5 14.7 5.3 12 2.6Z', width: 1.7 },
      { d: 'M3.6 9.2H20.4M3.6 14.8H20.4', width: 1.7 },
    ],
  },
  {
    id: 'bookmark',
    name: 'Bookmark',
    viewBox: '0 0 24 24',
    paths: [
      // Sleek rounded ribbon bookmark
      'M7 2.8H17A2.2 2.2 0 0 1 19.2 5V20.5C19.2 21.2 18.4 21.6 17.8 21.2L12 17.2L6.2 21.2C5.6 21.6 4.8 21.2 4.8 20.5V5A2.2 2.2 0 0 1 7 2.8Z',
    ],
  },
  {
    id: 'play',
    name: 'Media',
    viewBox: '0 0 24 24',
    paths: [
      // Apple TV / Media smooth rounded play triangle (visually centered!)
      'M7.2 4.6C6.4 4.1 5.4 4.7 5.4 5.7V18.3C5.4 19.3 6.4 19.9 7.2 19.4L18.4 13.1C19.3 12.6 19.3 11.4 18.4 10.9L7.2 4.6Z',
    ],
  },
];

export const TINT_ACCENTS = [
  { name: 'Blue', color: '#3b82f6' },
  { name: 'Cyan', color: '#06b6d4' },
  { name: 'Mint', color: '#10b981' },
  { name: 'Amber', color: '#f59e0b' },
  { name: 'Coral', color: '#f43f5e' },
  { name: 'Purple', color: '#a855f7' },
  { name: 'Silver', color: '#cbd5e1' },
];
