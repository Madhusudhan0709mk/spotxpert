import React from 'react';
import {
  ShieldCheck,
  KeyRound,
  Lock,
  MonitorSmartphone,
  FileLock2,
  Activity,
  DatabaseZap,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';

const SECURITY_LAYERS = [
  {
    number: '01',
    title: 'Protected video delivery',
    description:
      'Use secure video hosting, tokenized playback, and expiring playback URLs so raw media links cannot be shared permanently.',
    icon: Lock,
  },
  {
    number: '02',
    title: 'Dynamic video watermarking',
    description:
      'Display student-specific identifiers where supported to discourage unauthorized screen redistribution and assist internal investigation.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Access management',
    description:
      'Control course and module access strictly through user roles, active membership status, and verified subscription permissions.',
    icon: KeyRound,
  },
  {
    number: '04',
    title: 'Session and device controls',
    description:
      'Introduce configurable device limits, concurrent session management, and unusual-login detection to curb credential sharing.',
    icon: MonitorSmartphone,
  },
  {
    number: '05',
    title: 'Protected course resources',
    description:
      'Restrict access to downloadable workbooks, templates, and private learning files using short-lived authenticated requests.',
    icon: FileLock2,
  },
  {
    number: '06',
    title: 'Security monitoring',
    description:
      'Maintain activity logs, administrative audit trails, and suspicious access monitoring for rapid operational visibility.',
    icon: Activity,
  },
  {
    number: '07',
    title: 'Data protection',
    description:
      'Use encryption in transit and at rest, secure authentication workflows, and least-privilege access permissions across environments.',
    icon: DatabaseZap,
  },
];

const PIPELINE_STEPS = [
  {
    step: 'Step 01',
    label: 'Authenticated Session',
    detail: 'Role, membership & device count verified',
  },
  {
    step: 'Step 02',
    label: 'Entitlement Gate',
    detail: 'Subscription status & cohort permissions checked',
  },
  {
    step: 'Step 03',
    label: 'Tokenized Delivery',
    detail: 'Short-lived signed playback & file URLs issued',
  },
  {
    step: 'Step 04',
    label: 'Watermark & Audit',
    detail: 'Viewer identifier overlay & access log recorded',
  },
];

export default function SecurityArchitectureSection() {
  return (
    <section
      id="content-security"
      className="py-20 sm:py-24 bg-[#080D11] border-b border-[#1E2A33]"
      aria-labelledby="security-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
            Content Security &amp; Access Governance
          </p>
          <h2
            id="security-heading"
            className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
          >
            Protect Your Intellectual Property. Control Who Gets Access.
          </h2>
          <p className="text-base text-[#B6C5C0] leading-relaxed">
            Your educational content represents years of expertise, research, and commercial investment. We implement layered security controls to reduce unauthorized access, discourage redistribution, and improve visibility into how content is accessed.
          </p>
        </div>

        {/* Visual Security Architecture Diagram */}
        <div className="bg-[#0F171D] border border-[#24323B] rounded-xl p-6 sm:p-8 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-[#1E2A33]">
            <div>
              <h3 className="text-base font-semibold text-[#F3F6F5]">
                Layered Content Delivery &amp; Access Architecture
              </h3>
              <p className="text-xs text-[#94A7A1] mt-1">
                Every video stream and private resource passes through server-side entitlement validation before playback begins.
              </p>
            </div>
            <span className="text-xs font-mono text-[#42CF9F] shrink-0">
              Server-Side Enforcement
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch">
            {PIPELINE_STEPS.map((node, idx) => (
              <div key={node.step} className="relative flex items-stretch gap-3">
                <div className="w-full bg-[#131E26] border border-[#263640] rounded-lg p-4 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-mono text-[#42CF9F] mb-1.5">
                      {node.step}
                    </div>
                    <div className="text-sm font-semibold text-[#F3F6F5] mb-1">
                      {node.label}
                    </div>
                    <p className="text-xs text-[#9BB0AA] leading-relaxed">
                      {node.detail}
                    </p>
                  </div>
                </div>
                {idx < PIPELINE_STEPS.length - 1 && (
                  <div
                    className="hidden md:flex items-center justify-center shrink-0 text-[#33A685]"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 7 Security Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {SECURITY_LAYERS.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.number}
                className="bg-[#10181F] border border-[#223039] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#0E4032] border border-[#33A685]/40 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-[#42CF9F]" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-mono text-[#7C918A] tabular-nums">
                      {layer.number}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#F3F6F5] mb-2">
                    {layer.title}
                  </h3>
                  <p className="text-sm text-[#9FB2AC] leading-relaxed">
                    {layer.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Honest Security Disclosure + CTA */}
        <div className="bg-[#0F171D] border border-[#263640] rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start gap-3.5 max-w-3xl">
            <AlertCircle className="w-5 h-5 text-[#42CF9F] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-[#F3F6F5] mb-1">
                Realistic Security Boundaries
              </h3>
              <p className="text-sm text-[#A9BCB6] leading-relaxed">
                No online platform can guarantee that content will never be recorded or redistributed. Our approach uses multiple security layers to make unauthorized access and redistribution more difficult, while giving administrators better control and visibility.
              </p>
            </div>
          </div>

          <a
            href="#enquiry-form"
            className="bg-[#135945] hover:bg-[#197259] text-[#F3F6F5] border border-[#33A685]/50 text-sm font-semibold px-6 py-3 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            Discuss Your Content Security Requirements
          </a>
        </div>
      </div>
    </section>
  );
}
