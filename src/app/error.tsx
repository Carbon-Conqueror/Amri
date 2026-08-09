'use client';

import { useEffect } from 'react';
import { Container } from '@/components/Section';
import { Button } from '@/components/Button';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Intentionally minimal: avoid leaking error internals to the UI.
    console.error(error);
  }, [error]);

  return (
    <section className="py-10 md:py-11">
      <Container>
        <div className="text-center max-w-md mx-auto py-10">
          <p className="font-serif text-3xl text-ink mb-3">Something went wrong.</p>
          <p className="text-muted leading-relaxed mb-7">
            We were unable to load this page. Please try again, or return to the homepage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => reset()}
              variant="primary"
            >
              Try Again
            </Button>
            <Button href="/" variant="secondary">
              Return Home
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
