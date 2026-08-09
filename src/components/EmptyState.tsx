import { cn } from '@/lib/cn';

export function EmptyState({
  title,
  description,
  dark,
  bordered = true,
  align = 'center',
  className,
}: {
  title: string;
  description: string;
  dark?: boolean;
  bordered?: boolean;
  align?: 'center' | 'left';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-md',
        bordered && 'border border-dashed px-6 py-9',
        bordered && (dark ? 'border-white/20' : 'border-border'),
        align === 'center' ? 'text-center max-w-xl mx-auto' : 'text-left',
        className
      )}
    >
      <p className={cn('font-serif text-xl mb-2', dark ? 'text-surface' : 'text-ink')}>{title}</p>
      <p className={cn('text-sm leading-relaxed', dark ? 'text-white/60' : 'text-muted')}>
        {description}
      </p>
    </div>
  );
}
