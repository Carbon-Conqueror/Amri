import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/PageHero';
import { Container, SectionIntro } from '@/components/Section';
import { PhotoPlaceholder } from '@/components/PhotoPlaceholder';
import { EmptyState } from '@/components/EmptyState';
import { CTASection } from '@/components/CTASection';
import { programs } from '@/lib/content';

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) return {};
  return {
    title: program.title,
    description: program.summary,
  };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  if (!program) notFound();

  return (
    <>
      <PageHero
        label="Our Work"
        headline={program.title}
        description={program.tagline}
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Our Work', href: '/our-work' },
          { label: program.title },
        ]}
      />

      <section className="py-9 md:py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-9 items-start">
            <div className="lg:sticky lg:top-28">
              <PhotoPlaceholder
                ratio="aspect-[4/5]"
                tone={program.tone === 1 ? 3 : 5}
                label={`Documentary photograph representing the ${program.title} program`}
                caption={program.title}
              />
            </div>
            <div className="flex flex-col gap-9">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                  The Problem
                </p>
                <p className="text-lg text-muted leading-relaxed max-w-prose">{program.problem}</p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                  Why It Matters
                </p>
                <p className="text-lg text-muted leading-relaxed max-w-prose">
                  {program.whyItMatters}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                  What Amrix Forde Does
                </p>
                <ul className="flex flex-col gap-3">
                  {program.whatWeDo.map((item) => (
                    <li key={item} className="flex gap-3 text-base text-ink">
                      <span className="text-accent mt-1" aria-hidden="true">
                        &mdash;
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                  How Support Is Delivered
                </p>
                <p className="text-lg text-muted leading-relaxed max-w-prose">
                  {program.howSupportIsDelivered}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Current Work */}
      <section className="py-9 md:py-10 bg-stone border-y border-border">
        <Container>
          <SectionIntro label="Current Work" headline="Where this program stands today" />
          <p className="mt-6 text-lg text-muted leading-relaxed max-w-prose">
            {program.currentWork}
          </p>
        </Container>
      </section>

      {/* Measured Impact */}
      <section className="py-9 md:py-10">
        <Container>
          <SectionIntro label="Measured Impact" headline="Reported once it can be verified" />
          <div className="mt-9">
            <EmptyState
              title="No verified figures for this program yet"
              description="We publish outcome data for this program only once it has been documented and verified — not before."
            />
          </div>
        </Container>
      </section>

      <CTASection
        headline={`Help make ${program.title} possible.`}
        description="Your support goes directly toward verified, well-documented work in this program area."
        primary={{ label: `Support ${program.shortTitle}`, href: '/donate' }}
        secondary={{ label: 'Explore Other Programs', href: '/our-work' }}
      />
    </>
  );
}
