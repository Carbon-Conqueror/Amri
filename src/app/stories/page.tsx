import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Container } from '@/components/Section';
import { StoriesList } from '@/components/StoriesList';
import { CTASection } from '@/components/CTASection';
import { stories } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Stories',
  description:
    'Documented, consent-cleared accounts of the people and institutions Amrix Forde has worked with.',
};

export default function StoriesPage() {
  return (
    <>
      <PageHero
        label="Human Stories"
        headline="Behind Every Outcome Is a Human Story"
        description="We publish stories carefully — reviewed for accuracy and cleared for consent — because the people behind our work deserve to be represented with respect, not used to generate sympathy."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Stories' }]}
      />

      <section className="py-9 md:py-10">
        <Container>
          <StoriesList stories={stories} />
        </Container>
      </section>

      <CTASection
        headline="Every story starts with someone choosing to act."
        description="Support work that creates outcomes worth documenting."
        primary={{ label: 'Support Our Mission', href: '/donate' }}
        secondary={{ label: 'View the Gallery', href: '/gallery' }}
      />
    </>
  );
}
