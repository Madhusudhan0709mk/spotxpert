'use client';

import React, { useState, useMemo, useRef } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  CUSTOM_PROJECTS_SERVED,
  CATEGORIES_LIST,
} from '@/src/data/custom-solutions-data';
import {
  FileText,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Layers,
  CheckCircle2,
  Cpu,
} from 'lucide-react';

const ITEMS_PER_PAGE = 5;

interface CustomSolutionsListingProps {
  initialCategory?: 'All Solutions' | 'Custom Solutions' | 'Web App Solutions';
}

export default function CustomSolutionsListing({
  initialCategory = 'All Solutions',
}: CustomSolutionsListingProps) {
  const searchParams = useSearchParams();
  const queryCat = searchParams.get('category');

  const defaultCategory = useMemo(() => {
    if (queryCat === 'webapp' || queryCat === 'web-app-solutions') return 'Web App Solutions';
    if (queryCat === 'custom' || queryCat === 'custom-solutions') return 'Custom Solutions';
    return initialCategory;
  }, [queryCat, initialCategory]);

  const [activeCategoryState, setActiveCategoryState] = useState<string | null>(null);
  const activeCategory = activeCategoryState ?? defaultCategory;

  const [currentPage, setCurrentPage] = useState<number>(1);

  // Set of opened dropdown IDs in cards
  const [expandedCardIds, setExpandedCardIds] = useState<Record<string, boolean>>({});

  // Active tab within the expanded card dropdown: 'overview' | 'architecture' | 'highlights' | 'roi'
  const [cardActiveTab, setCardActiveTab] = useState<Record<string, string>>({});

  const catalogTopRef = useRef<HTMLDivElement>(null);

  // Toggle card dropdown expansion
  const toggleCardDropdown = (id: string) => {
    setExpandedCardIds((prev) => {
      const nextState = !prev[id];
      if (nextState && !cardActiveTab[id]) {
        setCardActiveTab((tPrev) => ({ ...tPrev, [id]: 'overview' }));
      }
      return { ...prev, [id]: nextState };
    });
  };

  // Filter projects strictly by category
  const filteredProjects = useMemo(() => {
    return CUSTOM_PROJECTS_SERVED.filter((item) => {
      if (activeCategory === 'All Solutions') return true;
      return item.category === activeCategory;
    });
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));

  // Current page items (strictly 5 items per page)
  const paginatedProjects = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProjects, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      if (catalogTopRef.current) {
        catalogTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategoryState(cat);
    setCurrentPage(1);
  };

  return (
    <main className="min-h-screen bg-[#F5F8F6] text-[#0E4032] selection:bg-[#33A685] selection:text-white font-sans antialiased">
      {/* 1. Global Navigation Bar */}
      <Navbar />

      {/* 2. Hero Section - Streamlined Headline Only */}
      <section className="relative pt-32 sm:pt-40 pb-12 bg-gradient-to-b from-[#0E4032] via-[#104838] to-[#0E4032] text-white overflow-hidden border-b border-[#33A685]/30">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#33A685]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#F2E6A7]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.15] text-white">
              Custom Solutions &amp; <br />
              <span className="text-[#33A685]">Web App Solutions</span>
            </h1>
          </div>
        </div>
      </section>

      {/* 3. Catalog Controls: Category Tabs Only */}
      <section ref={catalogTopRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex items-center justify-between pb-4 border-b border-[#33A685]/20">
          {/* Main Category Tabs */}
          <div className="flex items-center gap-2 p-1.5 bg-[#E6EFEA] rounded-xl border border-[#33A685]/30 overflow-x-auto scrollbar-none">
            {CATEGORIES_LIST.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2.5 rounded-lg text-[13px] sm:text-[14px] font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#0E4032] text-[#F2E6A7] shadow-md'
                      : 'text-[#0E4032]/80 hover:text-[#0E4032] hover:bg-white/60'
                  }`}
                >
                  {cat}
                  <span
                    className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-[#33A685] text-white'
                        : 'bg-[#B4D9C4]/40 text-[#0E4032]'
                    }`}
                  >
                    {cat === 'All Solutions'
                      ? CUSTOM_PROJECTS_SERVED.length
                      : CUSTOM_PROJECTS_SERVED.filter((p) => p.category === cat).length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Projects Listing with In-line Dropdowns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {filteredProjects.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#33A685]/20 p-12 text-center shadow-sm">
            <Layers className="w-12 h-12 text-[#33A685] mx-auto mb-3 opacity-60" />
            <h3 className="text-lg font-bold text-[#0E4032]">No projects found</h3>
            <p className="text-sm text-[#0E4032]/70 mt-1 max-w-md mx-auto">
              We couldn&apos;t find any projects matching your current category selection.
            </p>
            <button
              onClick={() => {
                setActiveCategoryState('All Solutions');
              }}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#33A685] text-white text-xs font-semibold hover:bg-[#299576] transition-colors"
            >
              View All {CUSTOM_PROJECTS_SERVED.length} Projects
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {paginatedProjects.map((project) => {
              const isExpanded = !!expandedCardIds[project.id];
              const activeTab = cardActiveTab[project.id] || 'overview';

              return (
                <article
                  key={project.id}
                  className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden shadow-sm hover:shadow-md ${
                    isExpanded
                      ? 'border-[#33A685] ring-2 ring-[#33A685]/20'
                      : 'border-[#33A685]/25 hover:border-[#33A685]/50'
                  }`}
                >
                  {/* Card Main Header & Summary */}
                  <div className="p-6 sm:p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      
                      {/* Left: Thumbnail (Clean without overlays or tech tags) */}
                      <div className="lg:col-span-4 xl:col-span-4">
                        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#33A685]/20 bg-[#EAF6F0]">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 400px"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      </div>

                      {/* Right: Content & In-line Dropdown Toggle */}
                      <div className="lg:col-span-8 xl:col-span-8 flex flex-col justify-between h-full">
                        <div>
                          {/* Title */}
                          <h2 className="text-xl sm:text-2xl font-bold text-[#0E4032] tracking-tight leading-snug">
                            {project.title}
                          </h2>

                          {/* Subtitle / Punchline */}
                          <p className="text-xs sm:text-[13px] font-semibold text-[#33A685] mt-1">
                            {project.subtitle}
                          </p>

                          {/* Description */}
                          <p className="text-xs sm:text-sm text-[#0E4032]/80 mt-2.5 leading-relaxed font-normal">
                            {project.shortDescription}
                          </p>
                        </div>

                        {/* Bottom Actions Bar: In-line Dropdown Button Only */}
                        <div className="mt-6 pt-4 border-t border-[#33A685]/20 flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => toggleCardDropdown(project.id)}
                            aria-expanded={isExpanded}
                            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-bold transition-all cursor-pointer ${
                              isExpanded
                                ? 'bg-[#0E4032] text-white shadow-md'
                                : 'bg-[#EAF6F0] text-[#0E4032] hover:bg-[#33A685] hover:text-white border border-[#33A685]/40'
                            }`}
                          >
                            <span>{isExpanded ? 'Hide Details' : 'View Project Details'}</span>
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-[#F2E6A7]" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-[#33A685] group-hover:text-white" />
                            )}
                          </button>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* 5. In-Line Description Details Dropdown (Expanded within the tab itself) */}
                  {isExpanded && (
                    <div className="border-t border-[#33A685]/30 bg-[#F9FCFA] p-6 sm:p-8 animate-in fade-in slide-in-from-top-2 duration-200">
                      
                      {/* Dropdown Header & Inner Tabs */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#33A685]/20">
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#33A685]">
                            Interactive Project Blueprint
                          </div>
                          <h4 className="text-base sm:text-lg font-bold text-[#0E4032]">
                            Technical Deliverables &amp; System Architecture
                          </h4>
                        </div>

                        {/* Internal Tab Switcher */}
                        <div className="flex items-center gap-1.5 p-1 bg-white rounded-lg border border-[#33A685]/30 text-xs font-semibold overflow-x-auto">
                          <button
                            onClick={() =>
                              setCardActiveTab((prev) => ({ ...prev, [project.id]: 'overview' }))
                            }
                            className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                              activeTab === 'overview'
                                ? 'bg-[#0E4032] text-[#F2E6A7]'
                                : 'text-[#0E4032]/70 hover:text-[#0E4032]'
                            }`}
                          >
                            Overview &amp; Problem
                          </button>
                          <button
                            onClick={() =>
                              setCardActiveTab((prev) => ({ ...prev, [project.id]: 'architecture' }))
                            }
                            className={`px-3 py-1.5 rounded-md transition-all cursor-pointer ${
                              activeTab === 'architecture'
                                ? 'bg-[#0E4032] text-[#F2E6A7]'
                                : 'text-[#0E4032]/70 hover:text-[#0E4032]'
                            }`}
                          >
                            Architecture &amp; Features
                          </button>
                        </div>
                      </div>

                      {/* Dropdown Tab Content Panels */}
                      <div className="pt-6">
                        {/* Tab 1: Overview & Business Problem */}
                        {activeTab === 'overview' && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-150">
                            <div className="bg-white p-5 rounded-xl border border-[#33A685]/20 shadow-sm">
                              <div className="flex items-center gap-2 text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-2">
                                <FileText className="w-4 h-4 text-[#33A685]" />
                                Executive Summary
                              </div>
                              <p className="text-xs sm:text-sm text-[#0E4032]/85 leading-relaxed font-normal">
                                {project.details.executiveSummary}
                              </p>
                            </div>

                            <div className="bg-white p-5 rounded-xl border border-[#33A685]/20 shadow-sm">
                              <div className="flex items-center gap-2 text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-2">
                                <Cpu className="w-4 h-4 text-[#33A685]" />
                                Client Business Problem
                              </div>
                              <p className="text-xs sm:text-sm text-[#0E4032]/85 leading-relaxed font-normal">
                                {project.details.businessProblem}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Tab 2: Solution Architecture & Key Deliverables */}
                        {activeTab === 'architecture' && (
                          <div className="space-y-6 animate-in fade-in duration-150">
                            <div className="bg-white p-5 rounded-xl border border-[#33A685]/20 shadow-sm">
                              <div className="flex items-center gap-2 text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-2">
                                <Layers className="w-4 h-4 text-[#33A685]" />
                                Solution Architecture
                              </div>
                              <p className="text-xs sm:text-sm text-[#0E4032]/85 leading-relaxed font-normal">
                                {project.details.solutionArchitecture}
                              </p>
                            </div>

                            <div className="bg-white p-5 rounded-xl border border-[#33A685]/20 shadow-sm">
                              <div className="flex items-center gap-2 text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-3">
                                <CheckCircle2 className="w-4 h-4 text-[#33A685]" />
                                Core Deliverables Built &amp; Deployed
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {project.details.keyFeaturesDelivered.map((feat, fIdx) => (
                                  <div
                                    key={fIdx}
                                    className="flex items-start gap-2 text-xs text-[#0E4032]/85 bg-[#F5F9F7] p-2.5 rounded-lg border border-[#33A685]/20 font-medium"
                                  >
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#33A685] mt-1.5 flex-shrink-0" />
                                    <span>{feat}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                      </div>

                      {/* Dropdown Bottom Close Toggle */}
                      <div className="mt-6 pt-4 border-t border-[#33A685]/20 flex items-center justify-between text-xs">
                        <span className="text-[#0E4032]/60">
                          Looking for a similar custom system? Consult SpotXpert architects.
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleCardDropdown(project.id)}
                          className="font-semibold text-[#33A685] hover:text-[#0E4032] flex items-center gap-1 cursor-pointer"
                        >
                          Close Details <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  )}

                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. Pagination Controls (Strictly 5 items per page) */}
      {filteredProjects.length > 0 && totalPages > 1 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-2xl border border-[#33A685]/30 p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            
            <div className="text-xs font-medium text-[#0E4032]/80">
              Page <span className="font-bold text-[#0E4032]">{currentPage}</span> of{' '}
              <span className="font-bold text-[#0E4032]">{totalPages}</span> (5 items per page)
            </div>

            {/* Page Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-[#33A685]/30 text-[#0E4032] hover:bg-[#EAF6F0] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                const isSelected = currentPage === pageNum;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    className={`w-9 h-9 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0E4032] text-[#F2E6A7] shadow-sm'
                        : 'border border-[#33A685]/30 text-[#0E4032] hover:bg-[#EAF6F0]'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-[#33A685]/30 text-[#0E4032] hover:bg-[#EAF6F0] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                aria-label="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </section>
      )}

      {/* 6. Bottom Global Footer */}
      <Footer />
    </main>
  );
}
