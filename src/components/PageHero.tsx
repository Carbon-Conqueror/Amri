import { Container } from './Section';
import { Breadcrumb } from './Breadcrumb';
import { siteConfig } from '@/lib/content';

export function PageHero({
  label,
  headline,
  description,
  crumbs,
}: {
  label?: string;
  headline: string;
  description?: string;
  crumbs?: { label: string; href?: string }[];
}) {
  const breadcrumbSchema = crumbs && {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.label,
      ...(crumb.href ? { item: `${siteConfig.url}${crumb.href}` } : {}),
    })),
  };

  return (
    <section className="pt-7 md:pt-8 pb-8 md:pb-9 border-b border-border">
      <Container>
        {breadcrumbSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
        )}
        {crumbs && (
          <div className="mb-6">
            <Breadcrumb items={crumbs} />
          </div>
        )}
        {label && (
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-accent mb-5">
            {label}
          </p>
        )}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.1] max-w-[20ch]">
          {headline}
        </h1>
        {description && (
          <p className="mt-6 text-lg md:text-xl text-muted max-w-[60ch] leading-relaxed">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
