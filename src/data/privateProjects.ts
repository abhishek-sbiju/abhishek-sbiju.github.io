export interface PrivateProject {
  name: string
  tagline: string
  description: string
  role: string
  features: string[]
  tags: string[]
  note: string
}

export const privateProjects: PrivateProject[] = [
  {
    name: 'Versor Platform Core',
    tagline: 'The engine behind versor.in',
    description:
      'A typed TypeScript core that replaces the per-client menu parsers with one configurable package. I wrote it because ten copies of the same sheet parser had drifted apart across client builds, which is what happens when client code gets copy-pasted.',
    role: 'Founder & solo engineer',
    features: [
      'One venue config holds every per-restaurant difference',
      'A Google Sheets edit reaches the live menu everywhere it appears',
      'Reads the CSV export, because Google’s typed JSON endpoint returns null for a price typed “9000 (1000ml)”',
      'Variant rows fold into one dish, and conflicting veg/non-veg flags become “both” so neither one is dropped',
      'A missing sheet raises a typed error and the page shows a fallback menu, since a blank menu during service is the worst thing that can happen to a restaurant',
      '54 Vitest tests cover the core',
    ],
    tags: ['TypeScript', 'Vitest', 'Next.js', 'Firebase'],
    note: 'Source public: github.com/abhishek-sbiju/versor-menu-core',
  },
  {
    name: 'Restaurant Client Fleet',
    tagline: '13 live builds for restaurants and cafés',
    description:
      'A full system for each restaurant (website, QR menu, owner admin and print menu) that the owner runs without calling a developer. Built on three stacks: Next.js + Firebase sites, Vite menu cards and TanStack Start websites, each with its own look.',
    role: 'Designer & developer',
    features: [
      'Owners edit their menus in Google Sheets',
      'Galleries, reservations, press and testimonials',
      'A secure owner admin on each site',
      'Print-ready A4 menu cards designed for each brand',
      'Each brand gets its own theme',
    ],
    tags: ['Next.js', 'React', 'Vite', 'TanStack Start', 'Tailwind CSS'],
    note: 'Client repositories are private by contract',
  },
]
