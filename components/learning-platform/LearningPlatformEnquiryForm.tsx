'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';
import type { LeadSubmissionResponse } from '@/lib/lead-types';

const COMPANY_TYPES = [
  'Education and training company',
  'Membership business',
  'Course creator / educator',
  'Corporate learning',
  'Professional association',
  'Other',
] as const;

const CURRENT_PLATFORMS = [
  'Skool',
  'Kajabi',
  'Teachable',
  'Thinkific',
  'LearnWorlds',
  'Custom-built',
  'Other / Not yet established',
] as const;

const PROJECT_BUDGETS = [
  '$5,000–$10,000',
  '$10,000–$25,000',
  '$25,000–$50,000',
  '$50,000–$100,000',
  '$100,000+',
  'Not yet determined',
] as const;

export default function LearningPlatformEnquiryForm() {
  const [formLoadedAt, setFormLoadedAt] = useState<number>(() => Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submissionResult, setSubmissionResult] = useState<LeadSubmissionResponse | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    businessEmail: '',
    companyName: '',
    websiteUrl: '',
    companyType: COMPANY_TYPES[0] as string,
    currentPlatform: CURRENT_PLATFORMS[0] as string,
    requirements: '',
    budget: PROJECT_BUDGETS[2] as string,
    honeypot: '',
  });

  const validateClientSide = (): Record<string, string[]> => {
    const errors: Record<string, string[]> = {};
    if (formData.fullName.trim().length < 2) {
      errors.name = ['Please enter your full name (at least 2 characters).'];
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail.trim())) {
      errors.businessEmail = ['Please provide a valid business email address.'];
    }
    if (formData.companyName.trim().length < 2) {
      errors.company = ['Please enter your company name.'];
    }
    if (formData.requirements.trim().length < 10) {
      errors.businessRequirements = [
        'Please share at least 10 characters describing what you want to build.',
      ];
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const clientErrors = validateClientSide();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitError('Please review the highlighted fields before submitting.');
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const formattedRequirements = [
        `Current Platform: ${formData.currentPlatform}`,
        `Organization Type: ${formData.companyType}`,
        '',
        formData.requirements.trim(),
      ].join('\n');

      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          businessEmail: formData.businessEmail.trim(),
          company: formData.companyName.trim(),
          website: formData.websiteUrl.trim(),
          industry: formData.companyType,
          serviceRequired: 'Custom Learning Platform Development',
          budget: formData.budget,
          businessRequirements: formattedRequirements,
          needNda: true,
          source: 'custom-learning-platform',
          honeypot: formData.honeypot,
          formLoadedAt,
        }),
      });

      const result = (await response.json()) as LeadSubmissionResponse;

      if (response.status === 409 && result.duplicate) {
        setSubmissionResult(result);
        return;
      }

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          setFieldErrors(result.fieldErrors);
        }
        setSubmitError(
          result.message || 'Unable to submit your enquiry. Please review your details and try again.'
        );
        return;
      }

      setSubmissionResult(result);
    } catch {
      setSubmitError('Network error while connecting to the enquiry endpoint. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmissionResult(null);
    setSubmitError(null);
    setFieldErrors({});
    setFormLoadedAt(Date.now());
    setFormData({
      fullName: '',
      businessEmail: '',
      companyName: '',
      websiteUrl: '',
      companyType: COMPANY_TYPES[0],
      currentPlatform: CURRENT_PLATFORMS[0],
      requirements: '',
      budget: PROJECT_BUDGETS[2],
      honeypot: '',
    });
  };

  const sheetsSent = submissionResult?.integrations?.googleSheets.status === 'success';
  const emailSent = submissionResult?.integrations?.resendEmail.status === 'success';
  const telegramSent = submissionResult?.integrations?.telegram.status === 'success';
  const anyExternalDelivered = Boolean(sheetsSent || emailSent || telegramSent);

  return (
    <section
      id="enquiry-form"
      className="py-20 sm:py-24 bg-[#080D11] border-b border-[#1E2A33]"
      aria-labelledby="enquiry-form-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#10181F] border border-[#24323B] rounded-xl p-6 sm:p-10">
          {submissionResult ? (
            <div className="py-4 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#0E4032] border border-[#33A685]/50 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-[#42CF9F]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#42CF9F] mb-1">
                    {submissionResult.duplicate
                      ? `Existing Enquiry · ${submissionResult.leadId || 'Logged'}`
                      : `Reference ID · ${submissionResult.leadId}`}
                  </div>
                  <h2 className="text-2xl font-bold text-[#F3F6F5]">
                    {submissionResult.duplicate
                      ? 'Your Enquiry Is Already Logged'
                      : 'Platform Enquiry Validated & Recorded'}
                  </h2>
                  <p className="text-sm text-[#B6C5C0] leading-relaxed mt-2">
                    {submissionResult.duplicate ? (
                      submissionResult.message
                    ) : anyExternalDelivered ? (
                      <>
                        Thank you, <strong className="text-[#F3F6F5]">{formData.fullName}</strong>. Your custom learning platform brief for{' '}
                        <strong className="text-[#F3F6F5]">{formData.companyName}</strong> has been processed.
                        {emailSent && (
                          <>
                            {' '}An acknowledgement email has been sent to{' '}
                            <strong className="text-[#42CF9F]">{formData.businessEmail}</strong>.
                          </>
                        )}
                      </>
                    ) : (
                      <>
                        Your enquiry for <strong className="text-[#F3F6F5]">{formData.companyName}</strong> passed server-side validation on <code className="font-mono text-xs text-[#42CF9F]">/api/leads</code>. External delivery channels (Google Sheets, Telegram, and Resend email) are currently unconfigured in environment settings, so email delivery has not yet been dispatched.
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#8CA19A] block mb-0.5">Organization Type</span>
                  <span className="font-semibold text-[#F3F6F5]">{formData.companyType}</span>
                </div>
                <div>
                  <span className="text-[#8CA19A] block mb-0.5">Current Platform</span>
                  <span className="font-semibold text-[#F3F6F5]">{formData.currentPlatform}</span>
                </div>
                <div>
                  <span className="text-[#8CA19A] block mb-0.5">Estimated Project Budget</span>
                  <span className="font-semibold text-[#42CF9F]">{formData.budget}</span>
                </div>
                <div>
                  <span className="text-[#8CA19A] block mb-0.5">Endpoint Integration</span>
                  <span className="font-semibold text-[#F3F6F5]">POST /api/leads</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {submissionResult.bookingUrl ? (
                  <a
                    href={submissionResult.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#33A685] hover:bg-[#298f72] text-white text-sm font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2 transition-colors"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Schedule Discovery Call</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="bg-[#33A685] hover:bg-[#298f72] text-white text-sm font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2 transition-colors"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Continue to Contact &amp; Booking Page</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={resetForm}
                  className="border border-[#263640] hover:border-[#33A685] text-[#C7D3CF] hover:text-white text-sm font-medium px-5 py-3 rounded-lg transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-8 pb-6 border-b border-[#1E2A33]">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-2">
                  Start Your Platform Discovery
                </p>
                <h2
                  id="enquiry-form-heading"
                  className="text-2xl sm:text-3xl font-bold text-[#F3F6F5] tracking-tight mb-2"
                >
                  Discuss Your Custom Learning Platform
                </h2>
                <p className="text-sm text-[#B6C5C0] leading-relaxed">
                  Share your current setup, business model, and platform objectives. Our solution architects will review your brief ahead of a discovery call.
                </p>
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="mb-6 p-4 rounded-lg bg-[#2A1418] border border-[#8E3A46] text-[#F6D5DA] text-sm flex items-start gap-3"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#F28B99]" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="lp-honeypot">Leave this field empty</label>
                  <input
                    id="lp-honeypot"
                    name="honeypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  />
                </div>

                {/* 1. Full name & 2. Business email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lp-full-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C7D3CF] mb-2"
                    >
                      Full name <span className="text-[#42CF9F]">*</span>
                    </label>
                    <input
                      id="lp-full-name"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Claire van der Berg"
                      className="w-full bg-[#0B1116] border border-[#263640] rounded-lg px-4 py-3 text-sm text-[#F3F6F5] placeholder-[#6F847D] focus:outline-none focus:border-[#33A685] transition-colors"
                    />
                    {fieldErrors.name?.[0] && (
                      <p className="mt-1.5 text-xs text-[#F28B99]">{fieldErrors.name[0]}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lp-business-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C7D3CF] mb-2"
                    >
                      Business email <span className="text-[#42CF9F]">*</span>
                    </label>
                    <input
                      id="lp-business-email"
                      type="email"
                      required
                      value={formData.businessEmail}
                      onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                      placeholder="claire@company.com"
                      className="w-full bg-[#0B1116] border border-[#263640] rounded-lg px-4 py-3 text-sm text-[#F3F6F5] placeholder-[#6F847D] focus:outline-none focus:border-[#33A685] transition-colors"
                    />
                    {fieldErrors.businessEmail?.[0] && (
                      <p className="mt-1.5 text-xs text-[#F28B99]">
                        {fieldErrors.businessEmail[0]}
                      </p>
                    )}
                  </div>
                </div>

                {/* 3. Company name & 4. Website URL (optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lp-company-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C7D3CF] mb-2"
                    >
                      Company name <span className="text-[#42CF9F]">*</span>
                    </label>
                    <input
                      id="lp-company-name"
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="e.g. Meridian Executive Academy"
                      className="w-full bg-[#0B1116] border border-[#263640] rounded-lg px-4 py-3 text-sm text-[#F3F6F5] placeholder-[#6F847D] focus:outline-none focus:border-[#33A685] transition-colors"
                    />
                    {fieldErrors.company?.[0] && (
                      <p className="mt-1.5 text-xs text-[#F28B99]">{fieldErrors.company[0]}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lp-website-url"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C7D3CF] mb-2"
                    >
                      Website URL <span className="text-[#7E948D] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="lp-website-url"
                      type="url"
                      value={formData.websiteUrl}
                      onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                      placeholder="https://company.com"
                      className="w-full bg-[#0B1116] border border-[#263640] rounded-lg px-4 py-3 text-sm text-[#F3F6F5] placeholder-[#6F847D] focus:outline-none focus:border-[#33A685] transition-colors"
                    />
                    {fieldErrors.website?.[0] && (
                      <p className="mt-1.5 text-xs text-[#F28B99]">{fieldErrors.website[0]}</p>
                    )}
                  </div>
                </div>

                {/* 5. Company type & 6. Current platform */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="lp-company-type"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C7D3CF] mb-2"
                    >
                      Company type
                    </label>
                    <select
                      id="lp-company-type"
                      value={formData.companyType}
                      onChange={(e) => setFormData({ ...formData, companyType: e.target.value })}
                      className="w-full bg-[#0B1116] border border-[#263640] rounded-lg px-4 py-3 text-sm text-[#F3F6F5] focus:outline-none focus:border-[#33A685] transition-colors"
                    >
                      {COMPANY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="lp-current-platform"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#C7D3CF] mb-2"
                    >
                      Current platform
                    </label>
                    <select
                      id="lp-current-platform"
                      value={formData.currentPlatform}
                      onChange={(e) =>
                        setFormData({ ...formData, currentPlatform: e.target.value })
                      }
                      className="w-full bg-[#0B1116] border border-[#263640] rounded-lg px-4 py-3 text-sm text-[#F3F6F5] focus:outline-none focus:border-[#33A685] transition-colors"
                    >
                      {CURRENT_PLATFORMS.map((platform) => (
                        <option key={platform} value={platform}>
                          {platform}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 7. What do you want to build? */}
                <div>
                  <label
                    htmlFor="lp-requirements"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C7D3CF] mb-2"
                  >
                    What do you want to build? <span className="text-[#42CF9F]">*</span>
                  </label>
                  <textarea
                    id="lp-requirements"
                    rows={4}
                    required
                    value={formData.requirements}
                    onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                    placeholder="Outline your courses, membership tiers, security controls, migration goals, or required system integrations..."
                    className="w-full bg-[#0B1116] border border-[#263640] rounded-lg p-4 text-sm text-[#F3F6F5] placeholder-[#6F847D] focus:outline-none focus:border-[#33A685] transition-colors"
                  />
                  {fieldErrors.businessRequirements?.[0] && (
                    <p className="mt-1.5 text-xs text-[#F28B99]">
                      {fieldErrors.businessRequirements[0]}
                    </p>
                  )}
                </div>

                {/* 8. Estimated project budget */}
                <div>
                  <label
                    htmlFor="lp-budget"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#C7D3CF] mb-2"
                  >
                    Estimated project budget
                  </label>
                  <select
                    id="lp-budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full bg-[#0B1116] border border-[#263640] rounded-lg px-4 py-3 text-sm text-[#F3F6F5] focus:outline-none focus:border-[#33A685] transition-colors"
                  >
                    {PROJECT_BUDGETS.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#8CA19A]">
                    Connected to <code className="font-mono text-[#B6C5C0]">POST /api/leads</code> · Mutual NDA available on request.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#33A685] hover:bg-[#298f72] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold px-8 py-3.5 rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Submitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Discuss My Platform</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
