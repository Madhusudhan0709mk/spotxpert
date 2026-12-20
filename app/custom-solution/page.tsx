import { Suspense } from 'react';
import type { Metadata } from 'next';
import CustomSolutionsListing from '@/components/CustomSolutionsListing';

export const metadata: Metadata = {
  title: 'Custom Solutions | SpotXpert AI - Enterprise Engineering Pods',
  description:
    'Explore production-grade custom software, high-concurrency architectures, and dedicated AI solutions delivered by SpotXpert engineering pods with verified ROI.',
};

export default function CustomSolutionSingularPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F8F6] flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-[#33A685] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-[#0E4032] font-semibold text-sm">Loading Solutions Catalog...</p>
          </div>
        </div>
      }
    >
      <CustomSolutionsListing initialCategory="Custom Solutions" />
    </Suspense>
  );
}
