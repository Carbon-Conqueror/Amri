import { howWeWork } from '@/lib/content';

export function Timeline() {
  return (
    <ol className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
      {howWeWork.map((stage, i) => (
        <li key={stage.number} className="relative pl-6 md:pl-0">
          <div className="md:border-t-2 md:border-accent md:pt-5">
            <span className="absolute left-0 top-0 md:static font-serif text-sm text-accent block mb-2">
              {stage.number}
            </span>
            <h3 className="font-serif text-xl text-ink mb-1.5">{stage.title}</h3>
            <p className="text-sm text-muted leading-relaxed">{stage.description}</p>
          </div>
          {i < howWeWork.length - 1 && (
            <div className="md:hidden absolute left-[7px] top-6 bottom-[-24px] w-px bg-border" aria-hidden="true" />
          )}
        </li>
      ))}
    </ol>
  );
}
