// All game content lives here. Edit titles, text and links below.
//
// WHERE TO PASTE DOWNLOAD LINKS:
//   links.direct  -> direct download URL (Google Drive, Dropbox, your host...)
//   links.itch    -> your itch.io game page URL
// Leave a link as an empty string ('') to hide that button on the site.
export const games = [
  {
    id: 'the-last-lesson',
    title: 'The Last Lesson',
    mark: 'LL',
    tagline: 'Some lessons stay with you forever.',
    description:
      'The Last Lesson is Burxk Studio’s debut release — a single-player experience built in Unreal Engine 5. It is focused on atmosphere, pacing and the small details that make a world feel real. Download it below and see where it takes you.',
    genre: 'Single-player Story',
    status: 'Released',
    year: '2026',
    engine: 'Unreal Engine 5',
    platforms: ['PC'],
    colors: ['#e11d48', '#8b5cf6', '#120812'],
    tags: ['Singleplayer', 'Story Rich', 'Atmospheric'],
    availability: 'Free',
    features: [
      'Single-player campaign built in Unreal Engine 5',
      'Atmospheric level design and lighting',
      'Story-driven experience from start to finish',
      'Optimised for Windows PC',
    ],
    requirements: {
      minimum: [
        'OS: Windows 10 64-bit',
        'Processor: Intel Core i5-8400 / AMD Ryzen 5 2600',
        'Memory: 8 GB RAM',
        'Graphics: NVIDIA GTX 1060 6 GB / AMD RX 580',
        'Storage: 12 GB available space',
      ],
      recommended: [
        'OS: Windows 11 64-bit',
        'Processor: Intel Core i7-10700 / AMD Ryzen 7 3700X',
        'Memory: 16 GB RAM',
        'Graphics: NVIDIA RTX 2060 / AMD RX 5700',
        'Storage: 12 GB SSD',
      ],
    },
    links: {
      direct: '', // <- paste your DIRECT download link here
      itch: 'https://burxk-studio.itch.io/thelastlesson', // <- itch.io page
    },
  },
  {
    id: 'slot-1',
    title: 'Slot 1',
    mark: 'S1',
    tagline: 'The next Burxk Studio project is in the works.',
    description:
      'Our next game is in active development. “Slot 1” is a working title — the world, the mechanics and the reveal date are under wraps for now. Follow the studio on itch.io to be the first to know when it goes public.',
    genre: 'Untitled Project',
    status: 'In Development',
    year: 'TBA',
    engine: 'Unreal Engine 5',
    platforms: ['PC'],
    colors: ['#22d3ee', '#3b82f6', '#061018'],
    tags: ['Singleplayer', 'In Development'],
    availability: 'Coming soon',
    features: [
      'Currently in active development',
      'Built in Unreal Engine 5',
      'Screenshots and details to be revealed',
    ],
    links: {
      direct: '', // <- leave empty while in development
      itch: '', // <- optional: your itch.io page
    },
  },
]

export const marqueeItems = [
  'The Last Lesson — out now',
  'Slot 1 — in development',
  'Unreal Engine 5',
  'Built for PC',
  'Independent Studio',
  '2026',
]
