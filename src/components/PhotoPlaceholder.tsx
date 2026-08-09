import { cn } from '@/lib/cn';

type Tone = 1 | 2 | 3 | 4 | 5 | 6;

const tones: Record<Tone, string> = {
  1: 'linear-gradient(135deg, #101820 0%, #1C4034 55%, #285746 100%)',
  2: 'linear-gradient(150deg, #1C4034 0%, #101820 60%, #0C1216 100%)',
  3: 'linear-gradient(120deg, #285746 0%, #16221F 65%, #101820 100%)',
  4: 'linear-gradient(160deg, #0C1216 0%, #223A33 50%, #101820 100%)',
  5: 'linear-gradient(140deg, #16221F 0%, #101820 45%, #1C4034 100%)',
  6: 'linear-gradient(130deg, #101820 0%, #223A33 55%, #16221F 100%)',
};

export function PhotoPlaceholder({
  ratio = 'aspect-[4/5]',
  tone = 1,
  className,
  caption,
  label,
}: {
  ratio?: string;
  tone?: Tone;
  className?: string;
  caption?: string;
  label: string;
}) {
  return (
    <figure
      className={cn('relative w-full overflow-hidden bg-ink photo-grain', ratio, className)}
      style={{ backgroundImage: tones[tone] }}
      role="img"
      aria-label={label}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 70% 20%, rgba(255,255,255,0.08), transparent 55%)',
        }}
      />
      <div className="pointer-events-none absolute inset-0 border border-white/10" />
      {caption && (
        <figcaption className="absolute bottom-0 left-0 right-0 px-4 py-3 text-xs text-white/70">
          <span className="border-t border-white/20 block pt-3">{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
