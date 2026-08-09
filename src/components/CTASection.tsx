import { Button } from './Button';
import { Container } from './Section';

export function CTASection({
  label,
  headline,
  description,
  primary,
  secondary,
}: {
  label?: string;
  headline: string;
  description?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-ink py-9 md:py-10">
      <Container className="text-center max-w-[820px]">
        {label && (
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent-light mb-4">
            {label}
          </p>
        )}
        <h2 className="font-serif text-3xl md:text-5xl text-surface leading-[1.15]">{headline}</h2>
        {description && (
          <p className="mt-5 text-lg text-white/70 max-w-[560px] mx-auto">{description}</p>
        )}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button href={primary.href} variant="primary" size="lg">
            {primary.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="inverse" size="lg">
              {secondary.label}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
