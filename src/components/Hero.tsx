import { useRef, useState, useCallback, type MouseEvent } from 'react';
import { ArrowRight, Code2, GitBranch, BarChart3, CheckCircle2, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onBookConsultation: () => void;
}

type PreviewTab = 'architecture' | 'code' | 'performance';

export default function Hero({ onBookConsultation }: HeroProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('architecture');
  const sectionRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      el.style.setProperty('--spot-x', `${x}px`);
      el.style.setProperty('--spot-y', `${y}px`);
      rafRef.current = null;
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      onMouseMove={handleMouseMove}
      className="group/hero relative overflow-hidden border-b border-[#1E293B] pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle Architectural Dot/Line Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 subtle-grid-bg [mask-image:radial-gradient(ellipse_85%_75%_at_50%_22%,#000_32%,transparent_100%)]"
      />

      {/* Interactive Cursor-Tracking Radial Spotlight (Desktop) */}
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-500 lg:block lg:group-hover/hero:opacity-100"
      />

      {/* Ambient Floating Aurora Glow Orbs (Electric Cyan & Deep Indigo) */}
      <div
        aria-hidden="true"
        className="animate-aurora-a pointer-events-none absolute -top-28 left-1/4 h-[30rem] w-[30rem] rounded-full bg-[#06B6D4]/14 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-b pointer-events-none absolute top-12 right-1/4 h-[28rem] w-[28rem] rounded-full bg-[#4F46E5]/15 blur-[135px]"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-c pointer-events-none absolute -bottom-32 left-1/2 h-[22rem] w-[38rem] rounded-full bg-[#06B6D4]/10 blur-[130px]"
      />

      {/* Subtle Animated Data Beams Traveling Along the 56px Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_82%_76%_at_50%_35%,#000_25%,transparent_100%)]"
      >
        {/* Horizontal pulses aligned to 56px grid rows */}
        <span className="hero-beam-h beam-anim-ltr-1 top-[112px]" />
        <span className="hero-beam-h-indigo beam-anim-rtl-1 top-[280px]" />
        <span className="hero-beam-h beam-anim-ltr-2 top-[448px]" />

        {/* Vertical pulses aligned to 56px grid columns */}
        <span className="hero-beam-v beam-anim-ttb-1 left-[168px] hidden sm:block" />
        <span className="hero-beam-v-indigo beam-anim-ttb-2 left-[504px] hidden md:block" />
        <span className="hero-beam-v beam-anim-ttb-3 left-[896px] hidden lg:block" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center rounded-full border border-[#06B6D4]/30 bg-[#06B6D4]/[0.08] px-3.5 py-1.5 text-xs font-medium tracking-wide text-cyan-300">
              Next-Gen AI, Software &amp; Web Engineering Studio
            </div>

            <h1 className="mt-6 text-balance text-[clamp(2.2rem,4.1vw,3.55rem)] font-extrabold leading-[1.1] tracking-tight text-white">
              Building Intelligent Software &amp; High-Impact Web Platforms.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              MSKodex Labs partners with ambitious startups, businesses, and institutions to
              engineer fast, automated, and scalable digital solutions.
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBookConsultation}
                className="glow-cyan-btn inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-6 text-sm font-semibold text-[#090D16] transition-all duration-150 hover:bg-cyan-400 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16]"
              >
                <span>Get a Free Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#work"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-[#1E293B] bg-slate-900/60 px-6 text-sm font-semibold text-slate-100 transition-all duration-150 hover:border-slate-600 hover:bg-slate-800/70 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]/70"
              >
                Explore Live Projects
              </a>
            </div>

            {/* Compact Trust Badge */}
            <div className="mt-8 inline-flex flex-wrap items-center gap-2.5 border-t border-[#1E293B] pt-5 text-xs text-slate-300 sm:text-[13px]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#10B981]" aria-hidden="true" />
              <span>Trusted by Growing Businesses &amp; Startups</span>
              <span aria-hidden="true" className="text-slate-600">
                •
              </span>
              <span className="font-medium text-emerald-300">100% Custom Code</span>
            </div>
          </div>

          {/* Right Floating UI/Code Architecture Preview Card (Pure CSS/SVG) */}
          <div className="lg:col-span-6">
            <div className="glass-surface relative rounded-2xl border border-[#1E293B] shadow-[0_28px_90px_-24px_rgba(2,6,23,0.95)]">
              {/* Top Window Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E293B] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" aria-hidden="true" />
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    mskodex-architecture
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Architecture preview tabs"
                  className="inline-flex items-center rounded-lg border border-[#1E293B] bg-[#090D16]/90 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'architecture'}
                    onClick={() => setActiveTab('architecture')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === 'architecture'
                        ? 'bg-slate-800 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>System</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'code'}
                    onClick={() => setActiveTab('code')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === 'code'
                        ? 'bg-slate-800 text-cyan-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Code</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'performance'}
                    onClick={() => setActiveTab('performance')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      activeTab === 'performance'
                        ? 'bg-slate-800 text-emerald-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Metrics</span>
                  </button>
                </div>
              </div>

              {/* Panel Body */}
              <div className="min-h-[340px] p-5 sm:min-h-[360px] sm:p-6">
                {activeTab === 'architecture' && (
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-medium text-slate-200">
                        AI &amp; Full-Stack Delivery Pipeline
                      </span>
                      <span className="font-mono tabular-nums text-[#10B981]">
                        Scalable blueprint
                      </span>
                    </div>

                    <div className="relative overflow-hidden rounded-xl border border-[#1E293B] bg-[#090D16]/80 p-3">
                      <svg
                        viewBox="0 0 540 200"
                        className="h-auto w-full"
                        role="img"
                        aria-label="Architecture diagram showing web and WhatsApp inputs routed through AI orchestration into CRM and cloud database"
                      >
                        <defs>
                          <linearGradient id="obsidian-cyan-emerald" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.95" />
                            <stop offset="100%" stopColor="#10B981" stopOpacity="0.9" />
                          </linearGradient>
                          <linearGradient id="obsidian-emerald-line" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#10B981" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.65" />
                          </linearGradient>
                        </defs>

                        <path
                          d="M126 100 C156 100, 158 100, 188 100"
                          stroke="url(#obsidian-cyan-emerald)"
                          strokeWidth="2"
                          fill="none"
                        />
                        <path
                          d="M326 84 C362 84, 362 48, 396 48"
                          stroke="url(#obsidian-cyan-emerald)"
                          strokeWidth="2"
                          fill="none"
                        />
                        <path
                          d="M326 116 C362 116, 362 152, 396 152"
                          stroke="url(#obsidian-emerald-line)"
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray="4 4"
                        />

                        {/* Inbound */}
                        <rect
                          x="12"
                          y="64"
                          width="114"
                          height="72"
                          rx="10"
                          fill="#0F172A"
                          stroke="#1E293B"
                          strokeWidth="1.2"
                        />
                        <text x="26" y="92" fill="#94A3B8" fontSize="10" fontFamily="Inter, sans-serif">
                          Client Touchpoints
                        </text>
                        <text x="26" y="114" fill="#F1F5F9" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                          Web &amp; WhatsApp
                        </text>

                        {/* Core AI */}
                        <rect
                          x="188"
                          y="54"
                          width="138"
                          height="92"
                          rx="12"
                          fill="#0E1B2E"
                          stroke="#06B6D4"
                          strokeOpacity="0.7"
                          strokeWidth="1.4"
                        />
                        <text x="204" y="82" fill="#67E8F9" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
                          API &amp; AI Layer
                        </text>
                        <text x="204" y="104" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                          Smart Routing
                        </text>
                        <text x="204" y="126" fill="#94A3B8" fontSize="10" fontFamily="JetBrains Mono, monospace">
                          rag · webhooks · auth
                        </text>

                        {/* Output A */}
                        <rect
                          x="396"
                          y="18"
                          width="132"
                          height="60"
                          rx="10"
                          fill="#0F172A"
                          stroke="#10B981"
                          strokeOpacity="0.65"
                          strokeWidth="1.2"
                        />
                        <text x="410" y="42" fill="#6EE7B7" fontSize="10" fontFamily="Inter, sans-serif">
                          Conversion Flow
                        </text>
                        <text x="410" y="61" fill="#F1F5F9" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                          CRM &amp; Billing
                        </text>

                        {/* Output B */}
                        <rect
                          x="396"
                          y="122"
                          width="132"
                          height="60"
                          rx="10"
                          fill="#0F172A"
                          stroke="#1E293B"
                          strokeWidth="1.2"
                        />
                        <text x="410" y="146" fill="#94A3B8" fontSize="10" fontFamily="Inter, sans-serif">
                          Cloud Data
                        </text>
                        <text x="410" y="165" fill="#F1F5F9" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                          PostgreSQL + Edge
                        </text>
                      </svg>
                    </div>

                    <div className="grid grid-cols-3 gap-3 border-t border-[#1E293B] pt-4">
                      <div>
                        <div className="font-mono text-lg font-semibold tabular-nums text-white sm:text-xl">
                          2.4s
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">Median Response</div>
                      </div>
                      <div>
                        <div className="font-mono text-lg font-semibold tabular-nums text-[#06B6D4] sm:text-xl">
                          24/7
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">AI Automation</div>
                      </div>
                      <div>
                        <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] sm:text-xl">
                          Edge API
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">Global Speed</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'code' && (
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-mono text-slate-300">core/automationEngine.ts</span>
                      <span>TypeScript · Node.js</span>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-[#1E293B] bg-[#090D16]/90 p-4 font-mono text-[12px] leading-6 text-slate-300 sm:text-[12.5px]">
                      <pre className="whitespace-pre">
                        <code>
                          <span className="text-emerald-300">export async function</span>{' '}
                          <span className="text-cyan-300">processWorkflow</span>(input:{' '}
                          <span className="text-sky-300">ClientEvent</span>) {'{'}
                          {'\n'}
                          {'  '}<span className="text-emerald-300">const</span> docs ={' '}
                          <span className="text-emerald-300">await</span>{' '}
                          <span className="text-cyan-200">fetchContext</span>(input.message);
                          {'\n'}
                          {'  '}<span className="text-emerald-300">const</span> action ={' '}
                          <span className="text-emerald-300">await</span>{' '}
                          <span className="text-cyan-200">runAgent</span>({'{'}
                          {'\n'}
                          {'    '}channel: input.channel,
                          {'\n'}
                          {'    '}prompt: input.message,
                          {'\n'}
                          {'    '}knowledge: docs,
                          {'\n'}
                          {'  }'});
                          {'\n\n'}
                          {'  '}<span className="text-emerald-300">if</span> (action.qualified) {'{'}
                          {'\n'}
                          {'    '}<span className="text-emerald-300">await</span>{' '}
                          <span className="text-cyan-200">dispatchLead</span>(input.contact);
                          {'\n'}
                          {'  }'}
                          {'\n\n'}
                          {'  '}<span className="text-emerald-300">return</span> action.reply;
                          {'\n'}
                          {'}'}
                        </code>
                      </pre>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                        Strict TypeScript
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#06B6D4]" aria-hidden="true" />
                        Secure Webhooks
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                        Zero Bloat
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'performance' && (
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-medium text-slate-200">
                        Engineering Benchmark Targets
                      </span>
                      <span className="text-[#10B981]">Production Grade</span>
                    </div>

                    <div className="rounded-xl border border-[#1E293B] bg-[#090D16]/85 p-4">
                      <div className="mb-3 flex items-baseline justify-between">
                        <div>
                          <div className="text-xs text-slate-400">Automation Hours Reclaimed / Mo</div>
                          <div className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">
                            140+ hrs
                          </div>
                        </div>
                        <span className="text-xs font-medium text-[#10B981]">
                          Typical client lift
                        </span>
                      </div>

                      <svg
                        viewBox="0 0 460 120"
                        className="h-28 w-full"
                        role="img"
                        aria-label="Growth curve showing monthly operational efficiency gains"
                      >
                        <defs>
                          <linearGradient id="emerald-cyan-area" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
                            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
                          </linearGradient>
                          <linearGradient id="emerald-cyan-stroke" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#06B6D4" />
                            <stop offset="100%" stopColor="#10B981" />
                          </linearGradient>
                        </defs>
                        {[25, 60, 95].map((y) => (
                          <line key={y} x1="0" y1={y} x2="460" y2={y} stroke="#1E293B" strokeWidth="1" />
                        ))}
                        <path
                          d="M0 98 L65 88 L130 74 L195 62 L260 54 L325 36 L390 28 L460 14 L460 120 L0 120 Z"
                          fill="url(#emerald-cyan-area)"
                        />
                        <path
                          d="M0 98 L65 88 L130 74 L195 62 L260 54 L325 36 L390 28 L460 14"
                          fill="none"
                          stroke="url(#emerald-cyan-stroke)"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    <div className="grid grid-cols-3 gap-3 border-t border-[#1E293B] pt-4">
                      <div>
                        <div className="font-mono text-lg font-semibold tabular-nums text-white sm:text-xl">
                          95+
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">Web Vitals Goal</div>
                      </div>
                      <div>
                        <div className="font-mono text-lg font-semibold tabular-nums text-[#06B6D4] sm:text-xl">
                          &lt; 250ms
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">API Response</div>
                      </div>
                      <div>
                        <div className="font-mono text-lg font-semibold tabular-nums text-[#10B981] sm:text-xl">
                          100%
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">Custom Build</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
