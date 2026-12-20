import React from 'react';
import { Play, Lock, CheckCircle2, Layers, Shield, BarChart3, BookOpen } from 'lucide-react';

export default function HeroDashboardMockup() {
  return (
    <div
      className="bg-[#0D1419] border border-[#24323B] rounded-xl overflow-hidden shadow-2xl"
      aria-label="Illustrative enterprise learning platform interface showing student dashboard, course library, protected video lesson player, membership access, and admin analytics"
    >
      {/* Top Window Chrome */}
      <div className="px-4 py-3 bg-[#111A21] border-b border-[#223039] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2B3B45]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2B3B45]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2B3B45]" />
          </div>
          <span className="text-xs font-mono text-[#94A7A1] truncate">
            portal.enterprise-academy.com/learn
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#7EA397] whitespace-nowrap shrink-0">
          Illustrative Product UI
        </span>
      </div>

      {/* Main Workspace Mockup Grid */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* Top Context Strip: Student + Membership Info */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#1E2A33]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#0E4032] border border-[#33A685]/40 flex items-center justify-center text-xs font-semibold text-[#F3F6F5] shrink-0">
              AM
            </div>
            <div>
              <div className="text-sm font-semibold text-[#F3F6F5]">
                Enterprise Member Portal
              </div>
              <div className="text-xs text-[#94A7A1] flex items-center gap-2">
                <span>Annual Executive Tier</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#42CF9F]">Access Active</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5 text-xs font-mono tabular-nums">
            <div>
              <div className="text-[#8B9EA5] text-[11px]">Enrolled</div>
              <div className="text-[#F3F6F5] font-semibold">4 Programs</div>
            </div>
            <div>
              <div className="text-[#8B9EA5] text-[11px]">Completion</div>
              <div className="text-[#42CF9F] font-semibold">74%</div>
            </div>
            <div>
              <div className="text-[#8B9EA5] text-[11px]">Session</div>
              <div className="text-[#F3F6F5] font-semibold">1 / 2 Devices</div>
            </div>
          </div>
        </div>

        {/* Video Lesson Interface + Course Library */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Protected Video Lesson Player */}
          <div className="md:col-span-7 bg-[#090E12] border border-[#223039] rounded-lg overflow-hidden flex flex-col">
            <div className="aspect-video bg-[#070B0E] relative p-4 flex flex-col justify-between border-b border-[#1E2A33]">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-[#9BB3AC]">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-[#33A685]" aria-hidden="true" />
                  <span>Tokenized HLS Stream</span>
                </span>
                <span>Module 03 · Lesson 04</span>
              </div>

              {/* Center Play Preview */}
              <div className="my-auto flex flex-col items-center justify-center text-center gap-2 py-2">
                <div className="w-11 h-11 rounded-full bg-[#0E4032] border border-[#33A685]/60 flex items-center justify-center text-[#F3F6F5]">
                  <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                </div>
                <div className="text-xs font-medium text-[#E4ECEA]">
                  Systems Governance &amp; Operational Controls
                </div>
              </div>

              {/* Dynamic Watermark & Scrub Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#7C8F96]">
                  <span>Watermark ID: usr_8492 · IP Protected</span>
                  <span className="tabular-nums">18:24 / 24:10</span>
                </div>
                <div className="w-full h-1.5 bg-[#1B262E] rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-[#33A685]" />
                </div>
              </div>
            </div>

            <div className="p-3.5 flex items-center justify-between gap-3 text-xs">
              <div className="text-[#C7D3CF] font-medium truncate">
                Downloadable Workbook &amp; Reference PDF (Signed Access)
              </div>
              <span className="text-[#42CF9F] font-mono text-[11px] shrink-0">Protected</span>
            </div>
          </div>

          {/* Course Library & Learning Progress */}
          <div className="md:col-span-5 bg-[#111920] border border-[#223039] rounded-lg p-3.5 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-semibold text-[#F3F6F5] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#33A685]" aria-hidden="true" />
                  <span>Course Library</span>
                </div>
                <span className="text-[11px] font-mono text-[#8B9EA5]">Track View</span>
              </div>

              <div className="space-y-2.5">
                {[
                  { title: '01. Commercial Foundations', progress: 100, done: true },
                  { title: '02. Multi-Unit Operations', progress: 100, done: true },
                  { title: '03. Governance & Controls', progress: 76, done: false },
                  { title: '04. Certification Assessment', progress: 18, done: false },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-2.5 rounded-md bg-[#0C1318] border border-[#1D2931]"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                      <span className="text-[#E6EEEC] font-medium truncate">{item.title}</span>
                      <span className="font-mono text-[11px] text-[#9BB3AC] tabular-nums shrink-0 flex items-center gap-1">
                        {item.done && (
                          <CheckCircle2 className="w-3 h-3 text-[#33A685]" aria-hidden="true" />
                        )}
                        {item.progress}%
                      </span>
                    </div>
                    <div className="w-full h-1 bg-[#1B262E] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#33A685]"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#1E2A33] flex items-center justify-between text-[11px] text-[#94A7A1]">
              <span>Next milestone: Module 04 Exam</span>
              <span className="text-[#F3F6F5] font-medium">Certificate Ready</span>
            </div>
          </div>
        </div>

        {/* Bottom Admin Analytics Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <div className="p-3 rounded-lg bg-[#111920] border border-[#223039]">
            <div className="flex items-center justify-between text-[11px] text-[#8FA2A9] mb-1">
              <span>Admin Analytics</span>
              <BarChart3 className="w-3.5 h-3.5 text-[#33A685]" aria-hidden="true" />
            </div>
            <div className="text-sm font-semibold text-[#F3F6F5] tabular-nums">
              1,420 Active Members
            </div>
            <div className="text-[11px] text-[#94A7A1] mt-0.5">
              Role-scoped cohorts synced
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#111920] border border-[#223039]">
            <div className="flex items-center justify-between text-[11px] text-[#8FA2A9] mb-1">
              <span>Subscription Engine</span>
              <Layers className="w-3.5 h-3.5 text-[#33A685]" aria-hidden="true" />
            </div>
            <div className="text-sm font-semibold text-[#F3F6F5] tabular-nums">
              3 Membership Tiers
            </div>
            <div className="text-[11px] text-[#94A7A1] mt-0.5">
              Automated renewal &amp; revocation
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#111920] border border-[#223039]">
            <div className="flex items-center justify-between text-[11px] text-[#8FA2A9] mb-1">
              <span>Security Posture</span>
              <Shield className="w-3.5 h-3.5 text-[#33A685]" aria-hidden="true" />
            </div>
            <div className="text-sm font-semibold text-[#F3F6F5]">
              Audit Logs Active
            </div>
            <div className="text-[11px] text-[#94A7A1] mt-0.5">
              Signed URLs + device limits
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
