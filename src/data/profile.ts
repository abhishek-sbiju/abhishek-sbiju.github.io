export const profile = {
  name: 'Abhishek Smitha Biju',
  firstName: 'Abhishek',
  role: 'Software Engineer & Founder',
  location: 'Chennai & Goa, India',
  email: 'abhishekbijuw2005@gmail.com',
  availability: 'Open to SWE internship roles',
  headline: 'I build software end to end, then check that it works.',
  subheadline:
    'Third-year CS at BITS Pilani, Goa. I run Versor, a small web agency that builds websites and QR menus for 7 paying restaurant and café clients. At FourKites I built the converter behind the VirtuosoQA to Playwright test migration, and the check that fails any migrated test that passes when it shouldn’t. Codeforces Specialist (max 1512).',
  resumeFile: 'Abhishek_Smitha_Biju_Resume.pdf',
  links: {
    github: 'https://github.com/abhishek-sbiju',
    linkedin: 'https://www.linkedin.com/in/abhishek-smitha-biju-7a739b321',
    codeforces: 'https://codeforces.com/profile/Abhishek_S_Biju',
    versor: 'https://versor.in',
    invariant: 'https://invariant.org.in/learn/dsa',
  },
  // Live rating is fetched from the Codeforces API (useCodeforces);
  // these values only show if the request fails.
  codeforces: {
    handle: 'Abhishek_S_Biju',
    fallbackRating: 1512,
    fallbackRank: 'Specialist',
  },
  // No public API exposes private-repo data, so these are curated —
  // update them when the numbers change (last counted Jul 2026).
  github: {
    privateRepos: 17,
    privateLanguages: { TypeScript: 16, JavaScript: 1 } as Record<string, number>,
  },
}

export const resumeUrl = `${import.meta.env.BASE_URL}${profile.resumeFile}`
