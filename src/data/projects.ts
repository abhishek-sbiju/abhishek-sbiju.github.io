export interface Project {
  name: string
  tagline: string
  description: string
  highlight?: string
  tags: string[]
  github?: string
  live?: string
  /** Extra labelled links, for entries that point at more than one place. */
  links?: { label: string; url: string }[]
  badge?: 'Client work' | 'Internal tooling' | 'Open source'
  /** Optional screenshot path (put the file in public/ and reference it here). */
  image?: string
}

export const projects: Project[] = [
  {
    name: 'Invariant: Learn',
    tagline: 'Algorithms and chess trainer that checks its own build',
    description:
      'A teaching site where the build checks every page before a reader sees it. A Python pipeline generates the lessons from data, then audits them for design-token drift and biased drill answers. The audit reads the built HTML, so a page that wasn’t rebuilt fails too. The 1,128 chess exercises are decoded from the book’s own diagram glyphs. That font encodes each square’s colour in letter case, so a wrongly sliced grid contradicts itself on the first row. A second chess deck plays through Fischer’s 60 games.',
    highlight: '1,128 exercises decoded · the verifier is tested by corrupting a number on purpose',
    tags: ['Python', 'JavaScript', 'Playwright', 'chess.js'],
    github: 'https://github.com/abhishek-sbiju/invariant',
    live: 'https://invariant.org.in/learn/dsa',
    badge: 'Open source',
  },
  {
    name: 'Invariant: Life',
    tagline: 'Offline-first personal operations system',
    description:
      'The other half of Invariant: work, intake, training and a timetable in one dashboard, with money and a journal still to come. An Android app writes to Firestore and the laptop shows the change the same second, and both work offline and reconcile afterwards. Deletes are always soft, because a hard delete can’t reach a device that was offline when it happened, and nothing two devices can edit is stored as an array. The app is owner-only, so the link goes to the public overview. The architecture, schema and correctness rules are mine; most of the application code was written with AI help.',
    highlight:
      'One of 63 test suites checks that the deployed security rules match the repo, and writing it found a real hole',
    tags: ['Firestore', 'JavaScript', 'Capacitor', 'Playwright', 'Python'],
    live: 'https://invariant.org.in',
  },
  {
    name: 'Versor',
    tagline: 'Websites and QR menus for restaurants',
    description:
      'A restaurant edits its menu once, in Google Sheets or an admin dashboard, and its QR menu, website and printable menu all update from that one edit. Each restaurant has its own secure admin and an image pipeline, and a template setup for onboarding turned near-identical client builds into one product.',
    highlight: '7 paying clients · 13 live builds · 70+ owner meetings',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Vercel'],
    live: 'https://versor.in',
  },
  {
    name: 'VirtuosoQA to Playwright converter',
    tagline: 'Deterministic test migration tool at FourKites',
    description:
      'Turns recorded VirtuosoQA journeys into runnable Playwright tests and accounts for every step. It gives the same output every run, so a migration can be diffed against production. A ladder of selector rules keeps tests on stable, user-facing handles and flags low-confidence matches for review.',
    highlight: 'Clean on 291- and 527-step exports · zero raw XPath, zero unknown actions',
    tags: ['Playwright', 'playwright-bdd', 'Node.js'],
    badge: 'Internal tooling',
  },
  {
    name: 'MadrasSquare',
    tagline: 'Restaurant menu & ordering system',
    description:
      'A menu that restaurant staff edit themselves, with items, prices and availability updating live. Customers can submit banquet selections, which sends an automatic confirmation email. Built mobile-first, since nearly all its traffic is on phones.',
    tags: ['React', 'Tailwind CSS', 'Vite', 'C#'],
    live: 'https://madras-square.vercel.app',
    badge: 'Client work',
  },
  {
    name: 'SpaceSaber & The Last Human',
    tagline: 'Two Unity games, built and published',
    description:
      'A 2D space shooter and a 2D platformer, both from Unity course projects and both published, with the art, audio and packaging done. SpaceSaber plays in the browser and The Last Human is a download. On SpaceSaber I redid the level layouts and the menu; the gameplay systems are the course’s own. Finishing and shipping turned out to be a separate skill from writing the code.',
    highlight: 'Both published on itch.io · The Last Human source public',
    tags: ['Unity', 'C#'],
    github: 'https://github.com/abhishek-sbiju/TheLastHuman-2DGame-',
    links: [
      { label: 'Play', url: 'https://abhisheksbiju.itch.io/spacesaber' },
      { label: 'Download', url: 'https://abhisheksbiju.itch.io/thelasthuman' },
    ],
  },
  {
    name: 'Restaurant sites in production',
    tagline: 'Thirteen client builds, from first idea to live site',
    description:
      'Production websites and QR menu systems for restaurants and cafés. Each has its own look, a menu the owner edits in a Google Sheet, a gallery, reservations and a secure owner admin. Versor grew out of the architecture these builds shared.',
    highlight: 'Shipped before third year',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Firebase'],
    live: 'https://ak7royalemirates.com',
    badge: 'Client work',
  },
]
