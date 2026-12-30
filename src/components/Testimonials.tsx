import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative border-b border-[#1E293B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#06B6D4]">Client Feedback</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Trusted by Founders &amp; Growing Teams
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Feedback from startups, retail directors, and operations leads who partnered with
            MSKodex Labs to ship reliable digital products.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="glass-surface flex flex-col justify-between rounded-2xl border border-[#1E293B] p-6 transition-colors duration-200 hover:border-[#06B6D4]/40 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#10B981] text-[#10B981]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <span className="rounded-md border border-[#1E293B] bg-[#090D16]/80 px-2 py-0.5 text-[11px] font-medium text-cyan-300">
                    {item.category}
                  </span>
                </div>

                <blockquote className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#1E293B] pt-4">
                <div className="text-sm font-semibold text-white">{item.authorLabel}</div>
                <div className="mt-0.5 text-xs text-slate-400">{item.authorRole}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
