import { useEffect, useState } from 'react';
import {
  X,
  ArrowRight,
  Monitor,
  Smartphone,
  ShoppingBasket,
  MessageCircle,
  Search,
  ShoppingBag,
  Clock,
  Check,
  Calendar,
  MapPin,
  Stethoscope,
  FlaskConical,
  Armchair,
  Ruler,
  BookOpen,
  Wifi,
  ShieldCheck,
  Sparkles,
  Plus,
  Minus,
} from 'lucide-react';
import type { ProjectItem } from '../data/siteData';

interface TemplatePreviewModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onBuildSimilar: (project: ProjectItem) => void;
}

function FreshoPreview({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [filter, setFilter] = useState<'All' | 'Vegetables' | 'Fruits' | 'Greens'>('All');
  const [cart, setCart] = useState<Record<string, number>>({ tomatoes: 1, apples: 1 });

  const items = [
    { id: 'tomatoes', name: 'Farm Tomatoes', cat: 'Vegetables', unit: '1 kg', price: 38, note: 'Fresh pick' },
    { id: 'potatoes', name: 'New Potatoes', cat: 'Vegetables', unit: '1 kg', price: 28, note: 'Daily staple' },
    { id: 'spinach', name: 'Organic Spinach', cat: 'Greens', unit: '250 g', price: 20, note: 'Morning cut' },
    { id: 'coriander', name: 'Fresh Coriander', cat: 'Greens', unit: '1 bunch', price: 12, note: 'Aromatic' },
    { id: 'apples', name: 'Shimla Apples', cat: 'Fruits', unit: '1 kg', price: 145, note: 'Sweet & crisp' },
    { id: 'bananas', name: 'Robusta Bananas', cat: 'Fruits', unit: '1 dozen', price: 54, note: 'Naturally ripe' },
  ];

  const visible = filter === 'All' ? items : items.filter((i) => i.cat === filter);
  const totalItems = Object.values(cart).reduce((sum, q) => sum + q, 0);
  const totalAmount = items.reduce((sum, i) => sum + (cart[i.id] ?? 0) * i.price, 0);

  const adjust = (id: string, delta: number) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] ?? 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="min-h-full bg-[#F4FBF6] text-[#112A1B]">
      {/* Slim announcement */}
      <div className="bg-[#14532D] px-4 py-1.5 text-center text-[11px] font-medium text-emerald-50">
        Same-day morning delivery on fresh produce orders placed before 11:00 AM
      </div>

      {/* Store Navbar */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-emerald-900/10 bg-white/95 px-5 py-3.5 backdrop-blur-sm">
        <div className="flex items-center gap-2 font-bold text-[#14532D]">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#15803D] text-white">
            <ShoppingBasket className="h-4 w-4" />
          </span>
          <span className="text-base tracking-tight">Fresho</span>
        </div>
        {!isMobile && (
          <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
            <span>Daily Rates</span>
            <span>Vegetables</span>
            <span>Fruits</span>
            <span>Delivery Areas</span>
          </div>
        )}
        <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#15803D] px-3 py-1.5 text-xs font-semibold text-white">
          <MessageCircle className="h-3.5 w-3.5" />
          <span className="tabular-nums">
            {totalItems} · ₹{totalAmount}
          </span>
        </div>
      </div>

      {/* Hero Banner */}
      <div className={`grid gap-6 px-5 py-7 sm:px-7 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
        <div className={isMobile ? '' : 'md:col-span-6'}>
          <p className="text-xs font-semibold text-[#15803D]">Daily Mandi Rate List · Direct WhatsApp Order</p>
          <h4 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-[#0F291A] sm:text-3xl">
            Farm-fresh vegetables &amp; fruits at your doorstep.
          </h4>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            Updated every morning at 6:30 AM. Pick your items below and send your list directly on WhatsApp—no app download needed.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#15803D] px-4 py-2 text-xs font-semibold text-white">
              Order on WhatsApp
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-900/15 bg-white px-4 py-2 text-xs font-semibold text-[#14532D]">
              View Rate Sheet
            </span>
          </div>
        </div>
        <div className={isMobile ? '' : 'md:col-span-6'}>
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-emerald-900/10 bg-white shadow-sm">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Interactive Rate List */}
      <div className="border-t border-emerald-900/10 bg-white px-5 py-6 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h5 className="text-sm font-bold text-[#0F291A]">Today&apos;s Fresh Rate List</h5>
            <p className="text-[11px] text-slate-500">Try adding items to see live WhatsApp total</p>
          </div>
          <div className="flex flex-wrap gap-1 rounded-lg bg-[#F0FDF4] p-1">
            {(['All', 'Vegetables', 'Fruits', 'Greens'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-[#15803D] text-white'
                    : 'text-[#166534] hover:bg-emerald-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {visible.map((item) => {
            const qty = cart[item.id] ?? 0;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-emerald-900/10 bg-[#FAFEFB] p-3.5"
              >
                <div className="min-w-0">
                  <div className="text-[10px] font-medium text-emerald-700">
                    {item.cat} · {item.note}
                  </div>
                  <div className="truncate text-sm font-semibold text-[#0F291A]">{item.name}</div>
                  <div className="mt-0.5 text-xs font-semibold tabular-nums text-slate-700">
                    ₹{item.price} <span className="font-normal text-slate-500">/ {item.unit}</span>
                  </div>
                </div>

                {qty === 0 ? (
                  <button
                    type="button"
                    onClick={() => adjust(item.id, 1)}
                    className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-[#15803D]/30 bg-white px-2.5 text-xs font-semibold text-[#15803D] hover:bg-emerald-50 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </button>
                ) : (
                  <div className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-[#15803D] px-1 text-white">
                    <button
                      type="button"
                      onClick={() => adjust(item.id, -1)}
                      aria-label={`Remove one ${item.name}`}
                      className="inline-flex h-6 w-6 items-center justify-center rounded hover:bg-white/15 cursor-pointer"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="min-w-[16px] text-center text-xs font-semibold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => adjust(item.id, 1)}
                      aria-label={`Add one ${item.name}`}
                      className="inline-flex h-6 w-6 items-center justify-center rounded hover:bg-white/15 cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SmartMartPreview({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | 'Staples' | 'Dairy & Bakery' | 'Produce'>('All');
  const [slot, setSlot] = useState('Today, 5–7 PM');
  const [bagCount, setBagCount] = useState(2);

  const products = [
    { id: 'atta', name: 'Whole Wheat Atta (5 kg)', cat: 'Staples', price: 245, oldPrice: 280 },
    { id: 'rice', name: 'Aged Basmati Rice (1 kg)', cat: 'Staples', price: 118, oldPrice: 140 },
    { id: 'milk', name: 'Fresh Toned Milk (1 L)', cat: 'Dairy & Bakery', price: 56, oldPrice: 60 },
    { id: 'bread', name: 'Multigrain Loaf', cat: 'Dairy & Bakery', price: 48, oldPrice: 55 },
    { id: 'orange', name: 'Nagpur Oranges (1 kg)', cat: 'Produce', price: 89, oldPrice: 110 },
    { id: 'oil', name: 'Cold-Pressed Mustard Oil', cat: 'Staples', price: 195, oldPrice: 225 },
  ];

  const filtered = products.filter((p) => {
    const matchCat = category === 'All' || p.cat === category;
    const matchQuery = !query.trim() || p.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="min-h-full bg-[#F8FAFC] text-slate-900">
      <div className="bg-[#92400E] px-4 py-1.5 text-center text-[11px] font-medium text-amber-50">
        Weekend Grocery Offer: Free doorstep delivery on carts above ₹499 · Local 2-hour slots
      </div>

      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-5 py-3">
        <div className="flex items-center gap-2 font-bold text-[#065F46]">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#047857] text-white">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <span className="text-base tracking-tight">SmartMart</span>
        </div>

        <div className="relative flex-1 min-w-[160px] max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search milk, rice, atta..."
            aria-label="Search sample groceries"
            className="h-8 w-full rounded-lg border border-slate-200 bg-slate-50 pr-3 pl-8 text-xs text-slate-800 placeholder-slate-400 focus:border-[#047857] focus:outline-none"
          />
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#047857] px-3 py-1.5 text-xs font-semibold text-white">
          <ShoppingBag className="h-3.5 w-3.5" />
          <span className="tabular-nums">Bag ({bagCount})</span>
        </div>
      </div>

      {/* Hero Split */}
      <div className="px-5 py-6 sm:px-7">
        <div className={`grid gap-5 overflow-hidden rounded-2xl border border-emerald-900/10 bg-[#ECFDF5] p-5 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
          <div className={isMobile ? '' : 'md:col-span-6'}>
            <p className="text-xs font-semibold text-[#047857]">Neighborhood Supermarket Online</p>
            <h4 className="mt-1.5 text-2xl font-bold leading-tight text-slate-900">
              Everyday groceries delivered in your chosen slot.
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Browse 1,000+ essentials across staples, bakery, dairy, and fresh produce.
            </p>
            <div className="mt-4">
              <div className="text-[11px] font-semibold text-slate-700">Preferred Delivery Slot:</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {['Today, 5–7 PM', 'Tomorrow, 8–10 AM', 'Tomorrow, 11–1 PM'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                      slot === s
                        ? 'border-[#047857] bg-[#047857] text-white'
                        : 'border-emerald-900/15 bg-white text-slate-700 hover:bg-emerald-50'
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className={isMobile ? '' : 'md:col-span-6'}>
            <div className="aspect-[16/9] overflow-hidden rounded-xl bg-white shadow-sm">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Category filter & products */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <h5 className="text-sm font-bold text-slate-900">Bestselling Essentials</h5>
          <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
            {(['All', 'Staples', 'Dairy & Bakery', 'Produce'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                  category === cat ? 'bg-white text-[#047857] shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className={`mt-4 grid gap-3 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {filtered.length === 0 ? (
            <div className="col-span-full rounded-xl border border-dashed border-slate-300 bg-white py-6 text-center text-xs text-slate-500">
              No matching groceries for &ldquo;{query}&rdquo;. Clear the search to browse all items.
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <div className="text-[10px] font-medium text-emerald-700">{item.cat}</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">{item.name}</div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="tabular-nums">
                    <span className="text-sm font-bold text-slate-900">₹{item.price}</span>{' '}
                    <span className="text-[11px] text-slate-400 line-through">₹{item.oldPrice}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBagCount((c) => c + 1)}
                    className="rounded-lg bg-[#047857] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#065F46] cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function MediCarePreview({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [selectedDoctor, setSelectedDoctor] = useState('Dr. Ananya Verma');
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM');
  const [booked, setBooked] = useState(false);

  const doctors = [
    { name: 'Dr. Ananya Verma', spec: 'General Physician', exp: '12 yrs exp', opd: '9:30 AM – 2:00 PM' },
    { name: 'Dr. Rajiv Nair', spec: 'Cardiology Specialist', exp: '15 yrs exp', opd: '11:00 AM – 4:30 PM' },
    { name: 'Dr. Meera Kulkarni', spec: 'Pediatrics & Care', exp: '9 yrs exp', opd: '4:00 PM – 8:00 PM' },
  ];

  const labTests = [
    { name: 'Complete Blood Count (CBC)', time: 'Same-day report', price: '₹350' },
    { name: 'Full Body Preventive Panel', time: '24-hour report', price: '₹1,499' },
    { name: 'HbA1c & Diabetes Screen', time: 'Same-day report', price: '₹480' },
    { name: 'Thyroid Profile (T3, T4, TSH)', time: '24-hour report', price: '₹550' },
  ];

  return (
    <div className="min-h-full bg-[#F4FBFB] text-slate-900">
      {/* Clinic Navbar */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-teal-900/10 bg-white px-5 py-3.5">
        <div className="flex items-center gap-2 font-bold text-[#0F766E]">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E] text-white">
            <Stethoscope className="h-4 w-4" />
          </span>
          <span className="text-base tracking-tight">MediCare Clinic</span>
        </div>
        {!isMobile && (
          <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
            <span>Specialists</span>
            <span>OPD Timings</span>
            <span>Lab Tests</span>
            <span>Location</span>
          </div>
        )}
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F766E] px-3 py-1.5 text-xs font-semibold text-white">
          <Calendar className="h-3.5 w-3.5" />
          Book OPD
        </span>
      </div>

      {/* Hero */}
      <div className={`grid gap-6 bg-white px-5 py-7 sm:px-7 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
        <div className={isMobile ? '' : 'md:col-span-6'}>
          <p className="text-xs font-semibold text-[#0F766E]">Trusted Multispecialty Clinic &amp; Diagnostics</p>
          <h4 className="mt-2 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
            Compassionate healthcare with instant online booking.
          </h4>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            Check live OPD timings, browse specialist doctors, book diagnostic lab panels, and confirm your visit in seconds.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] font-medium text-slate-600">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#0F766E]" />
              Mon–Sat · 9 AM – 8 PM
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#0F766E]" />
              Central Medical Plaza
            </span>
          </div>
        </div>
        <div className={isMobile ? '' : 'md:col-span-6'}>
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-teal-900/10">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Specialists & Interactive Slot */}
      <div className={`grid gap-6 px-5 py-6 sm:px-7 ${isMobile ? 'grid-cols-1' : 'lg:grid-cols-12'}`}>
        <div className={isMobile ? '' : 'lg:col-span-7'}>
          <h5 className="text-sm font-bold text-slate-900">Our Specialists &amp; OPD Schedule</h5>
          <div className="mt-3 space-y-2.5">
            {doctors.map((doc) => {
              const active = selectedDoctor === doc.name;
              return (
                <button
                  key={doc.name}
                  type="button"
                  onClick={() => {
                    setSelectedDoctor(doc.name);
                    setBooked(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0F766E] bg-white shadow-sm'
                      : 'border-teal-900/10 bg-white/70 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{doc.name}</div>
                    <div className="text-xs text-[#0F766E]">
                      {doc.spec} · {doc.exp}
                    </div>
                  </div>
                  <div className="text-right text-[11px] font-medium tabular-nums text-slate-600">
                    {doc.opd}
                  </div>
                </button>
              );
            })}
          </div>

          <h5 className="mt-6 flex items-center gap-1.5 text-sm font-bold text-slate-900">
            <FlaskConical className="h-4 w-4 text-[#0F766E]" />
            Popular Diagnostic Lab Tests
          </h5>
          <div className="mt-3 divide-y divide-slate-200/80 rounded-xl border border-teal-900/10 bg-white">
            {labTests.map((test) => (
              <div key={test.name} className="flex items-center justify-between px-4 py-2.5 text-xs">
                <div>
                  <div className="font-semibold text-slate-800">{test.name}</div>
                  <div className="text-[11px] text-slate-500">{test.time}</div>
                </div>
                <span className="font-semibold tabular-nums text-[#0F766E]">{test.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={isMobile ? '' : 'lg:col-span-5'}>
          <div className="rounded-xl border border-teal-900/15 bg-white p-5 shadow-sm">
            <div className="text-xs font-semibold text-[#0F766E]">Quick Appointment Preview</div>
            <div className="mt-1 text-base font-bold text-slate-900">{selectedDoctor}</div>
            <p className="mt-1 text-xs text-slate-500">Pick an available OPD slot to test booking flow:</p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {['09:30 AM', '10:30 AM', '12:00 PM', '05:00 PM'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(t);
                    setBooked(false);
                  }}
                  className={`rounded-lg border py-2 text-xs font-semibold tabular-nums cursor-pointer ${
                    selectedSlot === t
                      ? 'border-[#0F766E] bg-[#0F766E] text-white'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-teal-400'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setBooked(true)}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0F766E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#115E59] cursor-pointer"
            >
              {booked ? (
                <>
                  <Check className="h-4 w-4" />
                  Slot Held: {selectedSlot} (Demo Preview)
                </>
              ) : (
                `Confirm ${selectedSlot} Slot`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function WoodCraftPreview({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [room, setRoom] = useState<'All' | 'Sofa' | 'Bed' | 'Office'>('All');
  const [quotedId, setQuotedId] = useState<string | null>(null);

  const pieces = [
    { id: 'sofa1', name: 'Verona Teak 3-Seater Sofa', room: 'Sofa', dim: '220 × 92 × 78 cm', finish: 'Natural Oak · Cream Linen', price: '₹42,500' },
    { id: 'sofa2', name: 'Kyoto Low Lounge Chair', room: 'Sofa', dim: '76 × 80 × 74 cm', finish: 'Smoked Walnut · Bouclé', price: '₹16,800' },
    { id: 'bed1', name: 'Solis Queen Platform Bed', room: 'Bed', dim: '165 × 210 × 95 cm', finish: 'Solid Sheesham · Matte Oil', price: '₹36,900' },
    { id: 'bed2', name: 'Nordic Bedside Table Pair', room: 'Bed', dim: '48 × 40 × 52 cm', finish: 'Warm Honey Ash', price: '₹11,400' },
    { id: 'off1', name: 'Studio Executive Desk', room: 'Office', dim: '150 × 70 × 75 cm', finish: 'Walnut Veneer · Steel Frame', price: '₹22,900' },
    { id: 'off2', name: 'Archivist Bookshelf Unit', room: 'Office', dim: '100 × 35 × 185 cm', finish: 'Natural Teak Finish', price: '₹18,500' },
  ];

  const visible = room === 'All' ? pieces : pieces.filter((p) => p.room === room);

  return (
    <div className="min-h-full bg-[#FAF6F0] text-[#29211B]">
      {/* Showroom Navbar */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-amber-950/10 bg-[#FAF6F0]/95 px-5 py-3.5 backdrop-blur-sm">
        <div className="flex items-center gap-2 font-bold text-[#78350F]">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#78350F] text-amber-50">
            <Armchair className="h-4 w-4" />
          </span>
          <span className="text-base tracking-tight">WoodCraft</span>
        </div>
        {!isMobile && (
          <div className="flex items-center gap-5 text-xs font-medium text-stone-600">
            <span>Living Room</span>
            <span>Bedroom</span>
            <span>Office</span>
            <span>Custom Orders</span>
          </div>
        )}
        <span className="rounded-lg border border-[#78350F]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#78350F]">
          Showroom Visit
        </span>
      </div>

      {/* Hero Banner */}
      <div className="px-5 pt-6 sm:px-7">
        <div className="relative overflow-hidden rounded-2xl border border-amber-950/10">
          <div className={`w-full ${isMobile ? 'aspect-[4/3]' : 'aspect-[21/9]'}`}>
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C140E]/85 via-[#1C140E]/35 to-transparent" />
          <div className="absolute right-6 bottom-5 left-6 max-w-lg text-white">
            <p className="text-[11px] font-medium text-amber-200">Handcrafted Solid Wood Showroom</p>
            <h4 className="mt-1 text-2xl font-bold leading-tight sm:text-3xl">
              Timeless furniture shaped for modern homes.
            </h4>
          </div>
        </div>
      </div>

      {/* Room Filter Gallery */}
      <div className="px-5 py-6 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h5 className="text-sm font-bold text-[#29211B]">Room-Wise Collection</h5>
            <p className="text-[11px] text-stone-500">Filter by room and view exact piece dimensions</p>
          </div>
          <div className="flex flex-wrap gap-1 rounded-lg bg-[#EFE7DB] p-1">
            {(['All', 'Sofa', 'Bed', 'Office'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoom(r)}
                className={`rounded-md px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                  room === r ? 'bg-[#78350F] text-amber-50' : 'text-stone-700 hover:bg-white/60'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className={`mt-4 grid gap-3.5 ${isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
          {visible.map((piece) => {
            const quoted = quotedId === piece.id;
            return (
              <div
                key={piece.id}
                className="flex flex-col justify-between rounded-xl border border-amber-950/10 bg-white p-4"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold text-[#92400E]">
                    <span>{piece.room} Collection</span>
                    <span className="tabular-nums text-stone-500">{piece.price}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#29211B]">{piece.name}</div>
                  <div className="mt-1.5 text-[11px] text-stone-600">{piece.finish}</div>
                  <div className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-stone-500">
                    <Ruler className="h-3 w-3 text-[#92400E]" />
                    {piece.dim}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setQuotedId(piece.id)}
                  className={`mt-4 w-full rounded-lg border py-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                    quoted
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                      : 'border-[#78350F]/30 bg-[#FAF6F0] text-[#78350F] hover:bg-[#78350F] hover:text-white'
                  }`}
                >
                  {quoted ? 'Custom Quote Requested (Demo)' : 'Request Custom Quote'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function StudyHubPreview({ project, isMobile }: { project: ProjectItem; isMobile: boolean }) {
  const [shift, setShift] = useState('Full Day (6 AM – 11 PM)');
  const [selectedSeat, setSelectedSeat] = useState<string>('B2');
  const [submitted, setSubmitted] = useState(false);

  const shifts = [
    { label: 'Morning (6 AM – 12 PM)', fee: '₹650 / mo' },
    { label: 'Afternoon (12 PM – 6 PM)', fee: '₹650 / mo' },
    { label: 'Evening (6 PM – 11 PM)', fee: '₹600 / mo' },
    { label: 'Full Day (6 AM – 11 PM)', fee: '₹1,200 / mo' },
  ];

  const occupied = new Set(['A1', 'A3', 'A5', 'B1', 'B4', 'C2', 'C3', 'C6']);
  const seats = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6'];

  return (
    <div className="min-h-full bg-[#F5F7FF] text-slate-900">
      {/* Library Navbar */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-indigo-950/10 bg-white px-5 py-3.5">
        <div className="flex items-center gap-2 font-bold text-[#3730A3]">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#4338CA] text-white">
            <BookOpen className="h-4 w-4" />
          </span>
          <span className="text-base tracking-tight">StudyHub Library</span>
        </div>
        {!isMobile && (
          <div className="flex items-center gap-5 text-xs font-medium text-slate-600">
            <span>Seat Status</span>
            <span>Shift Timings</span>
            <span>Fee Plans</span>
            <span>Amenities</span>
          </div>
        )}
        <span className="rounded-lg bg-[#4338CA] px-3 py-1.5 text-xs font-semibold text-white">
          Reserve Seat
        </span>
      </div>

      {/* Hero */}
      <div className={`grid gap-6 bg-[#1E1B4B] px-5 py-7 text-white sm:px-7 ${isMobile ? 'grid-cols-1' : 'md:grid-cols-12 md:items-center'}`}>
        <div className={isMobile ? '' : 'md:col-span-6'}>
          <p className="text-xs font-medium text-indigo-300">AC Self-Study Reading Room &amp; Digital Library</p>
          <h4 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            Quiet desks, high-speed Wi-Fi, and live seat availability.
          </h4>
          <p className="mt-2.5 text-xs leading-relaxed text-indigo-100/85 sm:text-sm">
            Designed for UPSC, JEE, NEET, and university scholars. Check open desks by shift and register online in under a minute.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-indigo-200">
            <span className="inline-flex items-center gap-1">
              <Wifi className="h-3.5 w-3.5" /> 300 Mbps Fiber
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5" /> CCTV &amp; Locker
            </span>
          </div>
        </div>
        <div className={isMobile ? '' : 'md:col-span-6'}>
          <div className="aspect-[16/10] overflow-hidden rounded-xl border border-indigo-400/25">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Interactive Seat Grid & Shift Fee Plans */}
      <div className={`grid gap-6 px-5 py-6 sm:px-7 ${isMobile ? 'grid-cols-1' : 'lg:grid-cols-12'}`}>
        <div className={isMobile ? '' : 'lg:col-span-7'}>
          <div className="rounded-xl border border-indigo-950/10 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h5 className="text-sm font-bold text-slate-900">Live Desk Availability Map</h5>
              <div className="flex items-center gap-3 text-[10px] font-medium text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded bg-indigo-100 border border-indigo-300" /> Available
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded bg-slate-200" /> Filled
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded bg-[#4338CA]" /> Selected
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-6 gap-2">
              {seats.map((seat) => {
                const isOccupied = occupied.has(seat);
                const isSelected = selectedSeat === seat;
                return (
                  <button
                    key={seat}
                    type="button"
                    disabled={isOccupied}
                    onClick={() => {
                      setSelectedSeat(seat);
                      setSubmitted(false);
                    }}
                    className={`rounded-lg py-2.5 font-mono text-xs font-semibold transition-colors ${
                      isOccupied
                        ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                        : isSelected
                          ? 'bg-[#4338CA] text-white cursor-pointer'
                          : 'border border-indigo-200 bg-indigo-50 text-[#3730A3] hover:bg-indigo-100 cursor-pointer'
                    }`}
                  >
                    {seat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={isMobile ? '' : 'lg:col-span-5'}>
          <div className="rounded-xl border border-indigo-950/10 bg-white p-5">
            <h5 className="text-sm font-bold text-slate-900">Select Shift &amp; Fee Plan</h5>
            <div className="mt-3 space-y-2">
              {shifts.map((s) => {
                const active = shift === s.label;
                return (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setShift(s.label);
                      setSubmitted(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs cursor-pointer ${
                      active
                        ? 'border-[#4338CA] bg-indigo-50 font-semibold text-[#312E81]'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span>{s.label}</span>
                    <span className="tabular-nums font-bold">{s.fee}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#4338CA] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#3730A3] cursor-pointer"
            >
              {submitted ? (
                <>
                  <Check className="h-4 w-4" />
                  Seat {selectedSeat} Reserved (Demo Preview)
                </>
              ) : (
                `Hold Seat ${selectedSeat} · Continue`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TemplatePreviewModal({
  project,
  onClose,
  onBuildSimilar,
}: TemplatePreviewModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setViewport('desktop');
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

  if (!project || !project.templateKey) return null;

  const isMobile = viewport === 'mobile';

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-2.5 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="template-preview-title"
    >
      <div
        className="absolute inset-0 bg-[#04070D]/90 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0B101C] shadow-2xl">
        {/* Top Browser / Preview Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E293B] bg-[#070B13] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="min-w-0 truncate rounded-md border border-[#1E293B] bg-[#090D16] px-3 py-1 font-mono text-[11px] text-slate-300">
              {project.displayUrl}
            </div>
            <span className="hidden shrink-0 items-center rounded border border-amber-400/35 bg-gradient-to-r from-amber-500/15 to-[#06B6D4]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-amber-200 md:inline-flex">
              DEMO TEMPLATE
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Viewport toggle */}
            <div
              className="hidden items-center gap-0.5 rounded-lg border border-[#1E293B] bg-[#090D16] p-0.5 sm:flex"
              role="group"
              aria-label="Preview viewport size"
            >
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  !isMobile ? 'bg-[#06B6D4] text-[#090D16]' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                Desktop
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                  isMobile ? 'bg-[#06B6D4] text-[#090D16]' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                Mobile
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close template preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E293B] bg-[#090D16] text-slate-300 transition-colors hover:border-slate-500 hover:text-white cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Scrollable Interactive Mockup Stage */}
        <div className="flex-1 overflow-y-auto bg-[#0D1322] p-3 sm:p-5">
          <div
            className={`mx-auto overflow-hidden rounded-xl border border-slate-700/60 bg-white shadow-2xl transition-all duration-200 ${
              isMobile ? 'max-w-[390px]' : 'w-full'
            }`}
          >
            {project.templateKey === 'fresho' && <FreshoPreview project={project} isMobile={isMobile} />}
            {project.templateKey === 'smartmart' && <SmartMartPreview project={project} isMobile={isMobile} />}
            {project.templateKey === 'medicare' && <MediCarePreview project={project} isMobile={isMobile} />}
            {project.templateKey === 'woodcraft' && <WoodCraftPreview project={project} isMobile={isMobile} />}
            {project.templateKey === 'studyhub' && <StudyHubPreview project={project} isMobile={isMobile} />}
          </div>
        </div>

        {/* Persistent Modal Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E293B] bg-[#070B13] px-4 py-3.5 sm:px-6">
          <div className="min-w-0">
            <h3
              id="template-preview-title"
              className="truncate text-sm font-bold text-white sm:text-base"
            >
              {project.title}
            </h3>
            <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Sparkles className="h-3 w-3 text-[#06B6D4]" aria-hidden="true" />
              <span>Interactive mockup preview · Customizable colors, branding, domain &amp; content</span>
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-lg border border-[#1E293B] px-4 text-xs font-semibold text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBuildSimilar(project)}
              className="glow-cyan-btn inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#06B6D4] px-4 text-xs font-semibold text-[#090D16] transition-colors hover:bg-cyan-400 whitespace-nowrap cursor-pointer sm:px-5 sm:text-sm"
            >
              <span>Build Similar Site for My Business</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
