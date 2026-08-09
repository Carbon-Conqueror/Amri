import { Button } from './Button';
import { PhotoPlaceholder } from './PhotoPlaceholder';
import type { Program } from '@/lib/content';
import { cn } from '@/lib/cn';

export function ProgramBlock({ program, reverse }: { program: Program; reverse?: boolean }) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-9 items-center',
        reverse && 'lg:[&>*:first-child]:order-2'
      )}
    >
      <PhotoPlaceholder
        ratio="aspect-[5/4]"
        tone={program.tone === 1 ? 3 : 5}
        label={`Documentary photograph representing the ${program.title} program`}
        caption={program.title}
      />
      <div>
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-accent mb-3">
          Where We Serve
        </p>
        <h3 className="font-serif text-3xl md:text-4xl text-ink mb-4">{program.title}</h3>
        <p className="text-lg text-muted leading-relaxed max-w-prose mb-5">{program.summary}</p>
        <ul className="flex flex-wrap gap-2 mb-7">
          {program.focusAreas.map((area) => (
            <li
              key={area}
              className="text-xs font-medium text-ink border border-border rounded-full px-3 py-1.5"
            >
              {area}
            </li>
          ))}
        </ul>
        <Button href={`/our-work/${program.slug}`} variant="secondary">
          Explore {program.shortTitle}
        </Button>
      </div>
    </div>
  );
}
