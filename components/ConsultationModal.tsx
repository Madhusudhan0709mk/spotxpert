'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  X,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Send,
  ArrowRight,
} from 'lucide-react';
import {
  LEAD_INDUSTRIES,
  LEAD_SERVICES,
  LEAD_BUDGETS,
  type LeadSubmissionResponse,
} from '@/lib/lead-types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const formLoadedAtRef = useRef<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submissionResult, setSubmissionResult] = useState<LeadSubmissionResponse | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    businessEmail: '',
    company: '',
    website: '',
    industry: LEAD_INDUSTRIES[0] as string,
    serviceRequired: LEAD_SERVICES[0] as string,
    budget: LEAD_BUDGETS[2] as string,
    businessRequirements: '',
    needNda: true,
    honeypot: '',
  });

  useEffect(() => {
    if (isOpen) {
      formLoadedAtRef.current = Date.now();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    setFieldErrors({});

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: 'consultation-modal',
          formLoadedAt: formLoadedAtRef.current,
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
          result.message || 'Unable to submit your enquiry. Please check your details and try again.'
        );
        return;
      }

      setSubmissionResult(result);
    } catch {
      setSubmitError('Network error while submitting your enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmissionResult(null);
    setSubmitError(null);
    setFieldErrors({});
    setFormData({
      name: '',
      businessEmail: '',
      company: '',
      website: '',
      industry: LEAD_INDUSTRIES[0],
      serviceRequired: LEAD_SERVICES[0],
      budget: LEAD_BUDGETS[2],
      businessRequirements: '',
      needNda: true,
      honeypot: '',
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={resetAndClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#0E4032] border border-[#33A685]/50 rounded-2xl shadow-2xl p-6 sm:p-8 text-white max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute top-5 right-5 text-[#B4D9C4] hover:text-white p-2 rounded-lg hover:bg-[#155442] transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {submissionResult ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 bg-[#33A685]/20 border border-[#33A685]/50 text-[#33A685] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0E4032] bg-[#F2E6A7] px-3 py-1 rounded-full inline-block">
              {submissionResult.duplicate
                ? `Existing Enquiry (${submissionResult.leadId || 'Logged'})`
                : `Enquiry Confirmed (${submissionResult.leadId})`}
            </span>

            <h3 className="card-heading text-white">
              {submissionResult.duplicate
                ? 'Your Enquiry Is Already With Our Team'
                : 'Enquiry Received — Book Your Discovery Call'}
            </h3>

            <p className="text-[#B4D9C4] text-sm max-w-md mx-auto leading-relaxed">
              {submissionResult.duplicate ? (
                submissionResult.message
              ) : (
                <>
                  Thank you, <span className="font-semibold text-white">{formData.name}</span>. Our solutions engineering team has received your brief for{' '}
                  <span className="font-semibold text-white">{formData.company}</span>.
                  {submissionResult.integrations?.resendEmail.status === 'success' && (
                    <>
                      {' '}We have sent an acknowledgement email with your discovery booking link to{' '}
                      <span className="font-semibold text-[#F2E6A7]">{formData.businessEmail}</span>.
                    </>
                  )}
                </>
              )}
            </p>

            <div className="bg-[#082920] border border-[#185c49] p-4 rounded-xl max-w-md mx-auto text-left text-xs space-y-1.5 text-[#B4D9C4]">
              <div>
                <strong className="text-white font-semibold">Reference ID:</strong>{' '}
                {submissionResult.leadId || 'Assigned'}
              </div>
              <div>
                <strong className="text-white font-semibold">Service Required:</strong>{' '}
                {formData.serviceRequired}
              </div>
              <div>
                <strong className="text-white font-semibold">Budget:</strong> {formData.budget}
              </div>
              <div>
                <strong className="text-white font-semibold">SLA:</strong> Direct architect response within 2 hours
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
              {submissionResult.bookingUrl ? (
                <a
                  href={submissionResult.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#33A685] hover:bg-[#288f72] text-white btn-text px-6 py-3 rounded-lg inline-flex items-center gap-2 transition-all shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Discovery Call (Google Meet)</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <Link
                  href="/contact?type=booking"
                  onClick={resetAndClose}
                  className="bg-[#33A685] hover:bg-[#288f72] text-white btn-text px-6 py-3 rounded-lg inline-flex items-center gap-2 transition-all shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Open Consultation Scheduler</span>
                </Link>
              )}

              <button
                type="button"
                onClick={resetAndClose}
                className="border border-[#1b6550] hover:border-[#33A685] text-[#B4D9C4] hover:text-white btn-text px-6 py-3 rounded-lg transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0E4032] bg-[#F2E6A7] px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 mb-2 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#0E4032]" />
                Direct Technical Strategy Session
              </span>
              <h2 className="card-heading text-white">
                Book A Consultation Call
              </h2>
              <p className="text-xs sm:text-sm text-[#B4D9C4] mt-1 leading-relaxed">
                Speak directly with an enterprise architect to discuss requirements, feasibility, and agile squad sizing.
              </p>
              <Link
                href="/contact"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-xs text-[#F2E6A7] hover:underline font-semibold mt-2"
              >
                <span>Or open full dedicated consultation booking page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {submitError && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-lg bg-red-950/70 border border-red-400/50 text-red-100 text-xs font-medium"
              >
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Hidden honeypot for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="modalHoneypot">Leave this field blank</label>
                <input
                  id="modalHoneypot"
                  name="honeypot"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                />
              </div>

              {/* 1. Name & 2. Business Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-bold text-[#B4D9C4] uppercase tracking-wider mb-1.5">
                    Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full bg-[#082920] border border-[#1b6550] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-[#B4D9C4]/45 focus:outline-none focus:border-[#33A685]"
                  />
                  {fieldErrors.name?.[0] && (
                    <p className="mt-1 text-[11px] text-red-300">{fieldErrors.name[0]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="modal-email" className="block text-xs font-bold text-[#B4D9C4] uppercase tracking-wider mb-1.5">
                    Business Email *
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    required
                    value={formData.businessEmail}
                    onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                    placeholder="sarah@company.com"
                    className="w-full bg-[#082920] border border-[#1b6550] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-[#B4D9C4]/45 focus:outline-none focus:border-[#33A685]"
                  />
                  {fieldErrors.businessEmail?.[0] && (
                    <p className="mt-1 text-[11px] text-red-300">{fieldErrors.businessEmail[0]}</p>
                  )}
                </div>
              </div>

              {/* 3. Company & 4. Website */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-company" className="block text-xs font-bold text-[#B4D9C4] uppercase tracking-wider mb-1.5">
                    Company *
                  </label>
                  <input
                    id="modal-company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Corp"
                    className="w-full bg-[#082920] border border-[#1b6550] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-[#B4D9C4]/45 focus:outline-none focus:border-[#33A685]"
                  />
                  {fieldErrors.company?.[0] && (
                    <p className="mt-1 text-[11px] text-red-300">{fieldErrors.company[0]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="modal-website" className="block text-xs font-bold text-[#B4D9C4] uppercase tracking-wider mb-1.5">
                    Website *
                  </label>
                  <input
                    id="modal-website"
                    type="url"
                    required
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="https://company.com"
                    className="w-full bg-[#082920] border border-[#1b6550] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-[#B4D9C4]/45 focus:outline-none focus:border-[#33A685]"
                  />
                  {fieldErrors.website?.[0] && (
                    <p className="mt-1 text-[11px] text-red-300">{fieldErrors.website[0]}</p>
                  )}
                </div>
              </div>

              {/* 5. Industry & 6. Service Required */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="modal-industry" className="block text-xs font-bold text-[#B4D9C4] uppercase tracking-wider mb-1.5">
                    Industry *
                  </label>
                  <select
                    id="modal-industry"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full bg-[#082920] border border-[#1b6550] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#33A685]"
                  >
                    {LEAD_INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.industry?.[0] && (
                    <p className="mt-1 text-[11px] text-red-300">{fieldErrors.industry[0]}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="modal-service" className="block text-xs font-bold text-[#B4D9C4] uppercase tracking-wider mb-1.5">
                    Service Required *
                  </label>
                  <select
                    id="modal-service"
                    value={formData.serviceRequired}
                    onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                    className="w-full bg-[#082920] border border-[#1b6550] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#33A685]"
                  >
                    {LEAD_SERVICES.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.serviceRequired?.[0] && (
                    <p className="mt-1 text-[11px] text-red-300">{fieldErrors.serviceRequired[0]}</p>
                  )}
                </div>
              </div>

              {/* 7. Budget */}
              <div>
                <label htmlFor="modal-budget" className="block text-xs font-bold text-[#B4D9C4] uppercase tracking-wider mb-1.5">
                  Budget *
                </label>
                <select
                  id="modal-budget"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full bg-[#082920] border border-[#1b6550] rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#33A685]"
                >
                  {LEAD_BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                {fieldErrors.budget?.[0] && (
                  <p className="mt-1 text-[11px] text-red-300">{fieldErrors.budget[0]}</p>
                )}
              </div>

              {/* 8. Business Requirements */}
              <div>
                <label htmlFor="modal-requirements" className="block text-xs font-bold text-[#B4D9C4] uppercase tracking-wider mb-1.5">
                  Business Requirements *
                </label>
                <textarea
                  id="modal-requirements"
                  rows={3}
                  required
                  value={formData.businessRequirements}
                  onChange={(e) =>
                    setFormData({ ...formData, businessRequirements: e.target.value })
                  }
                  placeholder="Share your goals, key workflows, target timeline, and technical challenges..."
                  className="w-full bg-[#082920] border border-[#1b6550] rounded-lg px-3.5 py-2 text-sm text-white placeholder-[#B4D9C4]/45 focus:outline-none focus:border-[#33A685]"
                />
                {fieldErrors.businessRequirements?.[0] && (
                  <p className="mt-1 text-[11px] text-red-300">{fieldErrors.businessRequirements[0]}</p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <label className="flex items-center gap-2 text-xs text-[#B4D9C4] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.needNda}
                    onChange={(e) => setFormData({ ...formData, needNda: e.target.checked })}
                    className="w-4 h-4 rounded border-[#1b6550] text-[#33A685] focus:ring-[#33A685]"
                  />
                  <ShieldCheck className="w-4 h-4 text-[#F2E6A7] shrink-0" />
                  <span>Mutual NDA upon request. 100% confidential.</span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#33A685] hover:bg-[#288f72] disabled:opacity-60 disabled:cursor-not-allowed text-white btn-text px-6 py-3 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-[#33A685]/30 transition-all cursor-pointer shrink-0"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit &amp; Get Booking Link</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
