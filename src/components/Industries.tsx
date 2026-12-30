import {
  GraduationCap,
  ShoppingCart,
  Stethoscope,
  Rocket,
  ArrowRight,
  Cpu,
} from 'lucide-react';
import {
  CORE_TECH_STACK,
  INDUSTRIES,
  type IndustryBadge,
  type IndustryPillar,
} from '../data/siteData';

interface IndustriesProps {
  highlightedId: string | null;
  onDiscussProject: () => void;
}

const ICON_MAP: Record<IndustryPillar['iconName'], typeof GraduationCap> = {
  education: GraduationCap,
  retail: ShoppingCart,
  healthcare: Stethoscope,
  startups: Rocket,
};

const BADGE_STYLES: Record<IndustryBadge, string> = {
  POPULAR: 'border-[#06B6D4]/40 bg-[#06B6D4]/12 text-cyan-200',
  'AI READY': 'border-[#10B981]/45 bg-[#10B981]/15 text-emerald-200',
  'FAST LAUNCH': 'border-sky-400/40 bg-sky-500/12 text-sky-200',
};

export default function Industries({ highlightedId, onDiscussProject }: IndustriesProps) {
  return (
    <section
      id="industries"
      className="relative border-b border-[#1E293B] bg-[#0B101C]/35 py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/4 h-72 w-72 rounded-full bg-[#10B981]/8 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-24 h-72 w-72 rounded-full bg-[#4F46E5]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#10B981]">Industries We Empower</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Practical Software Solutions Across Real-World Sectors
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Purpose-built websites, ERPs, booking systems, and AI workflows tailored to the daily
            operations of growing businesses and institutions.
          </p>
        </div>

        {/* 4-Column Glassmorphic Industry Pillars Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {INDUSTRIES.map((pillar) => {
            const Icon = ICON_MAP[pillar.iconName];
            const isHighlighted = highlightedId === pillar.id;
            const isCyan = pillar.accent === 'cyan';

            return (
              <article
                key={pillar.id}
                id={`industry-${pillar.id}`}
                className={`glass-surface glass-card-glow scroll-mt-28 flex flex-col rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 ${
                  isHighlighted
                    ? 'border-[#06B6D4] shadow-[0_0_45px_-18px_rgba(6,182,212,0.65)]'
                    : 'border-[#1E293B] hover:border-transparent'
                }`}
              >
                {/* Pillar Header */}
                <div className="border-b border-[#1E293B] pb-4">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isCyan
                        ? 'border-[#06B6D4]/35 bg-[#06B6D4]/10 text-[#06B6D4]'
                        : 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 text-lg font-bold leading-snug text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {pillar.shortDesc}
                  </p>
                </div>

                {/* Industry Use Cases List */}
                <ul className="mt-4 flex flex-1 flex-col gap-4">
                  {pillar.items.map((useCase) => (
                    <li key={useCase.title} className="flex flex-col gap-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <span className="text-sm font-medium leading-snug text-slate-100">
                          {useCase.title}
                        </span>
                        {useCase.badge && (
                          <span
                            className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide ${BADGE_STYLES[useCase.badge]}`}
                          >
                            {useCase.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-xs leading-relaxed text-slate-400">
                        {useCase.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Core Tech Stack & Engineering Capabilities Bar */}
        <div className="glass-surface mt-10 flex flex-col gap-6 rounded-2xl border border-[#1E293B] p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-7 lg:py-5">
          <div className="flex flex-col gap-4 lg:flex-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-cyan-300">
              <Cpu className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              <span>Core Tech Stack &amp; Engineering Capabilities</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {CORE_TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center rounded-lg border border-[#1E293B] bg-[#090D16]/90 px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-[#06B6D4]/45 hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onDiscussProject}
            className="glow-cyan-btn inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-5 text-sm font-semibold text-[#090D16] transition-all duration-150 hover:bg-cyan-400 active:scale-[0.99] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16]"
          >
            <span>Discuss Your Industry Project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
