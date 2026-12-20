'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  Clock,
  Sparkles,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  FileText,
  Lock,
  Award,
  Globe,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

const CALCOM_BOOKING_URL = 'https://cal.com/madhusudhan-discovery-call/45min';

const BUDGET_OPTIONS = [
  '$5,000–$10,000',
  '$10,000–$25,000',
  '$25,000–$50,000',
  '$50,000–$100,000',
  '$100,000+',
  'Custom budget',
  'Not decided yet',
] as const;

function buildCalcomEmbedUrl(params: { fullName: string; workEmail: string }): string {
  const url = new URL(CALCOM_BOOKING_URL);
  url.searchParams.set('embed', 'true');
  url.searchParams.set('layout', 'month_view');
  url.searchParams.set('theme', 'light');
  if (params.fullName.trim()) {
    url.searchParams.set('name', params.fullName.trim());
  }
  if (params.workEmail.trim()) {
    url.searchParams.set('email', params.workEmail.trim());
  }
  return url.toString();
}

function ContactContent() {
  const submittingRef = useRef(false);
  const successSectionRef = useRef<HTMLDivElement | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Contact Form State (exact 8 fields + conditional customBudget + honeypot)
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    companyName: '',
    companyWebsite: '',
    linkedinUrl: '',
    role: '',
    aiOpportunity: '',
    budgetRange: '',
    customBudget: '',
    website_confirm: '',
  });

  const isCustomBudget = formData.budgetRange === 'Custom budget';

  // Scroll the inline booking calendar into view after a confirmed submission
  useEffect(() => {
    if (isSubmitted && successSectionRef.current) {
      successSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isSubmitted]);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is the 30-minute architecture consultation really free?',
      a: 'Yes, completely free with zero sales pitch pressure. You will be speaking directly with a Principal Solutions Architect who will review your technical requirements, feasibility runway, and agile squad sizing.'
    },
    {
      q: 'Can we sign a Non-Disclosure Agreement (NDA) before the call?',
      a: 'Absolutely. We routinely sign bilateral mutual NDAs prior to strategy sessions. You can send us your standard enterprise NDA or request ours—our team executes them within 2 business hours.'
    },
    {
      q: 'Who will be attending the consultation call from SpotXpert?',
      a: 'You will meet with a practicing Senior or Principal Solutions Architect with deep domain expertise in your industry, accompanied by an Agile Delivery Lead. We do not field commissioned sales intermediaries.'
    },
    {
      q: 'How fast can a dedicated SpotXpert agile pod be spun up?',
      a: 'Following technical alignment and sprint zero onboarding, dedicated pods can kick off sprint delivery in as few as 5 to 10 business days, complete with lead architects, full-stack developers, and automated CI/CD.'
    },
    {
      q: 'Who owns the intellectual property (IP) and code created during engagements?',
      a: 'You do—100%. All architectural blueprints, repository commits, fine-tuned model checkpoints, and proprietary documentation belong exclusively to your organization with zero vendor lock-in.'
    }
  ];

  const handleBudgetChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      budgetRange: value,
      customBudget: value === 'Custom budget' ? prev.customBudget : '',
    }));
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (submittingRef.current || isSubmitted) {
      return;
    }

    // Rely on native browser constraint validation before sending the request
    if (!e.currentTarget.reportValidity()) {
      return;
    }

    setSubmitError(null);
    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          workEmail: formData.workEmail,
          companyName: formData.companyName,
          companyWebsite: formData.companyWebsite,
          linkedinUrl: formData.linkedinUrl,
          role: formData.role,
          aiOpportunity: formData.aiOpportunity,
          budgetRange: formData.budgetRange,
          customBudget: isCustomBudget ? formData.customBudget : '',
          website_confirm: formData.website_confirm,
        }),
      });

      let result: { success?: boolean; error?: string } | null = null;
      try {
        result = (await response.json()) as { success?: boolean; error?: string };
      } catch {
        result = null;
      }

      if (!response.ok || result?.success !== true) {
        setSubmitError(
          result?.error ||
            'We could not save your details right now. Please review your information and try again.'
        );
        return;
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError(
        'A network error occurred while submitting your details. Please check your connection and try again.'
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const calcomEmbedUrl = isSubmitted
    ? buildCalcomEmbedUrl({
        fullName: formData.fullName,
        workEmail: formData.workEmail,
      })
    : '';

  return (
    <main className="min-h-screen bg-[#F2F2F2] text-[#0E4032] selection:bg-[#33A685] selection:text-white">
      {/* 1. Global Navigation */}
      <Navbar />

      {/* 2. Breadcrumbs & Trust Badge */}
      <section className="pt-24 sm:pt-28 pb-4 bg-white border-b border-[#B4D9C4]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 text-xs text-[#0E4032]/70 font-medium">
            <Link href="/" className="hover:text-[#33A685]">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#33A685]" />
            <span className="text-[#0E4032] font-semibold">Contact &amp; Consultation</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#B4D9C4]/30 border border-[#B4D9C4] text-[11px] font-semibold text-[#0E4032]">
            <Clock className="w-3.5 h-3.5 text-[#33A685]" />
            <span>Guaranteed Architect Response Within 2 Hours</span>
          </div>
        </div>
      </section>

      {/* 3. Hero Header */}
      <section className="relative pt-12 sm:pt-16 pb-12 sm:pb-16 border-b border-[#B4D9C4]/60 bg-gradient-to-b from-white via-[#F2F2F2] to-[#F2F2F2]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#33A685] bg-[#33A685]/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#33A685]" />
            Direct Technical Engagement
          </span>

          <h1 className="hero-heading text-3xl sm:text-5xl font-bold text-[#0E4032] tracking-tight leading-[1.14] mt-4 mb-4">
            Speak Directly With a Principal Solutions Architect
          </h1>

          <p className="body-text text-[#0E4032]/80 max-w-3xl mx-auto text-base sm:text-lg leading-relaxed font-normal">
            Share a few details about your business and AI priorities below to continue directly to your discovery call booking.
          </p>
        </div>
      </section>

      {/* 4. Main Form & Sidebar Section */}
      <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Contact Form or Inline Cal.com Booking Calendar */}
          <div className={isSubmitted ? 'lg:col-span-12' : 'lg:col-span-7'}>
            <div
              ref={successSectionRef}
              className="bg-white border border-[#B4D9C4] rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden scroll-mt-28"
            >
              {/* Decorative Brand Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#0E4032] via-[#33A685] to-[#42CF9F]" />

              {isSubmitted ? (
                <div>
                  <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-[#33A685]/15 border border-[#33A685]/30 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-6 h-6 text-[#33A685]" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0E4032] mb-2">
                      Thank you! Your details have been received.
                    </h2>
                    <p className="text-sm sm:text-base text-[#0E4032]/75 leading-relaxed font-normal">
                      Now choose a convenient time for your discovery call.
                    </p>
                  </div>

                  <div className="w-full rounded-2xl border border-[#B4D9C4] bg-white overflow-hidden">
                    <iframe
                      src={calcomEmbedUrl}
                      title="Schedule a Discovery Call with SpotXpert AI"
                      className="w-full min-h-[920px] sm:min-h-[820px] lg:min-h-[720px] border-0 block bg-white"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-7">
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#0E4032] mb-2">
                      Let&apos;s explore what&apos;s possible with AI.
                    </h2>
                    <p className="text-xs sm:text-sm text-[#0E4032]/75 leading-relaxed font-normal">
                      Tell us a little about your business and what you&apos;d like to improve. Submit the form to schedule a discovery call.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm font-medium flex items-start gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <form
                    method="POST"
                    action="/api/contact"
                    onSubmit={handleFormSubmit}
                    className="space-y-5"
                  >
                {/* Hidden honeypot field for basic spam detection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website_confirm">Leave this field blank</label>
                  <input
                    id="website_confirm"
                    name="website_confirm"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website_confirm}
                    onChange={(e) =>
                      setFormData({ ...formData, website_confirm: e.target.value })
                    }
                  />
                </div>

                {/* 1. Full name & 2. Work email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-1.5"
                    >
                      Full name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full bg-[#F2F2F2] border border-[#B4D9C4] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0E4032] placeholder-[#0E4032]/40 focus:outline-none focus:ring-2 focus:ring-[#33A685]/30 focus:border-[#33A685] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="workEmail"
                      className="block text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-1.5"
                    >
                      Work email *
                    </label>
                    <input
                      id="workEmail"
                      name="workEmail"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.workEmail}
                      onChange={(e) =>
                        setFormData({ ...formData, workEmail: e.target.value })
                      }
                      placeholder="sarah@company.com"
                      className="w-full bg-[#F2F2F2] border border-[#B4D9C4] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0E4032] placeholder-[#0E4032]/40 focus:outline-none focus:ring-2 focus:ring-[#33A685]/30 focus:border-[#33A685] transition-colors"
                    />
                  </div>
                </div>

                {/* 3. Company name & 4. Company website */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-1.5"
                    >
                      Company name *
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      required
                      autoComplete="organization"
                      value={formData.companyName}
                      onChange={(e) =>
                        setFormData({ ...formData, companyName: e.target.value })
                      }
                      placeholder="e.g. Enterprise Logistics Corp"
                      className="w-full bg-[#F2F2F2] border border-[#B4D9C4] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0E4032] placeholder-[#0E4032]/40 focus:outline-none focus:ring-2 focus:ring-[#33A685]/30 focus:border-[#33A685] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="companyWebsite"
                      className="block text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-1.5"
                    >
                      Company website *
                    </label>
                    <input
                      id="companyWebsite"
                      name="companyWebsite"
                      type="url"
                      required
                      autoComplete="url"
                      value={formData.companyWebsite}
                      onChange={(e) =>
                        setFormData({ ...formData, companyWebsite: e.target.value })
                      }
                      placeholder="https://company.com"
                      className="w-full bg-[#F2F2F2] border border-[#B4D9C4] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0E4032] placeholder-[#0E4032]/40 focus:outline-none focus:ring-2 focus:ring-[#33A685]/30 focus:border-[#33A685] transition-colors"
                    />
                  </div>
                </div>

                {/* 5. LinkedIn profile URL & 6. Your role at the company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="linkedinUrl"
                      className="block text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-1.5"
                    >
                      LinkedIn profile URL{' '}
                      <span className="font-normal normal-case tracking-normal text-[#0E4032]/55">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="linkedinUrl"
                      name="linkedinUrl"
                      type="url"
                      value={formData.linkedinUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, linkedinUrl: e.target.value })
                      }
                      placeholder="https://linkedin.com/in/your-profile"
                      className="w-full bg-[#F2F2F2] border border-[#B4D9C4] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0E4032] placeholder-[#0E4032]/40 focus:outline-none focus:ring-2 focus:ring-[#33A685]/30 focus:border-[#33A685] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="role"
                      className="block text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-1.5"
                    >
                      Your role at the company *
                    </label>
                    <input
                      id="role"
                      name="role"
                      type="text"
                      required
                      autoComplete="organization-title"
                      value={formData.role}
                      onChange={(e) =>
                        setFormData({ ...formData, role: e.target.value })
                      }
                      placeholder="e.g. Head of Operations"
                      className="w-full bg-[#F2F2F2] border border-[#B4D9C4] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#0E4032] placeholder-[#0E4032]/40 focus:outline-none focus:ring-2 focus:ring-[#33A685]/30 focus:border-[#33A685] transition-colors"
                    />
                  </div>
                </div>

                {/* 7. What would you like to improve or transform using AI? */}
                <div>
                  <label
                    htmlFor="aiOpportunity"
                    className="block text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-1.5"
                  >
                    What would you like to improve or transform using AI? *
                  </label>
                  <textarea
                    id="aiOpportunity"
                    name="aiOpportunity"
                    rows={4}
                    required
                    value={formData.aiOpportunity}
                    onChange={(e) =>
                      setFormData({ ...formData, aiOpportunity: e.target.value })
                    }
                    placeholder="Briefly describe the workflows, customer experiences, or business processes you want to improve..."
                    className="w-full bg-[#F2F2F2] border border-[#B4D9C4] rounded-xl p-3.5 text-xs sm:text-sm text-[#0E4032] placeholder-[#0E4032]/40 focus:outline-none focus:ring-2 focus:ring-[#33A685]/30 focus:border-[#33A685] transition-colors"
                  />
                </div>

                {/* 8. Investment range dropdown */}
                <div>
                  <label
                    htmlFor="budgetRange"
                    className="block text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-1.5"
                  >
                    What investment range have you allocated for this initiative? *
                  </label>
                  <select
                    id="budgetRange"
                    name="budgetRange"
                    required
                    value={formData.budgetRange}
                    onChange={(e) => handleBudgetChange(e.target.value)}
                    className="w-full bg-[#F2F2F2] border border-[#B4D9C4] rounded-xl px-3.5 py-3 text-xs sm:text-sm text-[#0E4032] font-medium focus:outline-none focus:ring-2 focus:ring-[#33A685]/30 focus:border-[#33A685] transition-colors"
                  >
                    <option value="" disabled>
                      Select an investment range
                    </option>
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Conditional Custom Budget (USD) input */}
                {isCustomBudget && (
                  <div>
                    <label
                      htmlFor="customBudget"
                      className="block text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-1.5"
                    >
                      Custom budget amount (USD) *
                    </label>
                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-xs sm:text-sm font-semibold text-[#0E4032]/60"
                      >
                        $
                      </span>
                      <input
                        id="customBudget"
                        name="customBudget"
                        type="number"
                        min="1"
                        step="any"
                        inputMode="decimal"
                        required
                        value={formData.customBudget}
                        onChange={(e) =>
                          setFormData({ ...formData, customBudget: e.target.value })
                        }
                        placeholder="e.g. 35000"
                        className="w-full bg-[#F2F2F2] border border-[#B4D9C4] rounded-xl pl-8 pr-14 py-3 text-xs sm:text-sm text-[#0E4032] placeholder-[#0E4032]/40 focus:outline-none focus:ring-2 focus:ring-[#33A685]/30 focus:border-[#33A685] transition-colors"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#0E4032]/55"
                      >
                        USD
                      </span>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
                  aria-busy={isSubmitting}
                  className={`w-full bg-[#0E4032] hover:bg-[#155442] text-white font-bold py-4 px-6 rounded-2xl text-sm sm:text-base transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#33A685]/50 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:bg-[#0E4032] ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-[#33A685] border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Continue to Book a Call</span>
                      <ArrowRight className="w-4 h-4 text-[#33A685]" />
                    </>
                  )}
                </button>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Direct Channels & Enterprise Assurances (5 cols) */}
          <div className={isSubmitted ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-2 gap-6' : 'lg:col-span-5 space-y-6'}>
            
            {/* Direct Engineering Hotlines */}
            <div className="bg-[#0E4032] text-white border border-[#33A685]/40 rounded-3xl p-6 sm:p-8 shadow-md">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F2E6A7] bg-white/10 px-2.5 py-1 rounded-full inline-block mb-3">
                Direct Channels
              </span>

              <h3 className="text-xl font-bold mb-4">
                Enterprise Engineering Desks
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <a
                  href="mailto:architecture@spotxpert.ai"
                  className="flex items-start gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
                >
                  <Mail className="w-5 h-5 text-[#33A685] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Architecture Inquiries</div>
                    <div className="text-[#B4D9C4] text-xs">architecture@spotxpert.ai</div>
                    <div className="text-[10px] text-white/60 mt-0.5">SLA: &lt; 2 business hours</div>
                  </div>
                </a>

                <a
                  href="tel:+15128872910"
                  className="flex items-start gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
                >
                  <Phone className="w-5 h-5 text-[#33A685] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">United States Hotline</div>
                    <div className="text-[#B4D9C4] text-xs">+1 (512) 887-2910</div>
                    <div className="text-[10px] text-white/60 mt-0.5">Mon–Fri: 8:00 AM – 7:00 PM EST</div>
                  </div>
                </a>

                <a
                  href="mailto:partnerships@spotxpert.ai"
                  className="flex items-start gap-3 p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
                >
                  <Globe className="w-5 h-5 text-[#33A685] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-white">Alliances &amp; Cloud Partners</div>
                    <div className="text-[#B4D9C4] text-xs">partnerships@spotxpert.ai</div>
                  </div>
                </a>
              </div>

              {/* Global Engineering Hubs */}
              <div className="mt-8 pt-6 border-t border-white/15">
                <h4 className="text-xs font-semibold text-[#B4D9C4] uppercase tracking-wider mb-3">
                  Global Engineering Locations
                </h4>
                <div className="space-y-3 text-xs text-[#B4D9C4]/90">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#33A685] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Bengaluru, India (Global HQ &amp; Innovation Lab)</strong>
                      <p className="text-[11px] text-[#B4D9C4]/70">SpotXpert Tech Park, Outer Ring Road, Bengaluru 560103</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#33A685] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white">Austin, TX (US Regional Office)</strong>
                      <p className="text-[11px] text-[#B4D9C4]/70">111 Congress Ave, Suite 500, Austin, TX 78701</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 Trust & Compliance Guarantees */}
            <div className="bg-white border border-[#B4D9C4] rounded-3xl p-6 sm:p-7 shadow-xs">
              <h4 className="text-xs font-bold text-[#0E4032] uppercase tracking-wider mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#33A685]" />
                SpotXpert Enterprise Engagement Standard
              </h4>

              <div className="space-y-3.5 text-xs text-[#0E4032]/85">
                <div className="flex items-start gap-2.5">
                  <Lock className="w-4 h-4 text-[#33A685] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0E4032]">100% IP &amp; Code Ownership</strong>
                    <p className="text-[11px] text-[#0E4032]/70 leading-normal">You own every line of code, Docker file, and architectural diagram. Zero vendor retention.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-[#33A685] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0E4032]">Pre-Signed Mutual NDA</strong>
                    <p className="text-[11px] text-[#0E4032]/70 leading-normal">Your proprietary business logic and trade secrets are strictly protected before any technical disclosure.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-[#33A685] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#0E4032]">Clutch 4.9 Score &amp; Verified Delivery</strong>
                    <p className="text-[11px] text-[#0E4032]/70 leading-normal">Consistent 5-star ratings across Fortune 500 and high-growth venture-backed tech platforms.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. Client Logos Trust Bar */}
      <section className="py-12 bg-white border-y border-[#B4D9C4]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0E4032]/70 mb-6">
            Trusted by Engineering Leaders Across 17 Sectors
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 opacity-80">
            {['AppFolio', 'Clio', 'Procore', 'Bench', 'AvidXchange', 'Applied Systems', 'Flexport'].map((co) => (
              <span key={co} className="text-lg sm:text-xl font-bold tracking-tight text-[#0E4032]">
                {co}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion */}
      <section className="py-16 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#33A685] bg-[#33A685]/10 px-3 py-1 rounded-full">
            Frequently Asked Questions
          </span>
          <h2 className="section-heading text-[#0E4032] text-2xl sm:text-3xl font-bold mt-3">
            Everything You Need to Know Before Calling
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-[#B4D9C4] rounded-2xl overflow-hidden transition-all shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-[#0E4032] text-sm sm:text-base cursor-pointer hover:bg-[#F2F2F2]/50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#33A685] transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#0E4032]/80 leading-relaxed border-t border-[#B4D9C4]/40 font-normal">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Footer */}
      <Footer />
    </main>
  );
}

export default function ContactPage() {
  return <ContactContent />;
}
