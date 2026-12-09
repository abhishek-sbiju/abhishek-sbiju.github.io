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
      'A typed TypeScript core that collapses the per-client menu parsers into one configurable package, plus the multi-tenant admin behind every Versor restaurant. It exists because thirteen forked copies of the same sheet parser drifted apart across the client fleet — the exact silent-config-drift failure that copy-pasted client builds produce.',
    role: 'Founder & solo engineer',
    features: [
      'One venue config absorbs all per-restaurant drift',
      'Google Sheets → live menu sync across every touchpoint',
      'Reads the CSV export rather than Google’s typed JSON endpoint, which silently returns null for a price typed “9000 (1000ml)”',
      'Variant rows fold into one dish; conflicting veg/non-veg flags promote to “both” rather than one silently winning',
      'A missing sheet is a typed error, not a crash — the page renders a fallback menu, because a blank menu during service is the worst possible failure',
      '39-test Vitest suite guarding the core',
    ],
    tags: ['TypeScript', 'Vitest', 'Next.js', 'Firebase'],
    note: 'Source available upon request',
  },
  {
    name: 'Restaurant Client Fleet',
    tagline: '13 production builds for restaurants and cafés',
    description:
      'A full software system per restaurant — website, QR menu, owner admin, and print — that owners control end to end without ever calling a developer. Built across three stacks (Next.js + Firebase sites, Vite menu cards, TanStack Start websites), each with its own visual identity.',
    role: 'Designer & developer',
    features: [
      'Owner-editable menus from Google Sheets — no developer needed',
      'Galleries, reservations, press and testimonials',
      'Secure owner admin per site',
      'Print-ready A4 menu cards designed per brand',
      'Themes built per brand, not from a template',
    ],
    tags: ['Next.js', 'React', 'Vite', 'TanStack Start', 'Tailwind CSS'],
    note: 'Client repositories — private by contract',
  },
]
