'use client';

import { useMemo, useState } from 'react';
import { StoryCard } from './StoryCard';
import { EmptyState } from './EmptyState';
import { storyCategories, type Story } from '@/lib/content';

export function StoriesList({ stories }: { stories: Story[] }) {
  const [active, setActive] = useState('All');

  const filtered = useMemo(
    () => (active === 'All' ? stories : stories.filter((s) => s.category === active)),
    [stories, active]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-9" role="group" aria-label="Filter stories by program">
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
          title="Stories are being prepared for publication"
          description="Every story we publish is reviewed and consent-cleared to protect the people it describes. Verified accounts will appear here as they are ready."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((story, i) => (
            <StoryCard key={story.slug} story={story} tone={(((i % 6) + 1) as 1)} />
          ))}
        </div>
      )}
    </div>
  );
}
