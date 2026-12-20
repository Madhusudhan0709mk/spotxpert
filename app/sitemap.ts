import type { MetadataRoute } from 'next';
import { ALL_32_SERVICES } from '@/src/data/services-categories';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.APP_URL || 'https://spotxpertai.com').replace(/\/$/, '');
  const now = new Date();

  const staticRoutes = [
    '',
    '/services',
    '/services/custom-learning-platform-development',
    '/services/video-services',
    '/custom-solutions',
    '/webapp-solutions',
    '/case-study',
    '/about-us',
    '/resources',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/security-compliance',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: (route === '' || route.includes('custom-learning-platform-development')
      ? 'weekly'
      : 'monthly') as 'weekly' | 'monthly',
    priority: route === '' ? 1.0 : route.includes('custom-learning-platform-development') ? 0.95 : 0.8,
  }));

  const serviceRoutes = ALL_32_SERVICES.filter(
    (s) =>
      s.slug !== 'custom-learning-platform-development' &&
      s.slug !== 'video-services'
  ).map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
