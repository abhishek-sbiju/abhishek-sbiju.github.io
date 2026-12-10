export interface ExperienceEntry {
  role: string
  company: string
  companyUrl?: string
  period: string
  summary: string
  bullets: string[]
  stack: string[]
  deck?: { label: string; url: string }
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Software Engineer Intern',
    company: 'FourKites',
    companyUrl: 'https://www.fourkites.com',
    period: 'May 2026 – Jul 2026',
    summary:
      'End-to-end test automation for Dynamic Yard Management System (YMS), a React/Redux platform for running freight yards.',
    bullets: [
      'Wrote and published the approved high-level design for moving the team’s VirtuosoQA tests to Playwright, and a senior engineer built the team’s base migration tooling from it. I rewrote it as v2 after parsing six real exports, because v1 was only a paper design.',
      'Built a deterministic converter from VirtuosoQA JSON exports to runnable Playwright tests. It gives the same output every run, so a migration can be diffed against production. It ran clean on real 291- and 527-step exports (zero raw XPath, zero unknown actions) and flags low-confidence selectors for review.',
      'Migrated 23 recorded journeys into production Playwright-BDD in 20 merged PRs, fixing each until it passed against a live QA environment, and stabilised 16 more ad-hoc suites. When a filter modal rendered no options, I filed it as an application bug instead of working around it in the test.',
      'Built a validation step with two engines that checks every migrated test against its original recording and blocks false passes, so a test that passes when it shouldn’t cannot ship. Four free build-time checks run before the ~10-minute QA run.',
      'Proposed moving the mechanical 250-step parse out of the LLM and into a Node converter. That cut each journey from ~4 h to ~90 min (my own timing) and made runs reproducible. I measured 82% checkpoint recurrence across 111 checkpoints to justify sharing steps between journeys.',
    ],
    stack: ['Playwright', 'playwright-bdd', 'Node.js', 'React', 'Git', 'Jira'],
    deck: { label: 'Open the interactive work deck', url: '/fourkites-deck.html' },
  },
  {
    role: 'Founder & Engineer',
    company: 'Versor',
    companyUrl: 'https://versor.in',
    period: 'Apr 2026 – Present',
    summary:
      'versor.in is a web agency that builds websites and QR menus for restaurants and cafés. It began as freelance work in April 2026, became a subscription startup in July, and turned into an agency in August when every client paid for one-time builds instead. I design, build and run every site myself.',
    bullets: [
      'Built the platform on Next.js and Firebase (Firestore, Auth, Storage), deployed on Vercel. A restaurant edits its menu in Google Sheets or an admin dashboard, and the QR menu, website and printable menu all update.',
      '7 paying clients and 13 live builds, won through 70+ in-person meetings with owners and managers, mostly after internship hours.',
      'Built menu-core after 10 per-client copies of the menu parser drifted apart. It is one typed TypeScript core with 54 tests, and a per-venue config holds every difference. Venues move to it at their next update.',
      'Did SEO for Madras Square, Chennai. Its site came first in a dated Google Places capture for “best restaurants in ECR” (16 Sep 2026).',
      'In the startup phase I set subscription pricing from ₹999 a month. Nobody subscribed, while clients paid ₹16k–₹70k per build, so I dropped the monthly plans and switched to fixed-scope one-time offers priced from my own invoices.',
    ],
    stack: ['Next.js', 'TypeScript', 'Firebase', 'Vercel', 'Google Sheets API'],
    deck: { label: 'Read the story, from startup to agency', url: 'https://versor.in/whats-this-all-about' },
  },
]
