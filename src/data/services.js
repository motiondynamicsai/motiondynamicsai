// The four services: one list feeds the header menu, the footer, the home page and the service pages.
// vite.config.js reads the `to:` lines to give each page its own index.html on GitHub Pages.
export const services = [
  {
    to: '/services/analytics-platform',
    name: 'Sports analytics platform',
    short: 'Analytics platform',
    line: 'Player stats from one video feed',
    text: 'Turn footage from a phone or venue camera into player stats, shot maps and actionable insights to improve your game.',
    cta: 'Explore the platform',
    img: '/media/services/platform.webp',
    alt: 'The coach platform, with a match filtered to one player’s errors and each clip ready to play',
  },
  {
    to: '/services/performance-lab',
    name: 'High-performance lab',
    short: 'Performance lab',
    line: 'Optical tracking and force plates at your venue',
    text: 'Bring movement testing to your venue. We install optical tracking cameras and force plates so your team can see how an athlete moves and the force they produce.',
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
    text: 'Bring audiences closer to the action. Show the details of every move with live graphics, then replay key moments from a new angle in 3D.',
    cta: 'See broadcast examples',
    img: '/media/services/broadcast.webp',
    alt: 'A squash rally on the U.S. Open glass court with a player’s speed and movement drawn on the floor',
  },
  {
    to: '/services/api',
    name: 'API service',
    short: 'API',
    line: 'Our tracking inside your app',
    text: 'Give players feedback on their technique inside your app. Teknik uses our tracking to break a tennis serve into phases and show players where to focus.',
    cta: 'Explore the API',
    img: '/media/services/api.webp',
    alt: 'The Teknik app’s technique breakdown, with a score for each phase of a tennis serve',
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
