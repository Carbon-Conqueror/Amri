import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Container } from '@/components/Section';
import { GalleryGrid } from '@/components/GalleryGrid';
import { galleryItems } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Documented field photography from Amrix Forde programs.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        label="Gallery"
        headline="Documented in the field."
        description="Photography published here is captured during our work and reviewed before publication to respect the people it shows."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]}
      />
      <section className="py-9 md:py-10">
        <Container>
          <GalleryGrid items={galleryItems} />
        </Container>
      </section>
    </>
  );
}
