import { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  ShoppingCart,
  Stethoscope,
  Rocket,
  Cpu,
} from 'lucide-react';
import {
  CORE_TECH_STACK,
  INDUSTRIES,
  NAV_LINKS,
  SITE_CONFIG,
  type IndustryPillar,
} from '../data/siteData';

export function BrandMark() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="1"
        y="1"
        width="28"
        height="28"
        rx="8"
        fill="rgba(6, 182, 212, 0.08)"
        stroke="url(#brand-obsidian-grad)"
        strokeWidth="1.25"
      />
      <path
        d="M11.5 10L6.8 15L11.5 20"
        stroke="#06B6D4"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 10L23.2 15L18.5 20"
        stroke="#10B981"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.2 9L13.8 21"
        stroke="#E2E8F0"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id="brand-obsidian-grad"
          x1="1"
          y1="1"
          x2="29"
          y2="29"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#06B6D4" stopOpacity="0.7" />
          <stop offset="1" stopColor="#10B981" stopOpacity="0.6" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const INDUSTRY_ICONS: Record<IndustryPillar['iconName'], typeof GraduationCap> = {
  education: GraduationCap,
  retail: ShoppingCart,
  healthcare: Stethoscope,
  startups: Rocket,
};

interface NavbarProps {
  onStartProject: () => void;
  onSelectIndustry: (industryId: string) => void;
}

export default function Navbar({ onStartProject, onSelectIndustry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setDesktopMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDesktopMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openDesktopMenu = () => {
    clearCloseTimer();
    setDesktopMenuOpen(true);
  };

  const scheduleCloseDesktopMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setDesktopMenuOpen(false);
    }, 220);
  };

  const handleIndustryPick = (industryId: string) => {
    clearCloseTimer();
    setDesktopMenuOpen(false);
    setMobileMenuOpen(false);
    onSelectIndustry(industryId);
  };

  const megaMenuCardContent = (
    <div className="rounded-2xl border border-[#06B6D4]/30 bg-[#0B1120]/96 p-4 shadow-[0_28px_80px_-16px_rgba(2,6,23,0.98),0_0_40px_-24px_rgba(6,182,212,0.5)] backdrop-blur-xl sm:p-5">
      {/* 2x2 Industry Pillars Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {INDUSTRIES.map((pillar) => {
          const Icon = INDUSTRY_ICONS[pillar.iconName];
          const isCyan = pillar.accent === 'cyan';

          return (
            <button
              key={pillar.id}
              type="button"
              role="menuitem"
              onClick={() => handleIndustryPick(pillar.id)}
              className="group flex w-full items-start gap-3 rounded-xl border border-[#1E293B] bg-[#090D16]/70 p-3.5 text-left transition-all duration-150 hover:border-[#06B6D4]/50 hover:bg-slate-900/90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
            >
              <div
                className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                  isCyan
                    ? 'border-[#06B6D4]/35 bg-[#06B6D4]/10 text-[#06B6D4] group-hover:bg-[#06B6D4]/20'
                    : 'border-[#10B981]/35 bg-[#10B981]/10 text-[#10B981] group-hover:bg-[#10B981]/20'
                }`}
              >
                <Icon className="h-4.5 w-4.5" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white group-hover:text-cyan-200 transition-colors">
                    {pillar.title}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#06B6D4]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-0.5 text-xs leading-snug text-slate-400">
                  {pillar.shortDesc}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500">
                  {pillar.items.slice(0, 2).map((sub, idx) => (
                    <span key={sub.title} className="inline-flex items-center gap-1.5">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span className="truncate max-w-[190px]">{sub.title}</span>
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Core Tech Stack Strip */}
      <div className="mt-4 flex flex-col gap-3 border-t border-[#1E293B] pt-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#10B981]">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            Stack:
          </span>
          {CORE_TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#1E293B] bg-[#090D16] px-2 py-0.5 font-mono text-[10px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <a
          href="#industries"
          onClick={() => {
            setDesktopMenuOpen(false);
            setMobileMenuOpen(false);
          }}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#06B6D4] transition-colors hover:text-emerald-300 whitespace-nowrap"
        >
          <span>Explore all</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#090D16]/94 backdrop-blur-xl border-b border-[#1E293B]'
          : 'bg-[#090D16]/75 backdrop-blur-md border-b border-[#1E293B]/60'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Header Row */}
        <div className="flex h-14 items-center justify-between gap-3 sm:h-16 sm:gap-4">
          {/* Left: Logo + Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2 text-[15px] font-bold tracking-tight text-white whitespace-nowrap shrink-0 sm:gap-2.5 sm:text-base xl:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]/70 rounded-md"
          >
            <BrandMark />
            <span>{SITE_CONFIG.brandName}</span>
          </a>

          {/* Center: Tightly-Spaced Always-Visible Nav Links on Desktop */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5 text-[13px] xl:text-sm font-medium text-slate-300"
          >
            {NAV_LINKS.map((link) => {
              if (link.label === 'Industries') {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={openDesktopMenu}
                    onMouseLeave={scheduleCloseDesktopMenu}
                  >
                    <button
                      type="button"
                      aria-expanded={desktopMenuOpen}
                      aria-haspopup="menu"
                      onClick={() => setDesktopMenuOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]/70 rounded ${
                        desktopMenuOpen ? 'text-[#06B6D4]' : 'hover:text-white'
                      }`}
                    >
                      <span>Industries</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-[#06B6D4] transition-transform duration-150 ${
                          desktopMenuOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Seamless pt-2.5 hover bridge keeps menu open when moving mouse down */}
                    {desktopMenuOpen && (
                      <div
                        role="menu"
                        aria-label="Industries mega menu"
                        onMouseEnter={openDesktopMenu}
                        onMouseLeave={scheduleCloseDesktopMenu}
                        className="absolute top-full left-1/2 z-50 w-[680px] -translate-x-1/2 pt-2.5"
                      >
                        {megaMenuCardContent}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#06B6D4] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]/70 rounded"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Developer Portfolio Link + Start a Project CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={SITE_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md px-1.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-[#06B6D4] whitespace-nowrap shrink-0 xl:px-2 xl:text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]/70"
            >
              <span className="hidden xl:inline">Developer Portfolio</span>
              <span className="xl:hidden">Portfolio</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onStartProject}
              className="glow-cyan-btn inline-flex items-center justify-center rounded-lg bg-[#06B6D4] px-3 py-1.5 text-xs font-semibold text-[#090D16] transition-all duration-150 hover:bg-cyan-400 active:scale-[0.98] whitespace-nowrap shrink-0 sm:px-3.5 sm:py-2 sm:text-[13px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16]"
            >
              Start a Project
            </button>
          </div>
        </div>

        {/* Always-Visible Top Nav Strip on Tablet/Mobile Screens (with clickable Industries mega-menu) */}
        <nav
          aria-label="Section navigation"
          className="flex items-center justify-between gap-4 overflow-x-auto border-t border-[#1E293B]/70 py-2.5 text-xs font-medium text-slate-300 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {NAV_LINKS.map((link) => {
            if (link.label === 'Industries') {
              return (
                <button
                  key={link.href}
                  type="button"
                  aria-expanded={mobileMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    mobileMenuOpen ? 'text-[#06B6D4]' : 'hover:text-[#06B6D4]'
                  }`}
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`h-3 w-3 text-[#06B6D4] transition-transform duration-150 ${
                      mobileMenuOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            }

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="whitespace-nowrap shrink-0 transition-colors hover:text-[#06B6D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]/70 rounded"
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile / Tablet Click Dropdown Mega-Menu */}
        {mobileMenuOpen && (
          <div
            role="menu"
            aria-label="Industries mega menu"
            className="max-h-[75vh] overflow-y-auto pb-4 pt-1 lg:hidden"
          >
            {megaMenuCardContent}
          </div>
        )}
      </div>
    </header>
  );
}
