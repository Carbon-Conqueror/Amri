import type { Metadata } from 'next';
import Link from 'next/link';
import { Hero } from '@/components/Hero';
import { Container, SectionIntro } from '@/components/Section';
import { ProgramBlock } from '@/components/ProgramBlock';
import { Timeline } from '@/components/Timeline';
import { ImpactMetric } from '@/components/ImpactMetric';
import { StoryCard } from '@/components/StoryCard';
import { EmptyState } from '@/components/EmptyState';
import { CTASection } from '@/components/CTASection';
import { Button } from '@/components/Button';
import { trustStrip, programs, impactMetrics, stories, involvedPaths } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Home',
  description:
    'Amrix Forde works to provide responsible humanitarian support through practical action, dignity, transparency, and care.',
};

export default function HomePage() {
  const hasImpactData = impactMetrics.some((m) => m.value !== null);

  return (
    <>
      <Hero />

      {/* Trust strip */}
      <section className="border-y border-border py-5">
        <Container>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {trustStrip.map((item, i) => (
              <li key={item} className="flex items-center gap-8">
                <span className="text-sm font-semibold tracking-[0.04em] text-ink">{item}</span>
                {i < trustStrip.length - 1 && (
                  <span className="hidden sm:block w-px h-4 bg-border" aria-hidden="true" />
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why We Exist */}
      <section className="py-9 md:py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-9">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                Why We Exist
              </p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-ink leading-[1.15]">
                Compassion becomes meaningful when it becomes action.
              </h2>
            </div>
            <div className="lg:pt-12">
              <p className="text-lg text-muted leading-relaxed max-w-prose">
                Amrix Forde exists to translate concern into practical humanitarian support.
                We work directly with care institutions and individuals to identify genuine
                needs, then respond with responsible, well-documented action — because
                intention alone does not change a person&rsquo;s circumstances. Deliberate,
                accountable work does.
              </p>
              <div className="mt-6">
                <Link href="/about" className="text-sm font-semibold text-ink link-underline">
                  Learn about our approach
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Our Work */}
      <section className="py-9 md:py-10 bg-stone">
        <Container>
          <div className="mb-8 md:mb-9 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <SectionIntro label="Our Work" headline="Where We Serve" />
            <Button href="/our-work" variant="tertiary">
              View all programs &rarr;
            </Button>
          </div>
          <div className="flex flex-col gap-9 md:gap-10">
            {programs.map((program, i) => (
              <ProgramBlock key={program.slug} program={program} reverse={i % 2 === 1} />
            ))}
          </div>
        </Container>
      </section>

      {/* How We Work */}
      <section className="py-9 md:py-10">
        <Container>
          <SectionIntro label="How We Work" headline="From Intention to Impact" />
          <div className="mt-8 md:mt-9">
            <Timeline />
          </div>
        </Container>
      </section>

      {/* Impact */}
      <section className="py-9 md:py-10 bg-ink">
        <Container>
          <SectionIntro
            dark
            label="Impact"
            headline="Impact should be measured, not claimed."
          >
            Every figure published here reflects verified, documented outcomes — nothing more.
          </SectionIntro>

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
                description="Impact reporting will be published as verified data becomes available. We report outcomes we can document — not estimates."
              />
            </div>
          )}

          <div className="mt-8">
            <Button href="/impact" variant="inverse">
              View Impact
            </Button>
          </div>
        </Container>
      </section>

      {/* Human Stories */}
      <section className="py-9 md:py-10">
        <Container>
          <SectionIntro label="Human Stories" headline="Behind Every Outcome Is a Human Story" />
          {stories.length > 0 ? (
            <div className="mt-9 grid grid-cols-1 md:grid-cols-3 gap-6">
              {stories.slice(0, 3).map((story, i) => (
                <StoryCard key={story.slug} story={story} tone={((i % 6) + 1) as 1} />
              ))}
            </div>
          ) : (
            <div className="mt-9">
              <EmptyState
                title="Stories are being prepared for publication"
                description="Every story we publish is reviewed and consent-cleared to protect the people it describes. Verified accounts will appear here as they are ready."
              />
            </div>
          )}
        </Container>
      </section>

      {/* Transparency */}
      <section className="py-9 md:py-10 bg-stone border-y border-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
            <SectionIntro
              label="Transparency"
              headline="Trust is built through transparency."
            >
              We publish how decisions are made, how support is used, and how outcomes are
              documented — including governance information, policies, and reports as they are
              finalized.
            </SectionIntro>
            <Button href="/transparency" size="lg">
              Explore Transparency
            </Button>
          </div>
        </Container>
      </section>

      {/* Get Involved */}
      <section className="py-9 md:py-10">
        <Container>
          <SectionIntro label="Get Involved" headline="There Is More Than One Way to Serve." />
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
            {involvedPaths.map((path) => (
              <div key={path.title} className="bg-surface p-6 flex flex-col">
                <h3 className="font-serif text-xl text-ink mb-2">{path.title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-6 flex-1">
                  {path.description}
                </p>
                <Link href={path.href} className="text-sm font-semibold text-ink link-underline">
                  {path.cta} &rarr;
                </Link>
              </div>
            ))}
            <div className="bg-accent p-6 flex flex-col justify-center">
              <p className="font-serif text-xl text-white leading-snug">
                &ldquo;Humanity Through Actions. Serve Others.&rdquo;
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CTASection
        headline="Humanity begins when someone chooses to act."
        description="Be part of practical work that brings meaningful support to people when it matters."
        primary={{ label: 'Join the Mission', href: '/donate' }}
        secondary={{ label: 'Explore Our Work', href: '/our-work' }}
      />
    </>
  );
}
