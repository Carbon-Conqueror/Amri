'use client';

import { useMemo, useState } from 'react';
import { PhotoPlaceholder } from './PhotoPlaceholder';
import { EmptyState } from './EmptyState';
import { storyCategories, type GalleryItem } from '@/lib/content';

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState('All');

  const filtered = useMemo(
    () => (active === 'All' ? items : items.filter((i) => i.program === active)),
    [items, active]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter gallery by program">
        {storyCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            aria-pressed={active === cat}
            className={
              active === cat
                ? 'text-xs font-semibold uppercase tracking-[0.08em] px-4 py-2 rounded-full bg-ink text-surface'
                : 'text-xs font-semibold uppercase tracking-[0.08em] px-4 py-2 rounded-full border border-border text-muted hover:text-ink hover:border-ink'
            }
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No gallery content yet"
          description="Documented field photography will appear here as it is captured and cleared for publication."
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {filtered.map((item) => (
            <figure key={item.id} className="group">
              <PhotoPlaceholder
                ratio="aspect-square"
                tone={item.tone}
                label={item.caption}
                className="transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <figcaption className="mt-2 text-xs text-muted">
                {item.caption} &middot; {item.date}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
