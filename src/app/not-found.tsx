import { Container } from '@/components/Section';
import { ErrorState } from '@/components/ErrorState';

export default function NotFound() {
  return (
    <section className="py-10 md:py-11">
      <Container>
        <ErrorState
          title="This page could not be found."
          description="The page you are looking for may have moved or no longer exists."
          actionLabel="Return Home"
          actionHref="/"
        />
      </Container>
    </section>
  );
}
