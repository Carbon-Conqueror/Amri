import { cn } from '@/lib/cn';

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('container-xl', className)}>{children}</div>;
}

export function SectionLabel({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <p
      className={cn(
        'text-xs font-semibold tracking-[0.14em] uppercase mb-3',
        dark ? 'text-white/60' : 'text-accent'
      )}
    >
      {children}
    </p>
  );
}

export function SectionIntro({
  label,
  headline,
  children,
  dark,
}: {
  label?: string;
  headline: string;
  children?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="max-w-[760px]">
      {label && <SectionLabel dark={dark}>{label}</SectionLabel>}
      <h2
        className={cn(
          'font-serif text-3xl md:text-4xl leading-[1.15]',
          dark ? 'text-surface' : 'text-ink'
        )}
      >
        {headline}
      </h2>
      {children && (
        <div className={cn('mt-4 text-lg max-w-prose', dark ? 'text-white/70' : 'text-muted')}>
          {children}
        </div>
      )}
    </div>
  );
}
