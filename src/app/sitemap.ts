export const dynamic = 'force-static';
import type { MetadataRoute } from 'next';
import { attractions } from '@/lib/attractions';
import { SITE } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/attractions/`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE.url}/map/`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE.url}/saved/`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE.url}/about/`, lastModified: now, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${SITE.url}/photo-credits/`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];

  const attractionRoutes: MetadataRoute.Sitemap = attractions.map((a) => ({
    url: `${SITE.url}/attractions/${a.slug}/`,
    lastModified: new Date(a.lastVerified),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...attractionRoutes];
}
