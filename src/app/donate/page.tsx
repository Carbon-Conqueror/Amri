import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Container } from '@/components/Section';
import { DonationSelector } from '@/components/DonationSelector';
import { Accordion } from '@/components/Accordion';

export const metadata: Metadata = {
  title: 'Donate',
  description: 'Support Amrix Forde with a direct contribution toward verified humanitarian work.',
};

const faqItems = [
  {
    question: 'How is my contribution used?',
    answer:
      'Contributions are directed to the program you select, or to where the need is greatest if you choose "Where Needed Most." Funds are tracked against their intended purpose and reported on our Transparency page.',
  },
  {
    question: 'Is my payment secure?',
    answer:
      'Payments are processed by a licensed third-party payment provider using industry-standard encryption. Amrix Forde never sees or stores your card or bank details.',
  },
  {
    question: 'Will I receive a receipt?',
    answer: 'Yes. A receipt is issued automatically to the email address you provide upon confirmation.',
  },
  {
    question: 'What is your refund policy?',
    answer:
      'If a contribution was made in error, contact us within 14 days at the email on our Contact page and we will process a refund through the original payment method.',
  },
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        label="Donate"
        headline="Support work that acts on what it finds."
        description="Your contribution funds verified, documented humanitarian work — not speculative campaigns."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Donate' }]}
      />

      <section className="py-9 md:py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-9">
            <div>
              <h2 className="font-serif text-2xl text-ink mb-4">Why It Matters</h2>
              <p className="text-lg text-muted leading-relaxed max-w-prose mb-8">
                Every contribution goes toward practical, verified work — supporting care
                institutions, funding medical access, and responding to needs we have assessed
                directly. We report on how funds are used because trust has to be earned, not
                assumed.
              </p>
              <h2 className="font-serif text-xl text-ink mb-4">Common Questions</h2>
              <Accordion items={faqItems} />
            </div>
            <div>
              <DonationSelector />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
