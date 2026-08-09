import { Button } from './Button';

export function ErrorState({
  title,
  description,
  actionLabel = 'Return Home',
  actionHref = '/',
}: {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="text-center max-w-md mx-auto py-10">
      <p className="font-serif text-3xl text-ink mb-3">{title}</p>
      <p className="text-muted leading-relaxed mb-7">{description}</p>
      <Button href={actionHref} variant="primary">
        {actionLabel}
      </Button>
    </div>
  );
}
