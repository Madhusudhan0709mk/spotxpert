import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroDashboardMockup from '@/components/learning-platform/HeroDashboardMockup';
import CapabilitiesSection from '@/components/learning-platform/CapabilitiesSection';
import SecurityArchitectureSection from '@/components/learning-platform/SecurityArchitectureSection';
import PlatformExperienceShowcase from '@/components/learning-platform/PlatformExperienceShowcase';
import UseCasesAndComparisonSection from '@/components/learning-platform/UseCasesAndComparisonSection';
import MigrationAndProcessSection from '@/components/learning-platform/MigrationAndProcessSection';
import FaqAccordionSection from '@/components/learning-platform/FaqAccordionSection';
import { LEARNING_PLATFORM_FAQS } from '@/src/data/learning-platform-faqs';
import LearningPlatformEnquiryForm from '@/components/learning-platform/LearningPlatformEnquiryForm';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const CANONICAL_URL =
  'https://spotxpertai.com/services/custom-learning-platform-development';

export const metadata: Metadata = {
  title: 'Custom Learning Platform Development Company | SpotXpert AI',
  description:
    'Build a custom learning platform with secure course delivery, memberships, payments, student management and enterprise-ready integrations. Partner with SpotXpert AI.',
  keywords: [
    'Custom Learning Platform Development',
    'Custom LMS Development',
    'Enterprise LMS Development',
    'Learning Management System Development',
    'Online Learning Platform Development',
    'Membership Platform Development',
    'Custom Course Platform Development',
    'Community Platform Development',
    'Secure Online Course Platform',
    'Education Platform Development Company',
    'Custom Training Platform Development',
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Custom Learning Platform Development Company | SpotXpert AI',
    description:
      'Build a custom learning platform with secure course delivery, memberships, payments, student management and enterprise-ready integrations. Partner with SpotXpert AI.',
    url: CANONICAL_URL,
    siteName: 'SpotXpert AI',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Learning Platform Development Company | SpotXpert AI',
    description:
      'Build a custom learning platform with secure course delivery, memberships, payments, student management and enterprise-ready integrations.',
  },
};

const BUSINESS_PROBLEMS = [
  {
    number: '01',
    title: 'Platform limitations',
    description:
      'Your business model evolves, but your platform may not support the workflows, experiences, or functionality you need.',
  },
  {
    number: '02',
    title: 'Limited control over the experience',
    description:
      "Your student journey, course structure, and membership experience remain constrained by another platform's design.",
  },
  {
    number: '03',
    title: 'Content distribution risks',
    description:
      'Course materials can be exposed through account sharing, unauthorized downloads, and redistribution.',
  },
  {
    number: '04',
    title: 'Fragmented systems',
    description:
      'Payments, subscriptions, student information, communication, and learning analytics may operate across separate tools.',
  },
  {
    number: '05',
    title: 'Limited ownership and flexibility',
    description:
      'Your business becomes increasingly dependent on third-party infrastructure and platform policies.',
  },
  {
    number: '06',
    title: 'Scaling complexity',
    description:
      'Introducing new membership tiers, products, integrations, and business workflows becomes harder as your operation expands.',
  },
];

const SOLUTION_PILLARS = [
  {
    number: '01',
    title: 'Own the experience',
    description:
      'Custom interfaces, branded student portals, personalized dashboards, and tailored learning journeys.',
  },
  {
    number: '02',
    title: 'Control access',
    description:
      'Flexible membership permissions, subscription validation, protected video delivery, and user-level access management.',
  },
  {
    number: '03',
    title: 'Connect your systems',
    description:
      'Integrate payments, CRM, email, analytics, and internal business workflows into a unified operational backbone.',
  },
  {
    number: '04',
    title: 'Scale your operations',
    description:
      'Support additional courses, users, membership tiers, products, and evolving business requirements without replatforming.',
  },
];

export default function CustomLearningPlatformDevelopmentPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://spotxpertai.com/#organization',
        name: 'SpotXpert AI',
        url: 'https://spotxpertai.com',
        description:
          'AI-native transformation and custom software engineering company building digital platforms for established businesses.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://spotxpertai.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: 'https://spotxpertai.com/services',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Custom Learning Platform Development',
            item: CANONICAL_URL,
          },
        ],
      },
      {
        '@type': 'Service',
        name: 'Custom Learning Platform Development',
        serviceType: 'Custom Learning Platform Development',
        provider: {
          '@id': 'https://spotxpertai.com/#organization',
        },
        url: CANONICAL_URL,
        areaServed: ['United States', 'United Kingdom', 'Netherlands', 'Worldwide'],
        description:
          'Design and engineering of custom online learning platforms, enterprise LMS portals, protected video delivery, membership management, and business system integrations.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: LEARNING_PLATFORM_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div
      className={`${jakarta.variable} ${jetbrains.variable} min-h-screen bg-[#080D11] text-[#F3F6F5] selection:bg-[#33A685] selection:text-white`}
      style={{
        fontFamily:
          'var(--font-jakarta), system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* SECTION 1: EXISTING GLOBAL HEADER */}
      <Navbar />

      <main className="overflow-x-hidden">
        {/* SECTION 2: HERO */}
        <section
          className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-[#080D11] border-b border-[#1E2A33] relative"
          aria-labelledby="hero-heading"
        >
          {/* Subtle architectural grid backdrop */}
          <div
            className="absolute inset-0 opacity-[0.14] pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, #1D2C34 1px, transparent 1px), linear-gradient(to bottom, #1D2C34 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
            aria-hidden="true"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Clean Unboxed Breadcrumbs */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-[#94A7A1] mb-8"
            >
              <Link href="/" className="hover:text-[#F3F6F5] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#33A685]" aria-hidden="true" />
              <Link href="/services" className="hover:text-[#F3F6F5] transition-colors">
                Services
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#33A685]" aria-hidden="true" />
              <span className="text-[#F3F6F5] font-medium">
                Custom Learning Platform Development
              </span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Value Proposition & CTAs */}
              <div className="lg:col-span-5 pt-1">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-4">
                  Custom Learning Platform Development
                </p>

                <h1
                  id="hero-heading"
                  className="font-bold text-[#F3F6F5] tracking-tight leading-[1.1] text-balance mb-5"
                  style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.25rem)' }}
                >
                  Build Your Own Learning Platform. Own the Entire Experience.
                </h1>

                <p className="text-base sm:text-lg text-[#C7D3CF] leading-relaxed mb-4">
                  We design and develop secure, scalable learning platforms that bring courses, memberships, communities, payments and learner management into one unified digital experience.
                </p>

                <p className="text-sm sm:text-base text-[#9BB0AA] leading-relaxed mb-8">
                  Move beyond platform limitations. Build infrastructure designed around your business, your customers and your growth.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 mb-8">
                  <a
                    href="#enquiry-form"
                    className="bg-[#33A685] hover:bg-[#298f72] text-white text-sm font-semibold px-6 py-3.5 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>Discuss Your Platform</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#capabilities"
                    className="bg-[#111920] hover:bg-[#16212A] text-[#F3F6F5] border border-[#283842] text-sm font-semibold px-6 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Explore Our Capabilities
                  </a>
                </div>

                {/* Three Concise Value Statements */}
                <ul className="space-y-2.5 pt-6 border-t border-[#1E2A33] text-sm text-[#DCE6E3]">
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#42CF9F] shrink-0" aria-hidden="true" />
                    <span>Complete platform ownership</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#42CF9F] shrink-0" aria-hidden="true" />
                    <span>Secure content delivery</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-[#42CF9F] shrink-0" aria-hidden="true" />
                    <span>Built around your business model</span>
                  </li>
                </ul>
              </div>

              {/* Right Column: Enterprise Learning Platform Dashboard Mockup */}
              <div className="lg:col-span-7">
                <HeroDashboardMockup />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: THE BUSINESS PROBLEM */}
        <section
          id="business-problem"
          className="py-20 sm:py-24 bg-[#0B1116] border-b border-[#1E2A33]"
          aria-labelledby="problem-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
                The Business Problem
              </p>
              <h2
                id="problem-heading"
                className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
              >
                Your Learning Business Has Outgrown Generic Platforms.
              </h2>
              <p className="text-base text-[#B6C5C0] leading-relaxed">
                Off-the-shelf learning platforms are useful for getting started. But as your education business grows, your operational, technical and customer experience requirements become more specific.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {BUSINESS_PROBLEMS.map((item) => (
                <div
                  key={item.number}
                  className="bg-[#10181F] border border-[#223039] rounded-xl p-6 sm:p-7"
                >
                  <div className="text-xs font-mono text-[#42CF9F] tabular-nums mb-3">
                    {item.number}
                  </div>
                  <h3 className="text-lg font-semibold text-[#F3F6F5] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A5B8B2] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-base font-medium text-[#E4ECEA] border-t border-[#1E2A33] pt-6">
              Your technology infrastructure should evolve with your business, not restrict it.
            </p>
          </div>
        </section>

        {/* SECTION 4: OUR SOLUTION */}
        <section
          id="our-solution"
          className="py-20 sm:py-24 bg-[#080D11] border-b border-[#1E2A33]"
          aria-labelledby="solution-heading"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
                  Our Solution
                </p>
                <h2
                  id="solution-heading"
                  className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
                >
                  A Learning Platform Designed Around Your Business.
                </h2>
                <p className="text-base text-[#B6C5C0] leading-relaxed">
                  SpotXpert AI builds custom digital learning infrastructure that gives your organization greater control over the complete education experience.
                </p>
              </div>

              <a
                href="#enquiry-form"
                className="bg-[#135945] hover:bg-[#197259] text-[#F3F6F5] border border-[#33A685]/50 text-sm font-semibold px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <span>Explore a Custom Solution</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SOLUTION_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="bg-[#10181F] border border-[#223039] rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-mono text-[#42CF9F] tabular-nums mb-3">
                      {pillar.number}
                    </div>
                    <h3 className="text-lg font-semibold text-[#F3F6F5] mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#A5B8B2] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: PLATFORM CAPABILITIES */}
        <CapabilitiesSection />

        {/* SECTION 6: CONTENT SECURITY */}
        <SecurityArchitectureSection />

        {/* SECTION 7: PLATFORM EXPERIENCE */}
        <PlatformExperienceShowcase />

        {/* SECTION 8 & 9: WHO WE BUILD FOR & COMPARISON TABLE */}
        <UseCasesAndComparisonSection />

        {/* SECTION 10–13: TECHNOLOGY, MIGRATION, DEVELOPMENT APPROACH & ENGAGEMENT MODEL */}
        <MigrationAndProcessSection />

        {/* SECTION 14: FAQ */}
        <FaqAccordionSection />

        {/* SECTION 15: FINAL CTA */}
        <section
          className="py-20 sm:py-24 bg-[#0B1116] border-b border-[#1E2A33]"
          aria-labelledby="final-cta-heading"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
              Enterprise Infrastructure Partner
            </p>
            <h2
              id="final-cta-heading"
              className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance max-w-3xl mx-auto mb-5"
            >
              Your Learning Business Deserves Its Own Infrastructure.
            </h2>
            <p className="text-base sm:text-lg text-[#C7D3CF] max-w-2xl mx-auto leading-relaxed mb-8">
              Whether you&apos;re modernizing an existing learning platform or building a new education ecosystem, we help turn your business requirements into scalable digital infrastructure.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
              <a
                href="#enquiry-form"
                className="bg-[#33A685] hover:bg-[#298f72] text-white text-sm font-semibold px-7 py-3.5 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Discuss Your Platform</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#enquiry-form"
                className="bg-[#111920] hover:bg-[#16212A] text-[#F3F6F5] border border-[#283842] text-sm font-semibold px-7 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Request a Platform Assessment
              </a>
            </div>

            <p className="text-sm text-[#94A7A1] max-w-xl mx-auto">
              Tell us about your current platform, business model and what you want to build. Our team will help identify the right technical approach.
            </p>
          </div>
        </section>

        {/* SECTION 16: LEAD CAPTURE FORM */}
        <LearningPlatformEnquiryForm />
      </main>

      {/* EXISTING GLOBAL FOOTER */}
      <Footer />
    </div>
  );
}
