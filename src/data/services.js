// The four services: one list feeds the header menu, the footer, the home page columns and the service pages.
// vite.config.js reads the `to:` lines to give each page its own index.html on GitHub Pages.
export const services = [
  {
    to: '/services/analytics-platform',
    name: 'Sports analytics platform',
    short: 'Analytics platform',
    line: 'Player stats from one video feed',
    text: 'Film a match on a phone or on installed cameras. Get stats, shot maps and clips for every player.',
    img: '/media/services/platform.webp',
    alt: 'The coach platform, with a match filtered to one player’s errors and each clip ready to play',
  },
  {
    to: '/services/performance-lab',
    name: 'High-performance lab',
    short: 'Performance lab',
    line: 'Optical tracking labs, set up at your venue',
    text: 'Optical tracking labs for institutions, businesses and clubs. University-grade capture, set up fast.',
    img: '/media/services/lab.webp',
    alt: 'Concept render of an athlete on force plates under a ceiling truss of tracking cameras',
  },
  {
    to: '/services/broadcast',
    name: 'Broadcast services',
    short: 'Broadcast',
    line: 'Real-time analytics and 3D for live sport',
    text: 'Real-time analytics, data-led visual effects and 3D reconstructions, on air at every premium SquashTV event.',
    img: '/media/services/broadcast.webp',
    alt: 'A squash rally on the U.S. Open glass court with a player’s speed and movement drawn on the floor',
  },
  {
    to: '/services/api',
    name: 'API service',
    short: 'API',
    line: 'Our tracking inside your app',
    text: 'Our platform technology inside your product. It already powers the Teknik tennis serve app.',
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
