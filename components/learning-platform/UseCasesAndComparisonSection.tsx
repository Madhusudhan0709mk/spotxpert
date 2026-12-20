import React from 'react';
import {
  GraduationCap,
  Repeat,
  Award,
  Building2,
  ShieldCheck,
} from 'lucide-react';

const WHO_WE_BUILD_FOR = [
  {
    title: 'Education and Training Companies',
    description:
      'Custom digital academies, professional training portals, and structured learning systems designed to protect curriculum IP, automate cohort delivery, and grow B2B licensing revenue.',
    outcome: 'Commercial outcome: Higher enterprise training contract value and full curriculum governance.',
    icon: GraduationCap,
  },
  {
    title: 'Membership and Subscription Businesses',
    description:
      'Private member portals, paid communities, premium memberships, and recurring subscription infrastructure engineered to reduce churn and unify billing with content entitlements.',
    outcome: 'Commercial outcome: Stronger member retention and flexible multi-tier recurring monetization.',
    icon: Repeat,
  },
  {
    title: 'Established Course Creators',
    description:
      'Owned learning platforms for creators and educators with substantial audiences, paid courses, and growing student communities—eliminating dependence on third-party marketplace constraints.',
    outcome: 'Commercial outcome: Complete brand equity ownership and direct control over customer relationships.',
    icon: Award,
  },
  {
    title: 'Corporate Learning and Development',
    description:
      'Employee learning environments, internal training portals, and role-based learning systems integrated with corporate identity providers, HR records, and compliance reporting.',
    outcome: 'Commercial outcome: Faster workforce onboarding and auditable role-based training completion.',
    icon: Building2,
  },
  {
    title: 'Professional Associations and Certification Providers',
    description:
      'Structured learning programs, assessment platforms, member education, and certification workflows tailored around accredited renewal cycles and member directory systems.',
    outcome: 'Commercial outcome: Automated credential verification and scalable continuing-education revenue.',
    icon: ShieldCheck,
  },
];

const COMPARISON_ROWS = [
  {
    dimension: 'Branding and user experience',
    generic: 'Standardized templates with platform-specific navigation patterns and limited structural layout control.',
    custom: 'Fully custom frontend architecture, branded learner portal, and bespoke user journeys tailored to your product.',
  },
  {
    dimension: 'Custom business workflows',
    generic: 'Predefined enrollment, drip, and checkout workflows that work best when your model fits built-in assumptions.',
    custom: 'Workflows engineered specifically around cohort rules, corporate seat licensing, multi-step approvals, and assessments.',
  },
  {
    dimension: 'Membership flexibility',
    generic: 'Fixed tier structures and bundling rules governed by the SaaS vendor’s billing engine.',
    custom: 'Flexible subscriptions, enterprise multi-seat licensing, hybrid cohorts, and custom entitlement expiration rules.',
  },
  {
    dimension: 'Data ownership and portability',
    generic: 'Data resides within the provider’s environment with varying levels of CSV/API export capability.',
    custom: 'Direct ownership of your database schema, learner telemetry, billing history, and portable relational records.',
  },
  {
    dimension: 'API and system integrations',
    generic: 'Relies on native marketplace apps, Zapier bridges, or bounded webhook events exposed by the platform.',
    custom: 'Direct two-way integrations with Stripe, CRM, ERP, SSO, internal APIs, and executive analytics pipelines.',
  },
  {
    dimension: 'Content access controls',
    generic: 'Standard login gates and basic video protection; limited control over watermarking or concurrent device policies.',
    custom: 'Layered tokenized video URLs, dynamic viewer watermarking where supported, session/device caps, and audit logging.',
  },
  {
    dimension: 'Custom analytics',
    generic: 'Pre-built summary dashboards covering standard completions and top-line sales metrics.',
    custom: 'Role-specific intelligence tracking retention cohorts, lesson drop-offs, licensing utilization, and revenue metrics.',
  },
  {
    dimension: 'Feature extensibility',
    generic: 'New capabilities depend entirely on the third-party software vendor’s public product roadmap.',
    custom: 'Modular architecture allowing new products, interactive tools, AI assistants, and portals to be added over time.',
  },
];

export default function UseCasesAndComparisonSection() {
  return (
    <>
      {/* SECTION 8: WHO WE BUILD FOR */}
      <section
        id="who-we-build-for"
        className="py-20 sm:py-24 bg-[#080D11] border-b border-[#1E2A33]"
        aria-labelledby="who-we-build-for-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
              Target Organizations
            </p>
            <h2
              id="who-we-build-for-heading"
              className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
            >
              Built for Organizations Where Learning Is Part of the Business.
            </h2>
            <p className="text-base text-[#B6C5C0] leading-relaxed">
              We partner with established organizations across the US, UK, Netherlands, and global markets where digital education is a core revenue stream or strategic capability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {WHO_WE_BUILD_FOR.map((item, idx) => {
              const Icon = item.icon;
              const colSpan = idx < 3 ? 'md:col-span-2' : 'md:col-span-3';
              return (
                <div
                  key={item.title}
                  className={`${colSpan} bg-[#10181F] border border-[#223039] rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-5`}
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#0E4032] border border-[#33A685]/40 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#42CF9F]" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#F3F6F5] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#A5B8B2] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#1E2A33] text-xs font-medium text-[#42CF9F] leading-relaxed">
                    {item.outcome}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: CUSTOM PLATFORM VS OFF-THE-SHELF SOFTWARE */}
      <section
        id="comparison"
        className="py-20 sm:py-24 bg-[#0B1116] border-b border-[#1E2A33]"
        aria-labelledby="comparison-heading"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
              Build vs. Rent Decision Framework
            </p>
            <h2
              id="comparison-heading"
              className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
            >
              When Your Business Needs More Than an Off-the-Shelf Platform.
            </h2>
            <p className="text-base text-[#B6C5C0] leading-relaxed">
              Generic SaaS platforms serve early validation well. Custom infrastructure becomes strategic when operational complexity, brand control, security governance, or system integration demands outgrow predefined vendor rules.
            </p>
          </div>

          <div className="bg-[#10181F] border border-[#223039] rounded-xl overflow-x-auto mb-6">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#141E27] border-b border-[#223039] text-xs uppercase tracking-wider">
                  <th className="py-4 px-5 font-semibold text-[#94A7A1] w-1/4">
                    Evaluation Criteria
                  </th>
                  <th className="py-4 px-5 font-semibold text-[#B6C5C0] w-[37.5%]">
                    Generic Platforms
                  </th>
                  <th className="py-4 px-5 font-semibold text-[#42CF9F] w-[37.5%]">
                    Custom Learning Platform (SpotXpert AI)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E2A33] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="py-4 px-5 font-semibold text-[#F3F6F5]">
                      {row.dimension}
                    </td>
                    <td className="py-4 px-5 text-[#9DB0AA] leading-relaxed">
                      {row.generic}
                    </td>
                    <td className="py-4 px-5 text-[#DCE6E3] leading-relaxed bg-[#0E181C]">
                      {row.custom}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-sm text-[#9FB2AC] leading-relaxed max-w-4xl">
            The right architectural choice depends on your business model, current operating costs, technical complexity, and expected multi-year growth. During discovery, we help leadership teams evaluate whether custom development delivers measurable commercial return before committing engineering budget.
          </p>
        </div>
      </section>
    </>
  );
}
