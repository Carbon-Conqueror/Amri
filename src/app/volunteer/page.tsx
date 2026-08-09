import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Container, SectionIntro } from '@/components/Section';
import { VolunteerForm } from '@/components/VolunteerForm';
import { EmptyState } from '@/components/EmptyState';
import { Accordion } from '@/components/Accordion';

export const metadata: Metadata = {
  title: 'Volunteer',
  description: 'Give your time. Create meaningful impact with Amrix Forde.',
};

const faqItems = [
  {
    question: 'Who can volunteer?',
    answer:
      'Anyone able to commit reliably to the time and role they sign up for. Some roles — particularly those involving direct contact with children or medical settings — require background checks and prior experience.',
  },
  {
    question: 'What is the time commitment?',
    answer:
      'It depends on the role. Field roles typically ask for a regular weekly or monthly commitment; skilled and administrative roles may be project-based. We are specific about this before you commit.',
  },
  {
    question: 'What does the application process look like?',
    answer:
      'You submit an application, our team reviews it against current needs, and if there is a fit, we schedule a conversation before any placement is confirmed.',
  },
  {
    question: 'Is there a code of conduct?',
    answer:
      'Yes. All volunteers are expected to treat the people we serve with dignity and confidentiality at all times. This is a condition of volunteering, not a suggestion.',
  },
];

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        label="Get Involved"
        headline="Give your time. Create meaningful impact."
        description="Volunteers extend what Amrix Forde can responsibly do. We ask for a real commitment, and we take the roles we offer seriously."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Volunteer' }]}
      />

      <section className="py-9 md:py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-9">
            <div>
              <SectionIntro label="Current Opportunities" headline="Open roles" />
              <div className="mt-6">
                <EmptyState
                  align="left"
                  bordered={false}
                  title="No open roles listed at this time"
                  description="We publish specific volunteer roles here as programs require them. Submit a general application and we will reach out when a fitting role opens."
                />
              </div>

              <div className="mt-9">
                <SectionIntro label="Common Questions" headline="What to know before applying" />
                <div className="mt-6">
                  <Accordion items={faqItems} />
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-ink mb-6">Volunteer Application</h2>
              <VolunteerForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
