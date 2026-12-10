import Section from './Section'
import Reveal from './Reveal'

const currently = [
  'Building and running sites for Versor’s restaurant clients',
  'Building Invariant, a teaching site that checks every page before it goes live',
  'Practising C++ on Codeforces, mostly data structures and DP',
]

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="I build things people use." meta="Chennai & Goa · IST">
      <div className="grid gap-px bg-line lg:grid-cols-[7fr_5fr]">
        <Reveal className="bg-bg">
          <div className="flex h-full flex-col justify-center space-y-5 px-5 py-12 text-base leading-relaxed text-muted sm:px-10 sm:text-lg">
            <p>
              I'm Abhishek, a third-year computer science student at BITS Pilani, Goa. In my first
              two years I founded{' '}
              <a
                href="https://versor.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-gold underline-offset-4 hover:text-accent"
              >
                Versor
              </a>
              , a small web agency for restaurants and cafés. I write every layer myself, and I won
              its 7 paying clients through 70+ in-person meetings with owners.
            </p>
            <p>
              This summer I was a software engineer intern at FourKites. I wrote the design for
              moving the team's VirtuosoQA tests to Playwright and built the converter behind it. I'm
              proudest of the check I built next to the migrated tests: it compares each one with its
              original recording and blocks any test that passes when it shouldn't, because a green
              test that asserts nothing is worse than no test.
            </p>
            <p>
              I hold my own projects to the same standard. In{' '}
              <a
                href="https://invariant.org.in/learn/dsa"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-gold underline-offset-4 hover:text-accent"
              >
                Invariant
              </a>
              , nothing reaches a reader until the build has checked it.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="bg-bg">
          <div className="flex h-full flex-col justify-center px-5 py-12 sm:px-8">
            <p className="font-mono text-[10px] tracking-[0.35em] text-accent uppercase">
              Currently
            </p>
            <ul className="mt-6 space-y-5">
              {currently.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink">
                  <span className="mt-0.5 text-pass" aria-hidden="true">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
