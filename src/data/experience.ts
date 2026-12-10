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
    period: 'May 2026 — Jul 2026',
    summary:
      'End-to-end test automation for Dynamic Yard Management System (YMS), a React/Redux platform for freight-yard operations.',
    bullets: [
      'Authored and published the approved high-level design for the VirtuosoQA → Playwright test migration; a senior engineer then built the team’s base migration tooling per that HLD. Rewrote v2 after parsing six real exports, because v1 was a paper design.',
      'Built a deterministic converter from VirtuosoQA JSON exports to runnable Playwright tests — same output every run, so a migration could be diffed against production instead of trusted. Clean on real 291- and 527-step exports: zero raw XPath, zero unknown actions, low-confidence selectors flagged rather than silently emitted.',
      'Migrated 23 recorded journeys into production Playwright-BDD across 20 merged PRs, each healed green against a live QA environment, and hardened 16 further ad-hoc suites. Filed a genuine application defect rather than masking a filter modal that rendered no options.',
      'Built a dual-engine validation lane: every migrated test is reconciled against its original recording by an oracle that hard-blocks false-greens — a test that passes when it should not cannot ship. Four zero-cost build-time gates run before the ~10-minute QA run.',
      'Moved the mechanical 250-step parse out of the LLM and into a Node converter — my proposal — cutting per-journey turnaround from ~4 h to ~90 min (self-measured) and making runs reproducible. Measured 82% checkpoint recurrence across 111 checkpoints to justify the shared-step approach.',
    ],
    stack: ['Playwright', 'playwright-bdd', 'Node.js', 'React', 'Git', 'Jira'],
    deck: { label: 'Open the interactive work deck', url: '/fourkites-deck.html' },
  },
  {
    role: 'Founder & Engineer',
    company: 'Versor',
    companyUrl: 'https://versor.in',
    period: 'Apr 2026 — Present',
    summary:
      'versor.in — a web agency that builds websites and QR menus for restaurants and cafés. It started as freelance work in April 2026, became a subscription startup in July, and turned into an agency in August when every client paid for one-time builds instead. I design, build and run every site myself.',
    bullets: [
      'Built the whole platform on Next.js and Firebase (Firestore, Auth, Storage), deployed on Vercel: a restaurant edits its menu from Google Sheets or an admin dashboard and it publishes across its QR menu, website and printable menu.',
      '7 paying clients, won through 70+ in-person meetings with owners and managers, mostly held after internship hours; 13 live builds in all.',
      'Built menu-core after 10 per-client copies of the menu parser drifted apart: one typed TypeScript core with 54 tests, where a per-venue config holds every difference. Venues move to it at their next update.',
      'In the startup phase, designed India-first subscription pricing from ₹999 a month. Nobody subscribed, while clients paid ₹16k–₹70k per build, so I deleted the monthly plans and moved to fixed, scoped one-time offers priced from my own invoices.',
    ],
    stack: ['Next.js', 'TypeScript', 'Firebase', 'Vercel', 'Google Sheets API'],
    deck: { label: 'Read the story, from startup to agency', url: 'https://versor.in/whats-this-all-about' },
  },
]
