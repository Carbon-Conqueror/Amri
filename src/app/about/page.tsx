import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Container, SectionIntro } from '@/components/Section';
import { PhotoPlaceholder } from '@/components/PhotoPlaceholder';
import { Timeline } from '@/components/Timeline';
import { CTASection } from '@/components/CTASection';
import { values } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Amrix Forde translates compassion into practical humanitarian support that protects dignity and improves lives.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Amrix Forde"
        headline="Built to serve with purpose."
        description="Amrix Forde exists to turn compassion into responsible humanitarian action — grounded in dignity, discipline, and accountability."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]}
      />

      {/* Our Story */}
      <section className="py-9 md:py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-9 items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                Our Story
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-ink leading-[1.2] mb-5">
                A commitment to act, built one responsible decision at a time.
              </h2>
              <div className="space-y-4 text-lg text-muted leading-relaxed max-w-prose">
                <p>
                  Amrix Forde was founded on a simple premise: compassion only creates change
                  when it is followed by responsible action. Rather than starting from ambition,
                  we started from discipline — building the processes needed to identify real
                  needs, verify them, and respond in a way we can account for.
                </p>
                <p>
                  We are early in that work. Our priority is not to appear larger than we are,
                  but to build a foundation — in governance, verification, and reporting — that
                  can support meaningful humanitarian work for the long term.
                </p>
              </div>
            </div>
            <PhotoPlaceholder
              ratio="aspect-[4/5]"
              tone={4}
              label="Documentary photograph representing the founding work of Amrix Forde"
              caption="Foundational work — Getting started"
            />
          </div>
        </Container>
      </section>

      {/* Mission / Vision */}
      <section className="py-9 md:py-10 bg-stone border-y border-border">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-9">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                Mission
              </p>
              <p className="font-serif text-2xl md:text-3xl text-ink leading-[1.3] max-w-prose">
                To translate compassion into practical humanitarian support that protects
                dignity and improves lives.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                Vision
              </p>
              <p className="font-serif text-2xl md:text-3xl text-ink leading-[1.3] max-w-prose">
                A world where meaningful support reaches people when they need it most.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-9 md:py-10">
        <Container>
          <SectionIntro label="What We Stand For" headline="Our Values" />
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, i) => (
              <div key={value.title} className="border-t-2 border-accent pt-4">
                <span className="text-xs font-serif text-muted block mb-2">
                  0{i + 1}
                </span>
                <h3 className="font-serif text-lg text-ink mb-1.5">{value.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* How We Work */}
      <section className="py-9 md:py-10 bg-stone">
        <Container>
          <SectionIntro label="How We Work" headline="From Intention to Impact" />
          <div className="mt-8 md:mt-9">
            <Timeline />
          </div>
        </Container>
      </section>

      {/* Leadership & Governance */}
      <section className="py-9 md:py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-9">
            <SectionIntro label="Leadership & Governance" headline="A small team, held to clear standards.">
              Amrix Forde is led by a working team responsible for program design, partner
              verification, and financial oversight. As the organization grows, governance
              structures — including independent review of major decisions — will scale with
              it and be published in full on our Transparency page.
            </SectionIntro>
            <div className="flex flex-col gap-6">
              <div className="border-l-2 border-accent pl-5">
                <h3 className="font-serif text-lg text-ink mb-1">Program Oversight</h3>
                <p className="text-sm text-muted leading-relaxed">
                  Every initiative is reviewed against documented need before it is approved for
                  support.
                </p>
              </div>
              <div className="border-l-2 border-accent pl-5">
                <h3 className="font-serif text-lg text-ink mb-1">Financial Accountability</h3>
                <p className="text-sm text-muted leading-relaxed">
                  Funds are tracked against their intended purpose, with reporting published as
                  it is finalized.
                </p>
              </div>
              <div className="border-l-2 border-accent pl-5">
                <h3 className="font-serif text-lg text-ink mb-1">Partner Verification</h3>
                <p className="text-sm text-muted leading-relaxed">
                  Care institutions and providers are verified directly before any support is
                  committed.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Future Direction */}
      <section className="py-9 md:py-10 bg-stone border-t border-border">
        <Container>
          <SectionIntro label="Future Direction" headline="Where we are headed.">
            As Amrix Forde grows, our focus stays the same: verify real needs, act
            responsibly, and report honestly on what happened. Growth is a means to serve more
            people well — not an end in itself.
          </SectionIntro>
        </Container>
      </section>

      <CTASection
        label="Transparency"
        headline="See how we work, in detail."
        description="Governance, policies, and reporting — published as they are finalized."
        primary={{ label: 'Explore Transparency', href: '/transparency' }}
        secondary={{ label: 'View Our Work', href: '/our-work' }}
      />
    </>
  );
}
