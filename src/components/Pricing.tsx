import { Check, ArrowRight, Info } from 'lucide-react';
import { PRICING_PLANS } from '../data/siteData';
import CostEstimator from './CostEstimator';

interface PricingProps {
  onSelectPlan: (planValue: string) => void;
  onApplyEstimate: (serviceValue: string, briefSummary: string) => void;
}

export default function Pricing({ onSelectPlan, onApplyEstimate }: PricingProps) {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-b border-[#1E293B] bg-[#0B101C]/35 py-20 sm:py-24 lg:py-28"
    >
      {/* Ambient Floating Aurora Glow Orbs behind Pricing */}
      <div
        aria-hidden="true"
        className="animate-aurora-a pointer-events-none absolute -top-24 left-1/4 h-[26rem] w-[26rem] rounded-full bg-[#06B6D4]/12 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-b pointer-events-none absolute top-1/3 right-1/4 h-[28rem] w-[28rem] rounded-full bg-[#4F46E5]/13 blur-[135px]"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-c pointer-events-none absolute -bottom-24 left-1/2 h-[22rem] w-[36rem] rounded-full bg-[#06B6D4]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[#10B981]">Transparent Pricing</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Clear Plans Built for Every Stage
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Straightforward starting packages with no hidden retainers. Select a plan to pre-fill
            your project inquiry below.
          </p>
        </div>

        {/* 3-Card Pricing Grid */}
        <div className="mt-12 grid items-stretch gap-7 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);

            return (
              <article
                key={plan.id}
                className={`glass-card-glow relative flex flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-0.5 sm:p-8 ${
                  isPopular
                    ? 'glass-surface border-[#06B6D4]/65 shadow-[0_0_55px_-22px_rgba(6,182,212,0.5)]'
                    : 'glass-surface border-[#1E293B] hover:border-transparent'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wide text-slate-400">
                      {plan.tierLabel}
                    </span>

                    {isPopular && (
                      <span className="rounded-full border border-[#10B981]/40 bg-[#10B981]/15 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-300">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-white">
                    {plan.name}
                  </h3>

                  <div className="mt-5 border-b border-[#1E293B] pb-5">
                    <div className="text-xs font-medium text-slate-400">{plan.priceNote}</div>
                    <div
                      className={`mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums sm:text-4xl ${
                        isPopular ? 'text-[#06B6D4]' : 'text-white'
                      }`}
                    >
                      {plan.price}
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-300">
                    {plan.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPopular ? 'text-[#10B981]' : 'text-[#06B6D4]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.note && (
                    <div className="mt-5 flex items-start gap-2 rounded-lg border border-[#1E293B] bg-[#090D16]/80 p-3 text-xs leading-relaxed text-slate-400">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                      <span>
                        <strong className="text-slate-300">Note:</strong> {plan.note}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.inquiryValue)}
                    className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                      isPopular
                        ? 'glow-cyan-btn bg-[#06B6D4] text-[#090D16] hover:bg-cyan-400 focus-visible:ring-cyan-300'
                        : 'border border-[#1E293B] bg-slate-900/80 text-white hover:border-[#06B6D4]/50 hover:bg-slate-800 focus-visible:ring-[#06B6D4]'
                    }`}
                  >
                    <span>Select Plan</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Project Cost & Timeline Estimator */}
        <CostEstimator onApplyEstimate={onApplyEstimate} />
      </div>
    </section>
  );
}
