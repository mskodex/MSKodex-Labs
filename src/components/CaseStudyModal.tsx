import { useEffect, useState } from 'react';
import { X, CheckCircle2, ArrowRight, ArrowUpRight, Layers, Terminal } from 'lucide-react';
import type { ProjectItem } from '../data/siteData';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestSimilar: (serviceValue: string) => void;
}

export default function CaseStudyModal({
  project,
  onClose,
  onRequestSimilar,
}: CaseStudyModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const showImage = project.previewType === 'image' && Boolean(project.image) && !imgFailed;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-details-title"
    >
      <div
        className="absolute inset-0 bg-[#04070D]/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0D1322] shadow-2xl">
        {/* Top Banner */}
        <div className="relative aspect-[21/9] w-full shrink-0 overflow-hidden bg-[#090D16]">
          {showImage ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#090D16] via-[#0F172A] to-emerald-950/50">
              <div className="pointer-events-none absolute inset-0 subtle-grid-bg opacity-60" />
              {project.previewType === 'portfolio-graphic' ? (
                <div className="relative flex items-center gap-2 font-mono text-sm text-[#06B6D4]">
                  <Terminal className="h-5 w-5" aria-hidden="true" />
                  <span>{project.displayUrl}</span>
                </div>
              ) : (
                <Layers className="relative h-10 w-10 text-[#06B6D4]/80" aria-hidden="true" />
              )}
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D1322] via-[#0D1322]/45 to-transparent"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details modal"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1E293B] bg-[#090D16]/85 text-slate-200 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute right-6 bottom-4 left-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="font-medium text-[#06B6D4]">
                {project.categories.join(' · ')}
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span>{project.clientType}</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="tabular-nums">{project.timeline}</span>
              {!project.isExternal && (
                <>
                  <span aria-hidden="true" className="text-slate-500">
                    ·
                  </span>
                  <span className="rounded border border-amber-400/40 bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-200">
                    DEMO / BLUEPRINT
                  </span>
                </>
              )}
            </div>
            <h3
              id="project-details-title"
              className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <div className="grid grid-cols-3 gap-4 border-b border-[#1E293B] pb-6">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] sm:text-2xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-slate-400">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                The Challenge
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.challenge}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                {project.isExternal ? 'Our Solution' : 'Blueprint Architecture'}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.solution}</p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#1E293B] pt-6">
            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Key Highlights
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[#1E293B] pt-5">
            <h4 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Tech Stack
            </h4>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-slate-300">
              {project.techStack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                  )}
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E293B] bg-[#090D16]/95 px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#1E293B] px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              Close
            </button>
            {project.isExternal && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#06B6D4]/40 bg-[#06B6D4]/10 px-4 py-2.5 text-sm font-medium text-cyan-300 transition-colors hover:bg-[#06B6D4]/20"
              >
                <span>{project.externalCtaLabel ?? 'Visit Live Site'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onRequestSimilar(project.inquiryValue)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#06B6D4] px-5 py-2.5 text-sm font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 cursor-pointer"
          >
            <span>Request Similar Build</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
