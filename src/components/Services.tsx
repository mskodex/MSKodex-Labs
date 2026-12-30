import { useState } from 'react';
import {
  Bot,
  Rocket,
  Globe,
  Database,
  ShoppingBag,
  Gauge,
  Workflow,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import {
  SERVICES,
  SERVICE_TABS,
  type ServiceItem,
  type ServiceTab,
} from '../data/siteData';

interface ServicesProps {
  onSelectService: (serviceValue: string) => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], typeof Bot> = {
  bot: Bot,
  rocket: Rocket,
  globe: Globe,
  database: Database,
  shoppingBag: ShoppingBag,
  gauge: Gauge,
  workflow: Workflow,
  shield: ShieldCheck,
};

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<ServiceTab>(SERVICE_TABS[0]);

  const visibleServices = SERVICES.filter((service) => service.category === activeTab);

  return (
    <section
      id="services"
      className="relative border-b border-[#1E293B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#06B6D4]">Core &amp; Trending Services</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Engineering Capabilities Built to Scale
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Explore our services by category—from fast web development and custom business software
            to AI automation and ongoing maintenance.
          </p>
        </div>

        {/* 4 Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-10 flex flex-wrap items-center gap-2 rounded-xl border border-[#1E293B] bg-[#0B101C] p-1.5 w-fit max-w-full"
        >
          {SERVICE_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                  active
                    ? 'glow-cyan-btn bg-[#06B6D4] text-[#090D16]'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Filtered Service Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleServices.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const isHighlighted = Boolean(service.badge);

            return (
              <article
                key={service.id}
                className={`group glass-surface glass-card-glow relative flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 sm:p-7 ${
                  isHighlighted
                    ? 'border-[#06B6D4]/40 hover:border-transparent shadow-[0_0_40px_-24px_rgba(6,182,212,0.5)]'
                    : 'border-[#1E293B] hover:border-transparent'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                        isHighlighted
                          ? 'border-[#06B6D4]/35 bg-[#06B6D4]/10 text-[#06B6D4]'
                          : 'border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="flex items-center gap-3">
                      {service.badge && (
                        <span
                          className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold tracking-wide ${
                            service.badge === 'Trending'
                              ? 'border-[#06B6D4]/40 bg-[#06B6D4]/12 text-cyan-200'
                              : 'border-[#10B981]/40 bg-[#10B981]/12 text-emerald-200'
                          }`}
                        >
                          {service.badge}
                        </span>
                      )}
                      <span className="font-mono text-xs tabular-nums text-slate-500">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold leading-snug text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1E293B] pt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                    {service.capabilities.map((cap, idx) => (
                      <span key={cap} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                        )}
                        <span>{cap}</span>
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.inquiryValue)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 transition-colors hover:text-emerald-300 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]/70 rounded"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
