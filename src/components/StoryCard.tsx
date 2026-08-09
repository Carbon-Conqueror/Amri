import Link from 'next/link';
import { PhotoPlaceholder } from './PhotoPlaceholder';
import type { Story } from '@/lib/content';

export function StoryCard({ story, tone = 1 }: { story: Story; tone?: 1 | 2 | 3 | 4 | 5 | 6 }) {
  return (
    <Link href={`/stories/${story.slug}`} className="group block">
      <PhotoPlaceholder
        ratio="aspect-[4/3]"
        tone={tone}
        label={`Photograph accompanying the story: ${story.title}`}
        className="mb-4 transition-transform duration-300 group-hover:scale-[1.01]"
      />
      <p className="text-xs font-semibold tracking-[0.1em] uppercase text-accent mb-2">
        {story.category}
      </p>
      <h3 className="font-serif text-xl text-ink mb-2 leading-snug">{story.title}</h3>
      <p className="text-sm text-muted leading-relaxed mb-3">{story.summary}</p>
      <span className="text-sm font-semibold text-ink link-underline">Read the Story</span>
    </Link>
  );
}
