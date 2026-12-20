import React from 'react';
import {
  UserCheck,
  Settings,
  BarChart2,
  PlayCircle,
  Shield,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';

export default function PlatformExperienceShowcase() {
  return (
    <section
      id="platform-experience"
      className="py-20 sm:py-24 bg-[#0B1116] border-b border-[#1E2A33]"
      aria-labelledby="platform-experience-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#42CF9F] mb-3">
              Unified Platform Experience
            </p>
            <h2
              id="platform-experience-heading"
              className="text-3xl sm:text-4xl font-bold text-[#F3F6F5] tracking-tight leading-tight text-balance mb-4"
            >
              Designed for Every Side of Your Learning Business.
            </h2>
            <p className="text-base text-[#B6C5C0] leading-relaxed">
              Students, administrators, and leadership teams operate within tailored interfaces connected to a single source of truth.
            </p>
          </div>
          <p className="text-xs font-mono text-[#8CA19A] shrink-0">
            All panel figures shown are illustrative sample interface data.
          </p>
        </div>

        <div className="space-y-8">
          {/* Panel 1: Student Experience */}
          <div className="bg-[#10181F] border border-[#223039] rounded-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#141E27] border-b border-[#223039] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <UserCheck className="w-4 h-4 text-[#42CF9F]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F3F6F5]">
                  Panel 1: Student Experience
                </h3>
              </div>
              <span className="text-xs font-mono text-[#8FA39C]">
                Illustrative Sample Interface · Learner Portal
              </span>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Personal Learning Dashboard & Enrolled Courses */}
              <div className="lg:col-span-7 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-3.5">
                    <div className="text-xs text-[#8CA19A]">Membership Status</div>
                    <div className="text-sm font-semibold text-[#42CF9F] mt-1">
                      Executive All-Access
                    </div>
                    <div className="text-[11px] text-[#8CA19A] mt-0.5">Renews Oct 14, 2027</div>
                  </div>
                  <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-3.5">
                    <div className="text-xs text-[#8CA19A]">Enrolled Courses</div>
                    <div className="text-sm font-semibold text-[#F3F6F5] tabular-nums mt-1">
                      4 Active Programs
                    </div>
                    <div className="text-[11px] text-[#8CA19A] mt-0.5">2 Completed</div>
                  </div>
                  <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-3.5">
                    <div className="text-xs text-[#8CA19A]">Overall Progress</div>
                    <div className="text-sm font-semibold text-[#F3F6F5] tabular-nums mt-1">
                      74% Complete
                    </div>
                    <div className="text-[11px] text-[#8CA19A] mt-0.5">29 of 39 modules</div>
                  </div>
                </div>

                {/* Continue Learning Card */}
                <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-4">
                  <div className="text-xs font-semibold text-[#42CF9F] uppercase tracking-wider mb-2">
                    Continue Learning
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div>
                      <div className="text-sm font-semibold text-[#F3F6F5]">
                        Enterprise Systems &amp; Operational Governance
                      </div>
                      <div className="text-xs text-[#9BB0AA] mt-0.5">
                        Module 03 · Lesson 04: Role Boundaries &amp; Access Controls
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#F3F6F5] tabular-nums shrink-0">
                      76% Complete
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#1B262E] rounded-full overflow-hidden mb-4">
                    <div className="w-3/4 h-full bg-[#33A685]" />
                  </div>

                  {/* Enrolled Courses List */}
                  <div className="space-y-2 pt-3 border-t border-[#1A242C]">
                    {[
                      { name: 'Commercial Scaling Architecture', status: 'In Progress', pct: '76%' },
                      { name: 'Executive Onboarding & Leadership Track', status: 'Completed', pct: '100%' },
                      { name: 'Compliance & Audit Readiness', status: 'In Progress', pct: '42%' },
                    ].map((course) => (
                      <div
                        key={course.name}
                        className="flex items-center justify-between gap-2 text-xs py-1.5"
                      >
                        <span className="text-[#DCE6E3] truncate">{course.name}</span>
                        <div className="flex items-center gap-3 shrink-0 font-mono tabular-nums">
                          <span className="text-[#8CA19A]">{course.status}</span>
                          <span className="text-[#42CF9F] w-9 text-right">{course.pct}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Protected Lesson Player Preview */}
              <div className="lg:col-span-5 bg-[#0B1116] border border-[#1E2A33] rounded-lg overflow-hidden">
                <div className="px-4 py-2.5 border-b border-[#1E2A33] flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F3F6F5]">Protected Lesson Player</span>
                  <span className="font-mono text-[11px] text-[#42CF9F]">Token Verified</span>
                </div>
                <div className="p-6 bg-[#070B0E] flex flex-col items-center justify-center text-center min-h-[210px] border-b border-[#1E2A33]">
                  <PlayCircle className="w-10 h-10 text-[#33A685] mb-2" aria-hidden="true" />
                  <div className="text-sm font-medium text-[#F3F6F5]">
                    Lesson 3.4 — Access Control Architecture
                  </div>
                  <div className="text-xs font-mono text-[#8CA19A] mt-2">
                    Dynamic Watermark Overlay · Expiring Playback URL
                  </div>
                </div>
                <div className="p-4 space-y-2 text-xs text-[#9BB0AA]">
                  <div className="flex items-center justify-between">
                    <span>Lesson Resources</span>
                    <span className="text-[#F3F6F5] font-medium">2 Signed PDFs</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Cohort Q&amp;A Thread</span>
                    <span className="text-[#F3F6F5] font-medium">14 Instructor Replies</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Panel 2: Administrator Experience */}
          <div className="bg-[#10181F] border border-[#223039] rounded-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#141E27] border-b border-[#223039] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Settings className="w-4 h-4 text-[#42CF9F]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F3F6F5]">
                  Panel 2: Administrator Experience
                </h3>
              </div>
              <span className="text-xs font-mono text-[#8FA39C]">
                Illustrative Sample Interface · Operations Console
              </span>
            </div>

            <div className="p-6 space-y-5">
              {/* Top Overview Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-3.5">
                  <div className="text-xs text-[#8CA19A]">Student Management</div>
                  <div className="text-lg font-bold text-[#F3F6F5] tabular-nums mt-1">1,420</div>
                  <div className="text-[11px] text-[#9BB0AA]">Verified learner accounts</div>
                </div>
                <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-3.5">
                  <div className="text-xs text-[#8CA19A]">Course Management</div>
                  <div className="text-lg font-bold text-[#F3F6F5] tabular-nums mt-1">18 Published</div>
                  <div className="text-[11px] text-[#9BB0AA]">3 cohorts in draft review</div>
                </div>
                <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-3.5">
                  <div className="text-xs text-[#8CA19A]">Membership Overview</div>
                  <div className="text-lg font-bold text-[#42CF9F] tabular-nums mt-1">94.2% Active</div>
                  <div className="text-[11px] text-[#9BB0AA]">Auto-revocation enabled</div>
                </div>
                <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-3.5">
                  <div className="text-xs text-[#8CA19A]">Payment Status</div>
                  <div className="text-lg font-bold text-[#F3F6F5] tabular-nums mt-1">Synced</div>
                  <div className="text-[11px] text-[#9BB0AA]">Stripe webhooks healthy</div>
                </div>
              </div>

              {/* Access Permissions & Member Operations Table */}
              <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#1E2A33] text-[#8CA19A] uppercase tracking-wider text-[11px]">
                      <th className="py-3 px-4 font-semibold">Member / Account</th>
                      <th className="py-3 px-4 font-semibold">Membership Tier</th>
                      <th className="py-3 px-4 font-semibold">Payment Status</th>
                      <th className="py-3 px-4 font-semibold">Access Permissions</th>
                      <th className="py-3 px-4 font-semibold text-right">Course Progress</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A242C] text-[#DCE6E3]">
                    <tr>
                      <td className="py-3 px-4 font-medium">Northbridge Advisory Group</td>
                      <td className="py-3 px-4">Enterprise Team (25 seats)</td>
                      <td className="py-3 px-4 text-[#42CF9F]">Paid · Annual</td>
                      <td className="py-3 px-4">All Programs + Executive Forum</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">81%</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium">Claire Hendriks</td>
                      <td className="py-3 px-4">Pro Membership</td>
                      <td className="py-3 px-4 text-[#42CF9F]">Paid · Monthly</td>
                      <td className="py-3 px-4">Core Curriculum + Q&amp;A</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">64%</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium">David Okafor</td>
                      <td className="py-3 px-4">Pro Membership</td>
                      <td className="py-3 px-4 text-[#E3C179]">Past Due (Grace Period)</td>
                      <td className="py-3 px-4">Scheduled Revocation Pending</td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums">48%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Panel 3: Business Intelligence */}
          <div className="bg-[#10181F] border border-[#223039] rounded-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#141E27] border-b border-[#223039] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <BarChart2 className="w-4 h-4 text-[#42CF9F]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F3F6F5]">
                  Panel 3: Business Intelligence
                </h3>
              </div>
              <span className="text-xs font-mono text-[#8FA39C]">
                Illustrative Sample Interface · Executive Reporting
              </span>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Enrollment & Revenue Metrics */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-4">
                  <div className="flex items-center justify-between text-xs text-[#8CA19A] mb-1">
                    <span>Enrollment Trends (Quarterly)</span>
                    <TrendingUp className="w-3.5 h-3.5 text-[#33A685]" aria-hidden="true" />
                  </div>
                  <div className="text-xl font-bold text-[#F3F6F5] tabular-nums">
                    +312 New Enrollments
                  </div>
                  <div className="text-xs text-[#9BB0AA] mt-1">
                    Segmented by direct checkout &amp; B2B invoice seats
                  </div>
                </div>

                <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-4">
                  <div className="flex items-center justify-between text-xs text-[#8CA19A] mb-1">
                    <span>Subscription Activity &amp; Revenue</span>
                    <Shield className="w-3.5 h-3.5 text-[#33A685]" aria-hidden="true" />
                  </div>
                  <div className="text-xl font-bold text-[#F3F6F5] tabular-nums">
                    $68,400 Monthly Recurring
                  </div>
                  <div className="text-xs text-[#9BB0AA] mt-1">
                    Annual plans represent 62% of recurring revenue
                  </div>
                </div>

                <div className="bg-[#0B1116] border border-[#1E2A33] rounded-lg p-4">
                  <div className="flex items-center justify-between text-xs text-[#8CA19A] mb-1">
                    <span>Member Retention Indicator</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#33A685]" aria-hidden="true" />
                  </div>
                  <div className="text-xl font-bold text-[#42CF9F] tabular-nums">
                    89.4% 6-Month Retention
                  </div>
                  <div className="text-xs text-[#9BB0AA] mt-1">
                    Tracked across active community &amp; course cohorts
                  </div>
                </div>
              </div>

              {/* Course Engagement & Completion Breakdown */}
              <div className="lg:col-span-7 bg-[#0B1116] border border-[#1E2A33] rounded-lg p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#1E2A33]">
                    <div>
                      <h4 className="text-sm font-semibold text-[#F3F6F5]">
                        Course Engagement &amp; Completion Rates
                      </h4>
                      <p className="text-xs text-[#8CA19A] mt-0.5">
                        Module-level completion rates highlight curriculum drop-off early.
                      </p>
                    </div>
                    <span className="text-xs font-mono text-[#8CA19A]">Cohort Q3</span>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        label: 'Executive Architecture Track',
                        engagement: '88% Weekly Active',
                        completion: 82,
                      },
                      {
                        label: 'Operations Leadership Certification',
                        engagement: '79% Weekly Active',
                        completion: 74,
                      },
                      {
                        label: 'Partner Enablement Academy',
                        engagement: '72% Weekly Active',
                        completion: 68,
                      },
                      {
                        label: 'Annual Compliance & Security Briefing',
                        engagement: '95% Weekly Active',
                        completion: 93,
                      },
                    ].map((row) => (
                      <div key={row.label} className="space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-[#E8EFED]">{row.label}</span>
                          <div className="flex items-center gap-3 font-mono tabular-nums">
                            <span className="text-[#8CA19A]">{row.engagement}</span>
                            <span className="text-[#42CF9F] font-semibold">
                              {row.completion}% Complete
                            </span>
                          </div>
                        </div>
                        <div className="w-full h-2 bg-[#1A242C] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#33A685]"
                            style={{ width: `${row.completion}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-[#1E2A33] flex flex-wrap items-center justify-between gap-2 text-xs text-[#8CA19A]">
                  <span>Exportable to CSV, CRM &amp; Executive BI Warehouses</span>
                  <span className="font-mono text-[#C7D3CF]">Illustrative Data</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
