import { useMemo, useState } from 'react';
import { Calculator, Check, ArrowRight, MessageCircle, Zap, Clock } from 'lucide-react';
import {
  ESTIMATOR_ADDONS,
  ESTIMATOR_BASE_PROJECTS,
  SITE_CONFIG,
} from '../data/siteData';

interface CostEstimatorProps {
  onApplyEstimate: (serviceValue: string, briefSummary: string) => void;
}

function formatINR(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}

export default function CostEstimator({ onApplyEstimate }: CostEstimatorProps) {
  const [selectedBaseId, setSelectedBaseId] = useState<string>(ESTIMATOR_BASE_PROJECTS[1].id);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [expressPace, setExpressPace] = useState(false);

  const baseProject = useMemo(
    () =>
      ESTIMATOR_BASE_PROJECTS.find((item) => item.id === selectedBaseId) ??
      ESTIMATOR_BASE_PROJECTS[0],
    [selectedBaseId],
  );

  const toggleAddon = (addonId: string) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId],
    );
  };

  const calculation = useMemo(() => {
    let total = baseProject.basePrice;
    let extraWeeks = 0;
    const chosenLabels: string[] = [];

    ESTIMATOR_ADDONS.forEach((addon) => {
      const isIncluded = Boolean(addon.includedWhenDomain && baseProject.includesDomain);
      if (isIncluded) {
        chosenLabels.push(`${addon.label} (Included)`);
        return;
      }
      if (selectedAddons.includes(addon.id)) {
        total += addon.price;
        extraWeeks += addon.extraWeeks;
        chosenLabels.push(addon.label);
      }
    });

    if (expressPace) {
      total = Math.round(total * 1.25);
    }

    const upperEstimate = Math.round((total * 1.2) / 500) * 500;
    const rawMinWeeks = baseProject.minWeeks + Math.floor(extraWeeks * 0.5);
    const rawMaxWeeks = baseProject.maxWeeks + extraWeeks;
    const minWeeks = expressPace ? Math.max(1, Math.ceil(rawMinWeeks * 0.7)) : rawMinWeeks;
    const maxWeeks = expressPace ? Math.max(minWeeks, Math.ceil(rawMaxWeeks * 0.75)) : rawMaxWeeks;

    const timelineLabel =
      minWeeks === maxWeeks
        ? `${minWeeks} ${minWeeks === 1 ? 'Week' : 'Weeks'}`
        : `${minWeeks}–${maxWeeks} Weeks`;

    return {
      low: total,
      high: Math.max(upperEstimate, total + 1000),
      timelineLabel,
      chosenLabels,
    };
  }, [baseProject, selectedAddons, expressPace]);

  const summaryText = useMemo(() => {
    const addonsLine =
      calculation.chosenLabels.length > 0
        ? calculation.chosenLabels.join(', ')
        : 'Base package only';
    return [
      `Estimated Project: ${baseProject.label}`,
      `Selected Add-ons: ${addonsLine}`,
      `Delivery Pace: ${expressPace ? 'Express (Priority)' : 'Standard'}`,
      `Estimated Budget: ${formatINR(calculation.low)} – ${formatINR(calculation.high)}`,
      `Estimated Timeline: ${calculation.timelineLabel}`,
      '',
      'Goals / Extra details:',
    ].join('\n');
  }, [baseProject.label, calculation, expressPace]);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${SITE_CONFIG.brandName}, here is my project estimate:\n\n${summaryText}`,
  )}`;

  return (
    <div className="glass-surface mt-12 rounded-2xl border border-[#1E293B] p-6 sm:p-8 lg:p-9">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1E293B] pb-6 md:flex-row md:items-end">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#06B6D4]">
            <Calculator className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
            <span>Interactive Estimator</span>
          </div>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-white">
            Estimate Your Project Cost &amp; Timeline
          </h3>
          <p className="mt-1.5 text-sm text-slate-400">
            Configure scope below to see an instant ballpark range, then lock it into your inquiry.
          </p>
        </div>

        {/* Pace Toggle */}
        <div className="inline-flex w-fit items-center gap-1 rounded-xl border border-[#1E293B] bg-[#090D16] p-1">
          <button
            type="button"
            onClick={() => setExpressPace(false)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              !expressPace
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Standard Pace</span>
          </button>
          <button
            type="button"
            onClick={() => setExpressPace(true)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              expressPace
                ? 'bg-[#10B981] text-[#090D16]'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Express (+25%)</span>
          </button>
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="space-y-6 lg:col-span-7">
          {/* Step 1: Project Type */}
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-300">
              1. Choose Project Type
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {ESTIMATOR_BASE_PROJECTS.map((item) => {
                const active = item.id === selectedBaseId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedBaseId(item.id)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                      active
                        ? 'border-[#06B6D4] bg-[#06B6D4]/10'
                        : 'border-[#1E293B] bg-[#090D16]/75 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">{item.label}</span>
                      <span className="font-mono text-xs font-medium tabular-nums text-[#10B981]">
                        {formatINR(item.basePrice)}
                      </span>
                    </div>
                    <span className="mt-1 text-xs leading-snug text-slate-400">
                      {item.shortDesc}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Optional Add-ons */}
          <div>
            <p className="text-xs font-semibold tracking-wide text-slate-300">
              2. Add Capabilities &amp; Integrations
            </p>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {ESTIMATOR_ADDONS.map((addon) => {
                const isIncluded = Boolean(
                  addon.includedWhenDomain && baseProject.includesDomain,
                );
                const checked = isIncluded || selectedAddons.includes(addon.id);

                return (
                  <button
                    key={addon.id}
                    type="button"
                    disabled={isIncluded}
                    onClick={() => toggleAddon(addon.id)}
                    aria-pressed={checked}
                    className={`flex items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      isIncluded
                        ? 'border-[#10B981]/35 bg-[#10B981]/10 cursor-default'
                        : checked
                          ? 'border-[#06B6D4]/60 bg-[#06B6D4]/10 cursor-pointer'
                          : 'border-[#1E293B] bg-[#090D16]/70 hover:border-slate-600 cursor-pointer'
                    }`}
                  >
                    <span className="flex min-w-0 items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border ${
                          checked
                            ? isIncluded
                              ? 'border-[#10B981] bg-[#10B981] text-[#090D16]'
                              : 'border-[#06B6D4] bg-[#06B6D4] text-[#090D16]'
                            : 'border-slate-600 bg-transparent'
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium leading-snug text-slate-200 sm:text-[13px]">
                          {addon.label}
                        </span>
                        {addon.shortDesc && (
                          <span className="mt-0.5 block text-[11px] leading-snug text-slate-400">
                            {addon.shortDesc}
                          </span>
                        )}
                      </span>
                    </span>

                    <span
                      className={`mt-0.5 shrink-0 font-mono text-[11px] tabular-nums ${
                        isIncluded ? 'text-emerald-300 font-semibold' : 'text-slate-400'
                      }`}
                    >
                      {isIncluded ? 'Free' : `+${formatINR(addon.price)}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Estimate Summary Card */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#06B6D4]/40 bg-[#090D16]/90 p-6 shadow-[0_0_50px_-25px_rgba(6,182,212,0.45)]">
            <div>
              <div className="text-xs font-medium text-slate-400">Estimated Investment Range</div>
              <div className="mt-1.5 font-mono text-2xl font-bold tracking-tight tabular-nums text-[#06B6D4] sm:text-3xl">
                {formatINR(calculation.low)} – {formatINR(calculation.high)}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#1E293B] py-4">
                <div>
                  <div className="text-[11px] text-slate-400">Estimated Timeline</div>
                  <div className="mt-1 font-mono text-base font-semibold tabular-nums text-white">
                    {calculation.timelineLabel}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Selected Scope</div>
                  <div className="mt-1 text-sm font-semibold text-emerald-300 truncate">
                    {baseProject.label}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-[11px] font-medium text-slate-400">Included Modules</div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded-md border border-[#1E293B] bg-slate-900/80 px-2 py-1 text-[11px] text-slate-200">
                    {baseProject.label}
                  </span>
                  {calculation.chosenLabels.map((label) => (
                    <span
                      key={label}
                      className="rounded-md border border-[#10B981]/30 bg-[#10B981]/10 px-2 py-1 text-[11px] text-emerald-200"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
                Indicative ballpark estimate. Exact quote is confirmed after a quick free
                consultation with zero hidden charges.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onApplyEstimate(baseProject.serviceValue, summaryText)}
                className="glow-cyan-btn inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-5 text-sm font-semibold text-[#090D16] transition-all duration-150 hover:bg-cyan-400 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <span>Lock Estimate &amp; Inquire</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#1E293B] bg-slate-900/60 px-4 text-xs font-semibold text-emerald-300 transition-colors hover:border-[#10B981]/50 hover:bg-[#10B981]/10"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Estimate on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
