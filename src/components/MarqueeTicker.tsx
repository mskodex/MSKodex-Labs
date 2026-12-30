import { MARQUEE_ITEMS } from '../data/siteData';

export default function MarqueeTicker() {
  const repeatedGroup = (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-10 sm:pr-10">
      {MARQUEE_ITEMS.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-8 text-sm font-medium tracking-wide text-slate-200 whitespace-nowrap sm:gap-10 sm:text-[15px]"
        >
          <span>{item}</span>
          <span
            aria-hidden="true"
            className="text-xs text-[#06B6D4] drop-shadow-[0_0_8px_rgba(6,182,212,0.85)]"
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-label="Core studio capabilities"
      className="marquee-container relative overflow-hidden border-b border-[#1E293B] bg-[#0B1120]/70 py-4"
    >
      {/* Side edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#090D16] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#090D16] to-transparent sm:w-28"
      />

      <div className="marquee-track">
        {repeatedGroup}
        <div aria-hidden="true" className="flex shrink-0">
          {repeatedGroup}
        </div>
      </div>
    </div>
  );
}
