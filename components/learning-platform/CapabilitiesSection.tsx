import React from 'react';
import {
  BookOpen,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  Settings2,
  Workflow,
  Check,
} from 'lucide-react';

interface CapabilityGroup {
  code: string;
  title: string;
  summary: string;
  icon: React.ComponentType<{ className?: string }>;
  items: { name: string; detail: string }[];
}

const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    code: 'A',
    title: 'Learning Management',
    summary: 'Structure multi-cohort curricula, evaluations, and credentials on your own rules.',
    icon: BookOpen,
    items: [
      { name: 'Course creation and organization', detail: 'Publish structured programs across cohorts, tracks, and tiers.' },
      { name: 'Modules and lessons', detail: 'Support video, written briefings, downloads, and mixed media.' },
      { name: 'Learning paths', detail: 'Guide learners through sequential prerequisites and milestones.' },
      { name: 'Student progress tracking', detail: 'Record lesson completion and engagement at individual and team levels.' },
      { name: 'Course completion tracking', detail: 'Verify mandatory requirements across compliance and training tracks.' },
      { name: 'Assessments and quizzes', detail: 'Validate comprehension with graded evaluations and passing thresholds.' },
      { name: 'Certificates where required', detail: 'Issue verifiable completion credentials aligned with your brand.' },
    ],
  },
  {
    code: 'B',
    title: 'Membership Management',
    summary: 'Operate recurring subscriptions and tiered commercial access without rigid billing constraints.',
    icon: CreditCard,
    items: [
      { name: 'Monthly and annual subscriptions', detail: 'Support recurring billing intervals, trials, and multi-seat plans.' },
      { name: 'Tier-based memberships', detail: 'Bundle courses, community spaces, and events by commercial tier.' },
      { name: 'Premium content access', detail: 'Enforce entitlement rules across courses, archives, and live sessions.' },
      { name: 'Subscription expiration', detail: 'Handle grace periods, failed renewals, and scheduled term endings.' },
      { name: 'Automated access revocation', detail: 'Remove protected access automatically when memberships lapse.' },
      { name: 'Member account management', detail: 'Let customers manage invoices, plan upgrades, and seat allocations.' },
    ],
  },
  {
    code: 'C',
    title: 'Student Experience',
    summary: 'Deliver a distraction-free, branded portal designed around how your learners work.',
    icon: LayoutDashboard,
    items: [
      { name: 'Personalized dashboards', detail: 'Surface active enrollments, next lessons, and membership status immediately.' },
      { name: 'Course discovery', detail: 'Help learners filter programs by topic, role, or entitlement tier.' },
      { name: 'Learning progress', detail: 'Clear visual progress tracking across modules and certifications.' },
      { name: 'Bookmarks and saved lessons', detail: 'Allow students to save key reference lessons for rapid recall.' },
      { name: 'Notifications', detail: 'Deliver cohort updates, new module alerts, and renewal reminders.' },
      { name: 'Student profiles', detail: 'Maintain learner records, completed credentials, and account preferences.' },
    ],
  },
  {
    code: 'D',
    title: 'Community Infrastructure',
    summary: 'Keep member discussions inside your owned ecosystem instead of splintered chat apps.',
    icon: MessageSquare,
    items: [
      { name: 'Discussion spaces', detail: 'Organize topic channels tied directly to courses or membership tiers.' },
      { name: 'Member groups', detail: 'Segment cohorts, regional chapters, or executive peer groups cleanly.' },
      { name: 'Questions and answers', detail: 'Enable structured instructor responses and searchable member threads.' },
      { name: 'Announcements', detail: 'Broadcast official curriculum updates and live session schedules.' },
      { name: 'Moderation tools', detail: 'Give staff review controls, reporting workflows, and content guidelines.' },
      { name: 'Community permissions', detail: 'Restrict posting, visibility, and direct access by membership role.' },
    ],
  },
  {
    code: 'E',
    title: 'Administration',
    summary: 'Equip operations, support, and leadership teams with clear visibility and control.',
    icon: Settings2,
    items: [
      { name: 'Course management', detail: 'Update curriculum content, release schedules, and prerequisites efficiently.' },
      { name: 'Student management', detail: 'Inspect enrollments, grant manual overrides, and resolve support issues.' },
      { name: 'Role-based access', detail: 'Separate permissions for administrators, instructors, moderators, and support.' },
      { name: 'Subscription management', detail: 'Track billing status, cancellations, and enterprise group seats.' },
      { name: 'Reporting and analytics', detail: 'Monitor completion metrics, drop-off points, and cohort engagement.' },
      { name: 'Activity logs', detail: 'Inspect chronological records of administrative and learner actions.' },
    ],
  },
  {
    code: 'F',
    title: 'Business Integrations',
    summary: 'Connect your education platform directly to the systems running the rest of your company.',
    icon: Workflow,
    items: [
      { name: 'Payment gateways', detail: 'Integrate Stripe and regional payment providers cleanly with webhooks.' },
      { name: 'CRM platforms', detail: 'Sync member lifecycle events, upgrades, and enrollments with your CRM.' },
      { name: 'Email marketing', detail: 'Trigger onboarding sequences and lifecycle emails from real learning events.' },
      { name: 'Analytics', detail: 'Stream clean conversion and engagement telemetry into business reporting.' },
      { name: 'Webhooks and APIs', detail: 'Expose documented endpoints for internal tools and partner systems.' },
      { name: 'External business systems', detail: 'Connect ERP, HRIS, SSO identity providers, and accounting software.' },
    ],
  },
];

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="py-20 sm:py-24 bg-[#0B1116] border-b border-[#1E2A33]"
      aria-labelledby="capabilities-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
            Platform Capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
          >
            Everything Your Learning Ecosystem Needs. Built Into One Platform.
          </h2>
          <p className="text-base text-[#B6C5C0] leading-relaxed">
            Every module is architected as part of a unified codebase—giving learners a cohesive portal while giving your operations team full governance over content, billing, and data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITY_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.code}
                className="bg-[#111920] border border-[#223039] rounded-xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4 pb-4 border-b border-[#1E2A33]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#0E4032] border border-[#33A685]/40 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#42CF9F]" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#F3F6F5]">
                        {group.code}. {group.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-[#9FB2AC] leading-relaxed mb-5">
                    {group.summary}
                  </p>

                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#33A685] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="text-xs leading-relaxed">
                          <span className="font-semibold text-[#E8EFED]">{item.name}: </span>
                          <span className="text-[#99ACA6]">{item.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
