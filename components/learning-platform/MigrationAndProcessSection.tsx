import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

const TECH_STACK = [
  {
    category: 'Frontend',
    tools: 'Next.js, React',
    detail: 'Server-rendered portals with responsive layouts, accessible controls, and fast navigation.',
  },
  {
    category: 'Backend',
    tools: 'Node.js, Python',
    detail: 'Modular APIs, subscription webhook handlers, entitlement enforcement, and background jobs.',
  },
  {
    category: 'Database',
    tools: 'PostgreSQL, Supabase',
    detail: 'Structured relational data modeling for courses, cohorts, enrollments, and audit trails.',
  },
  {
    category: 'Infrastructure',
    tools: 'AWS, Vercel and suitable cloud infrastructure',
    detail: 'Scalable deployment environments configured around data residency and availability targets.',
  },
  {
    category: 'Video delivery',
    tools: 'Mux, Bunny Stream and compatible secure video delivery providers',
    detail: 'Adaptive bitrate HLS playback paired with signed expiring URLs and access controls.',
  },
  {
    category: 'Authentication',
    tools: 'Secure authentication, role-based permissions and session management',
    detail: 'Multi-role access boundaries, SSO readiness, and configurable active device limits.',
  },
  {
    category: 'Integrations',
    tools: 'Stripe, supported payment providers, CRM systems, email platforms, analytics and external APIs',
    detail: 'Reliable synchronization across billing, lifecycle messaging, and executive reporting.',
  },
];

const MIGRATION_STEPS = [
  {
    step: '01',
    title: 'Platform assessment',
    description:
      'Review existing courses, membership models, integrations, and technical limitations across your current stack.',
  },
  {
    step: '02',
    title: 'Architecture planning',
    description:
      'Design the new platform data model, access rules, and billing workflows around current operations and future requirements.',
  },
  {
    step: '03',
    title: 'Controlled migration',
    description:
      'Migrate agreed course materials, user accounts, and supported historical data while validating permissions and functionality.',
  },
  {
    step: '04',
    title: 'Parallel launch',
    description:
      'Test with selected users, validate day-to-day operations, and gradually expand adoption without disrupting live revenue.',
  },
];

const DEVELOPMENT_STAGES = [
  {
    stage: '01',
    title: 'Discovery and assessment',
    timeline: 'Illustrative: Weeks 1–2 (subject to scope)',
    description:
      'Understand your business model, user roles, workflows, commercial requirements, and current technology constraints.',
  },
  {
    stage: '02',
    title: 'Solution architecture',
    timeline: 'Illustrative: Weeks 2–3 (subject to scope)',
    description:
      'Define the platform structure, relational data model, content security controls, and external system integrations.',
  },
  {
    stage: '03',
    title: 'Experience and interface design',
    timeline: 'Illustrative: Weeks 3–5 (subject to scope)',
    description:
      'Design intuitive learner journeys, student dashboards, community spaces, and streamlined administrator consoles.',
  },
  {
    stage: '04',
    title: 'Development and integration',
    timeline: 'Illustrative: Weeks 5–11 (subject to scope)',
    description:
      'Build the custom frontend and backend, implement video protection, and connect payment, CRM, and email systems.',
  },
  {
    stage: '05',
    title: 'Testing and security validation',
    timeline: 'Illustrative: Weeks 11–13 (subject to scope)',
    description:
      'Verify functionality, role-based access permissions, playback tokenization, load behavior, and security controls.',
  },
  {
    stage: '06',
    title: 'Deployment and ongoing optimization',
    timeline: 'Illustrative: Week 14+ (subject to scope)',
    description:
      'Launch to production, monitor real-world system performance, and iterate as your education products evolve.',
  },
];

const ENGAGEMENT_STAGES = [
  {
    label: 'STAGE 1',
    title: 'PLATFORM DISCOVERY',
    summary:
      'Understand your current business, identify technical limitations, and define the right platform architecture before full build investment.',
    deliverables: [
      'Requirements assessment',
      'Feature prioritization',
      'Architecture recommendations',
      'Implementation roadmap',
    ],
  },
  {
    label: 'STAGE 2',
    title: 'CUSTOM DEVELOPMENT',
    summary:
      'Design, build, integrate, and deploy your production learning platform with full documentation and operational readiness.',
    deliverables: [
      'Custom frontend and backend',
      'User and admin dashboards',
      'Course and membership management',
      'Security implementation',
      'Integrations',
      'Testing and deployment',
    ],
  },
  {
    label: 'STAGE 3',
    title: 'CONTINUOUS ENGINEERING',
    summary:
      'Maintain, secure, and evolve the platform alongside new courses, membership tiers, and enterprise customer demands.',
    deliverables: [
      'Platform monitoring',
      'Security updates',
      'Maintenance',
      'Performance optimization',
      'Feature enhancements',
      'Technical support',
    ],
  },
];

export default function MigrationAndProcessSection() {
  return (
    <>
      {/* SECTION 10: TECHNOLOGY AND INTEGRATIONS */}
      <section
        id="technology"
        className="py-20 sm:py-24 bg-[#080D11] border-b border-[#1E2A33]"
        aria-labelledby="technology-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
              Technology &amp; Integrations
            </p>
            <h2
              id="technology-heading"
              className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
            >
              Built on Modern, Maintainable Technology.
            </h2>
            <p className="text-base text-[#B6C5C0] leading-relaxed">
              We select the architecture based on your business requirements, security needs, expected usage, and long-term operating model—avoiding proprietary lock-in or brittle plugins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {TECH_STACK.map((item) => (
              <div
                key={item.category}
                className="bg-[#10181F] border border-[#223039] rounded-xl p-6"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-[#42CF9F] mb-2">
                  {item.category}
                </div>
                <div className="text-base font-semibold text-[#F3F6F5] mb-2">
                  {item.tools}
                </div>
                <p className="text-sm text-[#9FB2AC] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm font-medium text-[#C7D3CF] border-t border-[#1E2A33] pt-5">
            The final technology stack is selected during solution architecture and discovery.
          </p>
        </div>
      </section>

      {/* SECTION 11: PLATFORM MODERNIZATION AND MIGRATION */}
      <section
        id="migration"
        className="py-20 sm:py-24 bg-[#0B1116] border-b border-[#1E2A33]"
        aria-labelledby="migration-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
              Platform Modernization &amp; Migration
            </p>
            <h2
              id="migration-heading"
              className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
            >
              Move Beyond Your Existing Platform Without Disrupting Your Business.
            </h2>
            <p className="text-base text-[#B6C5C0] leading-relaxed mb-3">
              Already operating on Skool, Kajabi, Teachable, Thinkific, LearnWorlds, or another learning platform?
            </p>
            <p className="text-base text-[#9FB2AC] leading-relaxed">
              We help organizations assess their existing infrastructure and plan a controlled transition to a custom solution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {MIGRATION_STEPS.map((step) => (
              <div
                key={step.step}
                className="bg-[#10181F] border border-[#223039] rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-[#42CF9F] tabular-nums mb-3">
                    {step.step}
                  </div>
                  <h3 className="text-base font-semibold text-[#F3F6F5] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#9FB2AC] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#10181F] border border-[#24323B] rounded-xl p-5 text-sm text-[#B6C5C0] leading-relaxed max-w-4xl">
            Migration feasibility depends on source-platform export capabilities, contractual permissions, data availability, and integration requirements.
          </div>
        </div>
      </section>

      {/* SECTION 12: DEVELOPMENT APPROACH */}
      <section
        id="development-approach"
        className="py-20 sm:py-24 bg-[#080D11] border-b border-[#1E2A33]"
        aria-labelledby="approach-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
                Engineering Lifecycle
              </p>
              <h2
                id="approach-heading"
                className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
              >
                From Business Requirements to a Fully Operational Platform.
              </h2>
              <p className="text-base text-[#B6C5C0] leading-relaxed">
                A disciplined six-stage delivery cadence engineered for predictability, technical transparency, and long-term maintainability.
              </p>
            </div>
            <p className="text-xs font-mono text-[#8CA19A] shrink-0">
              All timelines are illustrative and subject to project scope.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {DEVELOPMENT_STAGES.map((item) => (
              <div
                key={item.stage}
                className="bg-[#10181F] border border-[#223039] rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-sm font-mono font-semibold text-[#42CF9F] tabular-nums">
                      {item.stage}
                    </span>
                    <span className="text-[11px] font-mono text-[#8CA19A]">
                      {item.timeline}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#F3F6F5] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9FB2AC] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13: ENGAGEMENT MODEL */}
      <section
        id="engagement-model"
        className="py-20 sm:py-24 bg-[#0B1116] border-b border-[#1E2A33]"
        aria-labelledby="engagement-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
              Engagement Model
            </p>
            <h2
              id="engagement-heading"
              className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
            >
              A Structured Engagement. From Strategy to Long-Term Platform Ownership.
            </h2>
            <p className="text-base text-[#B6C5C0] leading-relaxed">
              Every project starts by validating architectural scope and commercial priorities so your investment maps cleanly to business outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {ENGAGEMENT_STAGES.map((stage) => (
              <div
                key={stage.label}
                className="bg-[#10181F] border border-[#223039] rounded-xl p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono font-semibold text-[#42CF9F] tracking-wider mb-1.5">
                    {stage.label}
                  </div>
                  <h3 className="text-xl font-bold text-[#F3F6F5] mb-3">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#A5B8B2] leading-relaxed mb-6">
                    {stage.summary}
                  </p>

                  <div className="pt-5 border-t border-[#1E2A33]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#C7D3CF] mb-3">
                      Key Deliverables
                    </div>
                    <ul className="space-y-2.5">
                      {stage.deliverables.map((del) => (
                        <li
                          key={del}
                          className="flex items-start gap-2.5 text-sm text-[#DCE6E3]"
                        >
                          <Check
                            className="w-4 h-4 text-[#33A685] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#10181F] border border-[#24323B] rounded-xl p-6">
            <p className="text-sm text-[#B6C5C0] max-w-2xl">
              Scope, timeline, and engineering investment are tailored to your user volume, integrations, and security posture during discovery.
            </p>
            <a
              href="#enquiry-form"
              className="bg-[#33A685] hover:bg-[#298f72] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Plan Your Platform</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
