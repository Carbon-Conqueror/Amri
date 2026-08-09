import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { Container } from '@/components/Section';
import { ContactForm } from '@/components/ContactForm';
import { siteConfig } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Amrix Forde.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        headline="Start a Conversation"
        description="Questions about our work, partnership inquiries, or media requests — reach out and our team will respond."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
      />

      <section className="py-9 md:py-10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-9">
            <div>
              <h2 className="font-serif text-2xl text-ink mb-6">Direct Contact</h2>
              <div className="flex flex-col gap-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] uppercase text-muted mb-1">
                    Email
                  </p>
                  <a href={`mailto:${siteConfig.email}`} className="text-lg text-ink link-underline">
                    {siteConfig.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] uppercase text-muted mb-1">
                    Social
                  </p>
                  <div className="flex flex-col gap-1">
                    <a
                      href={siteConfig.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg text-ink link-underline w-fit"
                    >
                      Instagram
                    </a>
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg text-ink link-underline w-fit"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.1em] uppercase text-muted mb-1">
                    Response Time
                  </p>
                  <p className="text-base text-muted leading-relaxed max-w-xs">
                    We aim to respond to every message within a few business days.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-ink mb-6">Send a Message</h2>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
