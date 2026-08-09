import { cn } from '@/lib/cn';

export function ProjectCard({
  title,
  status,
  description,
  className,
}: {
  title: string;
  status: 'In Progress' | 'Planned' | 'Completed';
  description: string;
  className?: string;
}) {
  const statusStyles: Record<typeof status, string> = {
    'In Progress': 'bg-accent-tint text-accent-dark',
    Planned: 'bg-stone text-muted',
    Completed: 'bg-ink text-surface',
  };

  return (
    <div className={cn('border border-border rounded-md p-6 bg-surface', className)}>
      <span className={cn('inline-block text-xs font-semibold uppercase tracking-[0.08em] px-3 py-1 rounded-full mb-4', statusStyles[status])}>
        {status}
      </span>
      <h3 className="font-serif text-xl text-ink mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{description}</p>
    </div>
  );
}
