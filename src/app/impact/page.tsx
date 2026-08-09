import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Container, SectionIntro } from '@/components/Section';
import { EmptyState } from '@/components/EmptyState';
import { ImpactMetric } from '@/components/ImpactMetric';
import { CTASection } from '@/components/CTASection';
import { impactMetrics, programs } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Impact',
  description:
    'Amrix Forde publishes impact figures only once they can be verified — never estimated or projected.',
};

export default function ImpactPage() {
  const hasImpactData = impactMetrics.some((m) => m.value !== null);

  return (
    <>
      <PageHero
        label="Impact"
        headline="Impact should be measured, not claimed."
        description="Every figure on this page reflects verified, documented outcomes. Where we do not yet have verified data, we say so plainly rather than estimate."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Impact' }]}
      />

      {/* Overall Impact */}
      <section className="py-9 md:py-10 bg-ink">
        <Container>
          <SectionIntro dark label="Overall Impact" headline="Organization-wide figures" />
          {hasImpactData ? (
            <div className="mt-9 grid grid-cols-2 md:grid-cols-4 gap-6">
              {impactMetrics.map((metric) => (
                <ImpactMetric key={metric.label} metric={metric} />
              ))}
            </div>
          ) : (
            <div className="mt-9">
              <EmptyState
                dark
                title="Verified impact data is not yet published"
                description="Impact reporting will be published as verified data becomes available."
              />
            </div>
          )}
        </Container>
      </section>

      {/* Program Impact */}
      <section className="py-9 md:py-10">
        <Container>
          <SectionIntro label="Program Impact" headline="Outcomes by program area" />
          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((program) => (
              <div key={program.slug} className="border border-border rounded-md p-6">
                <h3 className="font-serif text-xl text-ink mb-3">{program.title}</h3>
                <EmptyState
                  bordered={false}
                  align="left"
                  title="No verified figures yet"
                  description="Program-level outcomes will be published here once documented and verified."
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Active / Completed Initiatives */}
      <section className="py-9 md:py-10 bg-stone border-y border-border">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <SectionIntro label="Active Initiatives" headline="In progress" />
              <div className="mt-6">
                <EmptyState
                  title="No active initiatives listed"
                  description="Initiatives appear here once assessment and planning are complete."
                />
              </div>
            </div>
            <div>
              <SectionIntro label="Completed Initiatives" headline="Concluded work" />
              <div className="mt-6">
                <EmptyState
                  title="No completed initiatives yet"
                  description="Concluded initiatives, with their documented outcomes, will be archived here."
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Impact Stories */}
      <section className="py-9 md:py-10">
        <Container>
          <SectionIntro label="Impact Stories" headline="Individual outcomes, told carefully" />
          <div className="mt-6">
            <EmptyState
              title="Stories are being prepared for publication"
              description="Every story is reviewed and consent-cleared before publication. Visit our Stories page for updates."
            />
          </div>
        </Container>
      </section>

      {/* Reports & Updates */}
      <section className="py-9 md:py-10 bg-stone border-y border-border">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <SectionIntro label="Annual Reports" headline="Published reporting" />
              <div className="mt-6">
                <EmptyState
                  title="No reports published yet"
                  description="Annual and financial reports will be published on our Transparency page once finalized."
                />
              </div>
            </div>
            <div>
              <SectionIntro label="Progress Updates" headline="Ongoing documentation" />
              <div className="mt-6">
                <EmptyState
                  title="No progress updates yet"
                  description="Periodic updates on active work will be published here as initiatives proceed."
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        label="Transparency"
        headline="Read how we define and verify impact."
        primary={{ label: 'Explore Transparency', href: '/transparency' }}
        secondary={{ label: 'Explore Our Work', href: '/our-work' }}
      />
    </>
  );
}
