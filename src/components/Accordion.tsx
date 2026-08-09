'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/cn';

export type AccordionItem = {
  question: string;
  answer: string;
};

export function Accordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="border-t border-border">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div key={item.question} className="border-b border-border">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between gap-6 py-5 text-left"
              >
                <span className="font-serif text-lg md:text-xl text-ink">{item.question}</span>
                <span
                  className={cn(
                    'shrink-0 w-6 h-6 flex items-center justify-center text-accent text-xl transition-transform duration-300',
                    isOpen && 'rotate-45'
                  )}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn('grid transition-all duration-300', isOpen ? 'grid-rows-[1fr] pb-5' : 'grid-rows-[0fr]')}
              style={{ overflow: 'hidden' }}
            >
              <div className="min-h-0">
                <p className="text-muted leading-relaxed max-w-prose">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
