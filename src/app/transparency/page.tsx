import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Container, SectionIntro } from '@/components/Section';
import { EmptyState } from '@/components/EmptyState';
import { ReportCard } from '@/components/ReportCard';
import { CTASection } from '@/components/CTASection';
import { reports } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Transparency',
  description:
    'How Amrix Forde makes decisions, uses support, and documents outcomes — published openly.',
};

const reportTypes: { type: (typeof reports)[number]['type']; description: string }[] = [
  { type: 'Annual Report', description: 'A yearly summary of activity, decisions, and outcomes.' },
  { type: 'Financial Report', description: 'How funds were received and spent, by category.' },
  { type: 'Project Report', description: 'Documentation of individual initiatives and their results.' },
  { type: 'Governance', description: 'Organizational structure, oversight, and decision-making process.' },
  { type: 'Policy', description: 'Formal policies governing our conduct and operations.' },
];

export default function TransparencyPage() {
  return (
    <>
      <PageHero
        label="Transparency"
        headline="Trust is built through transparency."
        description="We publish how decisions are made, how support is used, and how outcomes are documented — including reports, governance information, and policies, as they are finalized."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Transparency' }]}
      />

      {/* How decisions are made */}
      <section className="py-9 md:py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                How Decisions Are Made
              </p>
              <p className="text-base text-muted leading-relaxed">
                Every initiative follows the same process: understand the need, evaluate where
                support can create meaningful value, plan a responsible response, act, and
                review the outcome. No initiative is funded without going through this process.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                How Support Is Used
              </p>
              <p className="text-base text-muted leading-relaxed">
                Contributions are tracked against the program or initiative they were directed
                toward. Where a donor selects &ldquo;Where Needed Most,&rdquo; funds are
                allocated based on the most pressing verified need at the time.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
                How Outcomes Are Documented
              </p>
              <p className="text-base text-muted leading-relaxed">
                Initiatives are reviewed after completion against what they set out to do.
                Verified results are published on our Impact page — not projected or estimated
                figures.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Reports */}
      <section id="reports" className="py-9 md:py-10 bg-stone border-y border-border scroll-mt-24">
        <Container>
          <SectionIntro label="Documentation" headline="Reports & Governance" />
          {reports.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {reports.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {reportTypes.map((item) => (
                <div key={item.type} className="border border-border rounded-md p-5 bg-surface">
                  <p className="text-xs font-semibold tracking-[0.08em] uppercase text-accent mb-2">
                    {item.type}
                  </p>
                  <p className="text-sm text-muted leading-relaxed mb-3">{item.description}</p>
                  <span className="text-sm text-muted">Not yet published</span>
                </div>
              ))}
            </div>
          )}
          <div className="mt-6">
            <EmptyState
              bordered={false}
              align="left"
              title="No reports have been finalized yet"
              description="Amrix Forde is in an early operating stage. Formal reports will be published here as they are completed, reviewed, and verified — never before."
            />
          </div>
        </Container>
      </section>

      {/* Privacy */}
      <section id="privacy" className="py-9 md:py-10 scroll-mt-24">
        <Container>
          <SectionIntro label="Privacy Policy" headline="How we handle your information" />
          <div className="mt-6 space-y-4 text-base text-muted leading-relaxed max-w-prose">
            <p>
              Information submitted through our forms — including volunteer applications and
              contact messages — is used only to respond to your request and is not sold or
              shared with third parties for marketing purposes.
            </p>
            <p>
              Donation payment details are handled entirely by our licensed payment provider;
              Amrix Forde does not receive or store card or bank information.
            </p>
            <p>
              You may request that we delete information you have submitted by contacting us
              directly.
            </p>
          </div>
        </Container>
      </section>

      {/* Terms */}
      <section id="terms" className="py-9 md:py-10 bg-stone border-t border-border scroll-mt-24">
        <Container>
          <SectionIntro label="Terms of Use" headline="Using this website" />
          <div className="mt-6 space-y-4 text-base text-muted leading-relaxed max-w-prose">
            <p>
              Content on this website describes the work and status of Amrix Forde as
              accurately as possible at the time of publication. Statistics and reports are
              published only once verified.
            </p>
            <p>
              This website is not to be used to submit fraudulent information, attempt
              unauthorized access, or misrepresent your identity when applying to volunteer or
              contacting our team.
            </p>
          </div>
        </Container>
      </section>

      <CTASection
        headline="Questions about how we operate?"
        description="We would rather explain directly than leave it unclear."
        primary={{ label: 'Contact Us', href: '/contact' }}
        secondary={{ label: 'View Impact', href: '/impact' }}
      />
    </>
  );
}
