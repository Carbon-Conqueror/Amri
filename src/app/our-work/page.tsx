import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Container, SectionIntro } from '@/components/Section';
import { ProgramBlock } from '@/components/ProgramBlock';
import { EmptyState } from '@/components/EmptyState';
import { CTASection } from '@/components/CTASection';
import { Timeline } from '@/components/Timeline';
import { programs } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Our Work',
  description:
    'Amrix Forde focuses on two program areas: Orphan Care and Medical Aid — supporting people and institutions where responsible action can create meaningful value.',
};

export default function OurWorkPage() {
  return (
    <>
      <PageHero
        label="Our Work"
        headline="Where We Serve"
        description="We concentrate on a small number of program areas so that support is deliberate, verified, and accountable — rather than spread thin."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Our Work' }]}
      />

      <section className="py-9 md:py-10">
        <Container>
          <div className="flex flex-col gap-9 md:gap-10">
            {programs.map((program, i) => (
              <ProgramBlock key={program.slug} program={program} reverse={i % 2 === 1} />
            ))}
          </div>
        </Container>
      </section>

      {/* How Projects Are Selected */}
      <section className="py-9 md:py-10 bg-stone border-y border-border">
        <Container>
          <SectionIntro label="How Projects Are Selected" headline="From Intention to Impact" />
          <div className="mt-8 md:mt-9">
            <Timeline />
          </div>
        </Container>
      </section>

      {/* Current Initiatives */}
      <section className="py-9 md:py-10">
        <Container>
          <SectionIntro label="Current Initiatives" headline="Active and upcoming work" />
          <div className="mt-9">
            <EmptyState
              title="No verified initiatives are published yet"
              description="Specific initiatives are published here once they have been assessed, planned, and confirmed. We do not publish projects before they are verified."
            />
          </div>
        </Container>
      </section>

      <CTASection
        headline="Support work that is verified before it is funded."
        description="Direct your support to where it can create the most meaningful, accountable value."
        primary={{ label: 'Support Our Mission', href: '/donate' }}
        secondary={{ label: 'View Impact', href: '/impact' }}
      />
    </>
  );
}
