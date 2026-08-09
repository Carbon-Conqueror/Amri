import { cn } from '@/lib/cn';

export function Logo({ inverse, className }: { inverse?: boolean; className?: string }) {
  const stroke = inverse ? '#FAF9F6' : '#101820';
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <rect x="1" y="1" width="32" height="32" stroke={stroke} strokeWidth="1.2" />
        <path d="M17 8 L24 26 H20.5 L17 16.5 L13.5 26 H10 Z" fill={stroke} />
      </svg>
      <span
        className={cn(
          'font-serif text-lg leading-none tracking-tight',
          inverse ? 'text-surface' : 'text-ink'
        )}
      >
        Amrix Forde
      </span>
    </span>
  );
}
