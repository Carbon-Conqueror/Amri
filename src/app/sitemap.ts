import type { MetadataRoute } from 'next';
import { siteConfig, programs } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/our-work',
    '/impact',
    '/stories',
    '/gallery',
    '/volunteer',
    '/donate',
    '/contact',
    '/transparency',
  ];

  const programRoutes = programs.map((p) => `/our-work/${p.slug}`);

  return [...staticRoutes, ...programRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));
}
