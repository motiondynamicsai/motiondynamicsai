// The four services: one list feeds the header menu, the footer, the home page and the service pages.
// vite.config.js reads the `to:` lines to give each page its own index.html on GitHub Pages.
export const services = [
  {
    to: '/services/analytics-platform',
    name: 'Sports analytics platform',
    short: 'Analytics platform',
    line: 'Player stats from one video feed',
    text: 'Turn match video into player stats, shot maps and clear next steps.',
    cta: 'Explore the platform',
    img: '/media/services/platform.webp',
    alt: 'The coach platform, with a match filtered to one player’s errors and each clip ready to play',
  },
  {
    to: '/services/performance-lab',
    name: 'High-performance lab',
    short: 'Performance lab',
    line: 'Optical tracking and force plates at your venue',
    text: 'Track athlete movement and force to guide performance testing.',
    cta: 'Explore the lab',
    img: '/media/services/lab.webp',
    alt: 'Concept render of an athlete on force plates under a ceiling truss of tracking cameras',
    note: 'Concept render',
  },
  {
    to: '/services/broadcast',
    name: 'Broadcast services',
    short: 'Broadcast',
    line: 'Live graphics and 3D replays',
    text: 'Bring broadcasts to life with live graphics and 3D replays.',
    cta: 'See broadcast examples',
    img: '/media/services/broadcast.webp',
    alt: 'A squash rally on the U.S. Open glass court with a player’s speed and movement drawn on the floor',
  },
  {
    to: '/services/api',
    name: 'API service',
    short: 'API',
    line: 'Our tracking inside your app',
    text: 'Add serve phase tracking and focused technique feedback to your app.',
    cta: 'Explore the API',
    img: '/media/services/teknik-compare.png',
    alt: 'Teknik serve comparison screen with current and prior match scores',
  },
];

export const psaEvents = [
  { name: 'U.S. Open 2026', note: 'Philadelphia · Nov 1 to 7', live: true },
  { name: 'CIB Egyptian Open', note: 'PSA' },
  { name: 'Qatar Classic', note: 'PSA' },
  { name: 'London Classic', note: 'PSA' },
  { name: 'Swedish Open', note: 'PSA' },
  { name: 'British Open', note: 'PSA' },
];
