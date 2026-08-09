import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/Section';
import { Breadcrumb } from '@/components/Breadcrumb';
import { PhotoPlaceholder } from '@/components/PhotoPlaceholder';
import { CTASection } from '@/components/CTASection';
import { stories } from '@/lib/content';

export function generateStaticParams() {
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) return {};
  return { title: story.title, description: story.summary };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) notFound();

  return (
    <>
      <section className="pt-7 md:pt-8 pb-8 border-b border-border">
        <Container>
          <div className="mb-6">
            <Breadcrumb
              items={[
                { label: 'Home', href: '/' },
                { label: 'Stories', href: '/stories' },
                { label: story.title },
              ]}
            />
          </div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-4">
            {story.category} &middot; {story.date}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-ink leading-[1.15] max-w-[24ch]">
            {story.title}
          </h1>
        </Container>
      </section>

      <section className="py-9 md:py-10">
        <Container>
          <PhotoPlaceholder
            ratio="aspect-[16/9]"
            tone={2}
            label={`Documentary photograph accompanying the story: ${story.title}`}
            className="mb-9"
          />
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-9">
            <div className="space-y-5 text-lg text-ink leading-relaxed max-w-prose">
              {story.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            <aside className="border-t lg:border-t-0 lg:border-l border-border pt-6 lg:pt-0 lg:pl-8">
              <h2 className="text-xs font-semibold tracking-[0.1em] uppercase text-muted mb-2">
                Outcome
              </h2>
              <p className="text-base text-ink leading-relaxed mb-6">{story.outcome}</p>
              <h2 className="text-xs font-semibold tracking-[0.1em] uppercase text-muted mb-2">
                Program
              </h2>
              <p className="text-base text-ink">{story.program}</p>
            </aside>
          </div>
        </Container>
      </section>

      <CTASection
        headline="Support work like this."
        primary={{ label: 'Support Our Mission', href: '/donate' }}
        secondary={{ label: 'Read More Stories', href: '/stories' }}
      />
    </>
  );
}
