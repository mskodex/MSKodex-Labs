import { useState } from 'react';
import { ChevronDown, Mail, MessageCircle, Copy, Check, Clock } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/siteData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage,
  )}`;

  const handleCopyEmail = async (address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedEmail(address);
      window.setTimeout(() => setCopiedEmail(null), 2200);
    } catch {
      setCopiedEmail(null);
    }
  };

  return (
    <section
      id="faq"
      className="relative border-b border-[#1E293B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Direct Call Box */}
          <div className="lg:col-span-5">
            <div className="glass-surface rounded-2xl border border-[#1E293B] p-7 sm:p-8">
              <p className="text-sm font-medium text-[#10B981]">Direct Consultation</p>
              <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Have a Project in Mind?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Skip long email threads. Reach out directly on WhatsApp or email to discuss scope,
                feasibility, and estimated delivery timeline.
              </p>

              {/* Response Guarantee */}
              <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#10B981]/30 bg-[#10B981]/10 px-3 py-2 text-xs font-medium text-emerald-300">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.responseGuarantee}</span>
              </div>

              {/* Direct WhatsApp Button */}
              <div className="mt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-[#10B981] px-5 text-sm font-semibold text-[#090D16] transition-colors hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
                >
                  <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Business Email Row */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#1E293B] bg-[#090D16]/85 p-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#06B6D4]/25 bg-[#06B6D4]/10 text-[#06B6D4]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-400">Email</div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="block truncate text-sm font-medium text-white hover:text-[#06B6D4]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyEmail(SITE_CONFIG.email)}
                  aria-label={
                    copiedEmail === SITE_CONFIG.email
                      ? 'Email copied'
                      : `Copy ${SITE_CONFIG.email}`
                  }
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-md border border-[#1E293B] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  {copiedEmail === SITE_CONFIG.email ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Expandable FAQ Accordion */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#06B6D4]">FAQ</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Frequently Asked Questions
            </h3>

            <div className="mt-7 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`glass-surface rounded-xl border transition-colors ${
                      isOpen ? 'border-[#06B6D4]/45' : 'border-[#1E293B] hover:border-slate-600'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? '' : item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-xl"
                    >
                      <span className="text-sm font-semibold text-white sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#06B6D4] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`panel-${item.id}`}
                        className="border-t border-[#1E293B] px-5 pt-3.5 pb-5 text-sm leading-relaxed text-slate-300"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
