import { Suspense } from 'react';
import type { Metadata } from 'next';
import CustomSolutionsListing from '@/components/CustomSolutionsListing';

export const metadata: Metadata = {
  title: 'Web App Solutions | SpotXpert AI - High-Concurrency Web Platforms',
  description:
    'Explore production web applications, micro-frontends, real-time IoT dashboards, and offline-first PWAs engineered by SpotXpert for enterprise scale.',
};

export default function WebAppSolutionsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F8F6] flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-[#33A685] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[#0E4032] font-semibold text-sm">Loading Web App Solutions...</p>
          </div>
        </div>
      }
    >
      <CustomSolutionsListing initialCategory="Web App Solutions" />
    </Suspense>
  );
}
