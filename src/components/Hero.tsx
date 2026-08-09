import { Button } from './Button';
import { PhotoPlaceholder } from './PhotoPlaceholder';
import { Container } from './Section';

export function Hero() {
  return (
    <section className="pt-9 md:pt-10 pb-8 md:pb-9">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-9 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-accent mb-5">
              Humanity Through Action
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.08] max-w-[16ch]">
              Turning compassion into action that matters.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted max-w-[52ch] leading-relaxed">
              Amrix Forde works to provide responsible humanitarian support through practical
              action, dignity, transparency, and care.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="/our-work" size="lg">
                Explore Our Work
              </Button>
              <Button href="/donate" variant="secondary" size="lg">
                Support the Mission
              </Button>
            </div>
            <p className="mt-8 text-sm text-muted border-t border-border pt-5 max-w-[420px]">
              Built to serve. Guided by dignity. Driven by action.
            </p>
          </div>
          <PhotoPlaceholder
            ratio="aspect-[4/5] lg:aspect-[5/6]"
            tone={1}
            label="Documentary photograph of Amrix Forde volunteers engaged in community service"
            caption="Field work — Community service"
          />
        </div>
      </Container>
    </section>
  );
}
