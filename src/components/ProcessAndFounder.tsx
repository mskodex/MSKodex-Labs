import { ArrowUpRight, Code2, ShieldCheck, MessageSquare } from 'lucide-react';
import { ABOUT_METRICS, PROCESS_STEPS, SITE_CONFIG } from '../data/siteData';

export default function ProcessAndFounder() {
  const { founder } = SITE_CONFIG;

  return (
    <section
      id="process"
      className="relative border-b border-[#1E293B] bg-[#0B101C]/70 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Part 1: 4-Step Engineering Process Timeline */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#10B981]">Engineering Process</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From Idea to Production in Four Clear Steps
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Predictable milestones, weekly staging builds, and direct collaboration from initial
            discovery call to live launch.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Desktop Horizontal Connecting Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 right-8 left-8 hidden h-px bg-gradient-to-r from-[#06B6D4]/55 via-[#10B981]/45 to-[#06B6D4]/30 lg:block"
          />

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="relative flex flex-col">
                <div className="relative z-10 inline-flex h-10 w-fit items-center rounded-lg border border-[#06B6D4]/40 bg-[#090D16] px-3 font-mono text-xs font-medium tabular-nums text-[#06B6D4]">
                  {step.number}. {step.title.split(' ')[0]}
                </div>

                <div className="mt-5 flex flex-1 flex-col justify-between border-t border-[#1E293B] pt-4 lg:border-t-0 lg:pt-2">
                  <div>
                    <h3 className="text-lg font-semibold leading-snug text-white">
                      {step.number}. {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {step.description}
                    </p>
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    Deliverable:{' '}
                    <span className="font-medium text-emerald-300">{step.deliverable}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: About MSKodex Labs & Lead Engineer Spotlight */}
        <div
          id="about"
          className="scroll-mt-24 mt-20 overflow-hidden rounded-2xl border border-[#1E293B] glass-surface p-7 shadow-[0_24px_80px_-30px_rgba(6,182,212,0.22)] sm:p-10"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left About Info */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md border border-[#10B981]/35 bg-[#10B981]/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  About MSKodex Labs &amp; Lead Engineer
                </span>
              </div>

              <h3 className="mt-4 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Clean Code, Transparent Pricing &amp; Direct Engineering Communication
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {founder.bio}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="flex items-start gap-2.5 text-sm text-slate-200">
                  <Code2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                  <span>Maintainable, typed repositories</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-slate-200">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
                  <span>Milestone-based clear pricing</span>
                </div>
                <div className="flex items-start gap-2.5 text-sm text-slate-200">
                  <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
                  <span>Direct founder-to-client calls</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-8 border-t border-[#1E293B] pt-6">
                {ABOUT_METRICS.map((metric) => (
                  <div key={metric.label} className="flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-bold tabular-nums text-white">
                      {metric.value}
                    </span>
                    <span className="text-sm font-medium text-slate-300">{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Founder Spotlight Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#06B6D4]/30 bg-[#090D16]/85 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex h-13 w-13 items-center justify-center rounded-xl border border-[#06B6D4]/35 bg-gradient-to-br from-[#06B6D4]/20 to-[#10B981]/20 font-mono text-base font-bold text-white">
                    &lt;/&gt;
                  </div>
                  <span className="rounded-md border border-[#1E293B] bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-cyan-300">
                    {founder.role}
                  </span>
                </div>

                <h4 className="mt-5 text-xl font-bold text-white">
                  {SITE_CONFIG.brandName} Founder
                </h4>
                <p className="mt-1 text-sm font-medium text-[#10B981]">{founder.credentials}</p>

                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-[#1E293B] pt-4 font-mono text-xs text-slate-300">
                  {founder.skills.map((skill, idx) => (
                    <span key={skill} className="inline-flex items-center gap-2.5">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <a
                    href={SITE_CONFIG.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-cyan-btn inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-5 text-sm font-semibold text-[#090D16] transition-all duration-150 hover:bg-cyan-400 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                  >
                    <span>View Founder&apos;s Portfolio</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
