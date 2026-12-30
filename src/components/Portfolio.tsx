import { useState } from 'react';
import { ArrowUpRight, Layers, Code2, Terminal, FileText, Eye, Sparkles } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/siteData';

interface PortfolioProps {
  onOpenCaseStudy: (project: ProjectItem) => void;
  onOpenTemplatePreview: (project: ProjectItem) => void;
  onGetTemplate: (project: ProjectItem) => void;
  onRequestCustomSite: () => void;
}

const FILTER_TABS: ProjectCategory[] = [
  'All',
  'Live Websites',
  'Store & Retail Demos',
  'Clinic & Library Demos',
];

function PortfolioGraphicPreview() {
  return (
    <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden bg-[#080C15] p-5 sm:p-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-65" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-8 h-40 w-40 rounded-full bg-[#06B6D4]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-8 h-32 w-32 rounded-full bg-[#10B981]/18 blur-3xl"
      />

      <div className="relative flex items-center justify-between border-b border-[#1E293B] pb-2.5 text-[10px] text-slate-400">
        <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[#06B6D4]">
          <Terminal className="h-3 w-3" aria-hidden="true" />
          mskodex.github.io/portfolio
        </span>
        <div className="flex items-center gap-3">
          <span>Projects</span>
          <span>Architecture</span>
          <span>Contact</span>
        </div>
      </div>

      <div className="relative my-auto grid grid-cols-12 items-center gap-4 py-3">
        <div className="col-span-7 space-y-2">
          <div className="text-[10px] font-medium text-[#10B981]">Lead Engineer Showcase</div>
          <div className="text-sm font-bold leading-snug text-white sm:text-base">
            Full-Stack Systems &amp; AI Engineering.
          </div>
          <div className="flex items-center gap-2 pt-1 font-mono text-[10px] text-slate-400">
            <span>React</span>
            <span aria-hidden="true">·</span>
            <span>Node.js</span>
            <span aria-hidden="true">·</span>
            <span>TypeScript</span>
          </div>
        </div>

        <div className="col-span-5 rounded-lg border border-[#1E293B] bg-[#0D1322]/95 p-2.5 font-mono text-[9px] leading-4 text-slate-300 shadow-lg">
          <div>
            <span className="text-[#10B981]">const</span>{' '}
            <span className="text-[#06B6D4]">profile</span> = {'{'}
          </div>
          <div className="pl-2">
            role: <span className="text-emerald-300">&apos;Lead Engineer&apos;</span>,
          </div>
          <div className="pl-2">
            stack: <span className="text-cyan-200">&apos;Full-Stack + AI&apos;</span>,
          </div>
          <div className="pl-2">
            studio: <span className="text-sky-200">&apos;MSKodex Labs&apos;</span>,
          </div>
          <div>{'}'};</div>
        </div>
      </div>

      <div className="relative grid grid-cols-3 gap-2">
        {['Web Apps', 'AI Agents', 'Custom ERPs'].map((item) => (
          <div
            key={item}
            className="flex items-center gap-1.5 rounded-md border border-[#1E293B] bg-slate-900/70 px-2 py-1.5 text-[10px] text-slate-300"
          >
            <Code2 className="h-3 w-3 shrink-0 text-[#06B6D4]" aria-hidden="true" />
            <span className="truncate">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ThemedMockupFallback({ project }: { project: ProjectItem }) {
  const themeMap: Record<
    string,
    { bg: string; bar: string; accent: string; chip: string; label: string; rows: string[] }
  > = {
    fresho: {
      bg: 'from-[#F0FDF4] via-white to-[#DCFCE7]',
      bar: 'bg-[#15803D]',
      accent: 'text-[#14532D]',
      chip: 'bg-[#15803D]/12 text-[#166534]',
      label: 'Daily Fresh Rate List',
      rows: ['Tomatoes · ₹38/kg', 'Spinach · ₹20/bunch', 'Apples · ₹145/kg'],
    },
    smartmart: {
      bg: 'from-[#ECFDF5] via-white to-[#FEF3C7]/60',
      bar: 'bg-[#047857]',
      accent: 'text-[#065F46]',
      chip: 'bg-[#92400E]/12 text-[#92400E]',
      label: 'Supermarket Catalog',
      rows: ['Wheat Atta · ₹245', 'Fresh Milk · ₹56', 'Slot · 5–7 PM'],
    },
    medicare: {
      bg: 'from-[#F0FDFA] via-white to-[#CCFBF1]/60',
      bar: 'bg-[#0F766E]',
      accent: 'text-[#115E59]',
      chip: 'bg-[#0F766E]/12 text-[#0F766E]',
      label: 'OPD & Diagnostics',
      rows: ['General Physician · 9:30 AM', 'Cardiology · 11:00 AM', 'CBC Panel · ₹350'],
    },
    woodcraft: {
      bg: 'from-[#FAF6F0] via-white to-[#EFE7DB]',
      bar: 'bg-[#78350F]',
      accent: 'text-[#78350F]',
      chip: 'bg-[#78350F]/12 text-[#78350F]',
      label: 'Room-Wise Showroom',
      rows: ['Teak 3-Seater · 220 cm', 'Queen Bed · Sheesham', 'Studio Desk · Walnut'],
    },
    studyhub: {
      bg: 'from-[#1E1B4B] via-[#272361] to-[#312E81]',
      bar: 'bg-[#4338CA]',
      accent: 'text-indigo-100',
      chip: 'bg-indigo-400/20 text-indigo-100',
      label: 'Live Seat & Shifts',
      rows: ['Morning · ₹650/mo', 'Evening · ₹600/mo', 'Full Day · ₹1,200/mo'],
    },
  };

  const theme = project.templateKey ? themeMap[project.templateKey] : null;
  if (!theme) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#090D16] via-[#0F172A] to-emerald-950/40 px-6 text-center">
        <Layers className="h-7 w-7 text-[#06B6D4]" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-300">{project.title}</span>
      </div>
    );
  }

  const isDark = project.templateKey === 'studyhub';

  return (
    <div
      className={`flex aspect-video w-full flex-col justify-between bg-gradient-to-br ${theme.bg} p-4 sm:p-5`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold ${theme.accent}`}>
          <span className={`h-2 w-2 rounded-full ${theme.bar}`} />
          {project.title.split(' — ')[0]}
        </span>
        <span className={`rounded px-2 py-0.5 text-[10px] font-semibold ${theme.chip}`}>
          {theme.label}
        </span>
      </div>

      <div className="my-auto grid grid-cols-3 gap-2 pt-2">
        {theme.rows.map((row) => (
          <div
            key={row}
            className={`rounded-lg border px-2 py-2.5 text-[10px] font-medium leading-tight ${
              isDark
                ? 'border-indigo-300/20 bg-white/10 text-indigo-50'
                : 'border-black/10 bg-white/90 text-slate-800 shadow-xs'
            }`}
          >
            {row}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className={`h-1.5 w-10 rounded-full ${theme.bar} opacity-80`} />
          <span className={`h-1.5 w-6 rounded-full ${theme.bar} opacity-35`} />
        </div>
        <span className={`rounded-md px-2.5 py-1 text-[10px] font-semibold text-white ${theme.bar}`}>
          Live UI
        </span>
      </div>
    </div>
  );
}

function ProjectPreview({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.previewType === 'portfolio-graphic') {
    return <PortfolioGraphicPreview />;
  }

  if (imgFailed || !project.image) {
    return <ThemedMockupFallback project={project} />;
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-[#0F172A]">
      <img
        src={project.image}
        alt={project.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090D16]/75 via-transparent to-transparent"
      />
    </div>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
  onOpenCaseStudy: (project: ProjectItem) => void;
  onOpenTemplatePreview: (project: ProjectItem) => void;
  onGetTemplate: (project: ProjectItem) => void;
}

function ProjectCard({
  project,
  compact = false,
  onOpenCaseStudy,
  onOpenTemplatePreview,
  onGetTemplate,
}: ProjectCardProps) {
  const isTemplate = Boolean(project.isDemoTemplate);

  const handleMediaClick = () => {
    if (isTemplate) {
      onOpenTemplatePreview(project);
    } else {
      onOpenCaseStudy(project);
    }
  };

  return (
    <article className="group glass-surface glass-card-glow flex flex-col overflow-hidden rounded-2xl border border-[#1E293B] transition-all duration-200 hover:-translate-y-0.5 hover:border-transparent shadow-[0_20px_55px_-28px_rgba(2,6,23,0.9)]">
      {/* Minimal Browser Frame Header */}
      <div className="flex items-center justify-between gap-2.5 border-b border-[#1E293B] bg-[#070B13] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>

        <div className="min-w-0 flex-1 truncate rounded-md border border-[#1E293B] bg-[#090D16] px-2.5 py-1 text-center font-mono text-[11px] text-slate-400">
          {project.displayUrl}
        </div>

        {project.isExternal ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            </span>
            LIVE
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center rounded-full border border-amber-400/35 bg-gradient-to-r from-amber-500/15 to-[#06B6D4]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-amber-200 whitespace-nowrap">
            DEMO TEMPLATE
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={handleMediaClick}
        className="relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] focus-visible:ring-inset"
        aria-label={
          isTemplate
            ? `Preview interactive template for ${project.title}`
            : `View project details for ${project.title}`
        }
      >
        <ProjectPreview project={project} />
        {isTemplate && (
          <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#090D16]/85 px-2.5 py-1 text-[11px] font-medium text-cyan-200 opacity-95 backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
            <Eye className="h-3.5 w-3.5 text-[#06B6D4]" aria-hidden="true" />
            <span>Interactive Preview</span>
          </span>
        )}
      </button>

      <div className={`flex flex-1 flex-col justify-between ${compact ? 'p-5' : 'p-6'}`}>
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
            <span className="font-medium text-[#06B6D4]">{project.category}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="tabular-nums">{project.timeline}</span>
          </div>

          <h3 className={`mt-2 font-semibold leading-snug text-white ${compact ? 'text-lg' : 'text-xl'}`}>
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{project.summary}</p>
        </div>

        <div className="mt-5 border-t border-[#1E293B] pt-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-slate-400">
            {project.techStack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                )}
                <span>{tech}</span>
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {project.isExternal ? (
              <>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#06B6D4] px-4 text-xs font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <span>{project.externalCtaLabel ?? 'Visit Live Site'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#1E293B] bg-slate-900/70 px-4 text-xs font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:bg-slate-800 hover:text-white whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>Project Details</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onOpenTemplatePreview(project)}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-amber-400/40 bg-gradient-to-r from-amber-500/15 to-[#06B6D4]/15 px-3.5 text-xs font-semibold text-amber-100 transition-colors hover:border-amber-300/60 hover:from-amber-500/25 hover:to-[#06B6D4]/25 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <Eye className="h-3.5 w-3.5 text-amber-200" aria-hidden="true" />
                  <span>Preview Template</span>
                </button>

                <button
                  type="button"
                  onClick={() => onGetTemplate(project)}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#06B6D4] px-3.5 text-xs font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  <span>Get This Website</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Portfolio({
  onOpenCaseStudy,
  onOpenTemplatePreview,
  onGetTemplate,
  onRequestCustomSite,
}: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const liveProjects = PROJECTS.filter((p) => p.isExternal);
  const demoTemplates = PROJECTS.filter((p) => p.isDemoTemplate);

  const filteredDemos =
    activeCategory === 'All'
      ? demoTemplates
      : demoTemplates.filter((p) => p.categories.includes(activeCategory));

  return (
    <section
      id="work"
      className="relative border-b border-[#1E293B] bg-[#0B101C]/40 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#10B981]">
              Live Work / Templates &amp; Case Studies
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Live Projects &amp; Ready-to-Launch Templates
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Explore our real deployed platforms alongside customizable demo website templates for
              stores, clinics, furniture showrooms, and reading libraries.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects and templates"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#1E293B] bg-[#090D16] p-1 w-fit"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                    active
                      ? 'bg-[#06B6D4] text-[#090D16]'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Websites Row */}
        {(activeCategory === 'All' || activeCategory === 'Live Websites') && (
          <div className="mt-12">
            {activeCategory === 'All' && (
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-200">
                  Real Live Deployments
                </h3>
                <span className="text-xs text-slate-400">
                  {liveProjects.length} active production links
                </span>
              </div>
            )}
            <div className="grid gap-7 md:grid-cols-2">
              {liveProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenCaseStudy={onOpenCaseStudy}
                  onOpenTemplatePreview={onOpenTemplatePreview}
                  onGetTemplate={onGetTemplate}
                />
              ))}
            </div>
          </div>
        )}

        {/* Demo Website Templates Section */}
        {activeCategory !== 'Live Websites' && (
          <div className={activeCategory === 'All' ? 'mt-14 border-t border-[#1E293B] pt-12' : 'mt-12'}>
            {activeCategory === 'All' && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-200">
                    Ready-to-Launch Demo Website Templates
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Click &ldquo;Preview Template&rdquo; on any card to explore its live interactive mockup.
                  </p>
                </div>
                <span className="text-xs text-amber-200/90 font-medium">
                  Customizable colors, domain &amp; branding
                </span>
              </div>
            )}

            <div
              className={`grid gap-6 md:grid-cols-2 ${
                activeCategory === 'Clinic & Library Demos' ? '' : 'lg:grid-cols-3'
              }`}
            >
              {filteredDemos.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  compact={activeCategory !== 'Clinic & Library Demos'}
                  onOpenCaseStudy={onOpenCaseStudy}
                  onOpenTemplatePreview={onOpenTemplatePreview}
                  onGetTemplate={onGetTemplate}
                />
              ))}

              {/* Balanced 6th slot card when viewing All */}
              {activeCategory === 'All' && (
                <div className="glass-surface glass-card-glow flex flex-col items-start justify-between rounded-2xl border border-dashed border-[#06B6D4]/35 bg-gradient-to-br from-[#0B1222]/85 via-[#090D16]/85 to-indigo-950/25 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-transparent">
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#06B6D4]/30 bg-[#06B6D4]/10 text-[#06B6D4]">
                      <Sparkles className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-xl font-semibold text-white">
                      Need a Custom Template for Your Business?
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      Running a coaching center, salon, pharmacy, real estate firm, or local service?
                      We tailor a bespoke design, WhatsApp flow, and admin panel around your brand.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onRequestCustomSite}
                    className="glow-cyan-btn mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-5 text-xs font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 cursor-pointer"
                  >
                    <span>Request Custom Design</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
