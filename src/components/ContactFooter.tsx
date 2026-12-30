import { useEffect, useState, type FormEvent } from 'react';
import {
  Send,
  AlertCircle,
  CheckCircle2,
  Globe,
  MessageCircle,
  Loader2,
  Mail,
} from 'lucide-react';
import { NAV_LINKS, SERVICE_OPTIONS, SITE_CONFIG } from '../data/siteData';
import { BrandMark } from './Navbar';

interface ContactFooterProps {
  selectedService: string;
  onSelectedServiceChange: (value: string) => void;
  briefPreset?: string;
  briefPresetVersion?: number;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  brief?: string;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function isValidPhone(value: string): boolean {
  const digits = value.trim().replace(/[\s\-+()]/g, '');
  return /^\d{7,15}$/.test(digits);
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function ContactFooter({
  selectedService,
  onSelectedServiceChange,
  briefPreset,
  briefPresetVersion,
}: ContactFooterProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    service: string;
    email: string;
    mailtoHref: string;
  } | null>(null);

  useEffect(() => {
    if (selectedService && errors.service) {
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [selectedService, errors.service]);

  useEffect(() => {
    if (briefPreset && briefPresetVersion) {
      setSubmitted(false);
      setSubmitError(null);
      setBrief(briefPreset);
      setErrors((prev) => ({ ...prev, brief: undefined, service: undefined }));
    }
  }, [briefPreset, briefPresetVersion]);

  const buildMailtoHref = (payload: {
    name: string;
    phone: string;
    email: string;
    service: string;
    brief: string;
  }) => {
    const subject = `New Project Inquiry: ${payload.service} — ${payload.name}`;
    const body = [
      `Name: ${payload.name}`,
      `Phone / WhatsApp: ${payload.phone}`,
      `Email: ${payload.email}`,
      `Service Category: ${payload.service}`,
      '',
      'Project Brief:',
      payload.brief,
    ].join('\n');
    return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!isValidPhone(trimmedPhone)) {
      nextErrors.phone = 'Enter a valid phone or WhatsApp number.';
    }
    if (!isValidEmail(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!selectedService) {
      nextErrors.service = 'Please select a service category.';
    }
    if (trimmedBrief.length < 12) {
      nextErrors.brief = 'Share a brief overview of your project (at least 12 characters).';
    }

    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) return;

    // Silent honeypot check for spam bots
    if (honeypot.trim().length > 0) return;

    const payload = {
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      service: selectedService,
      brief: trimmedBrief,
    };
    const mailtoHref = buildMailtoHref(payload);

    setIsSubmitting(true);

    try {
      await fetch(SITE_CONFIG.inquiryEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          service: payload.service,
          message: payload.brief,
        }),
      });

      setSubmittedSummary({
        name: payload.name,
        service: payload.service,
        email: payload.email,
        mailtoHref,
      });
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setBrief('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Network error while sending inquiry. Please use the direct email option below.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmittedSummary(null);
    setSubmitError(null);
    setErrors({});
  };

  const fallbackMailtoHref = buildMailtoHref({
    name: name.trim() || 'Website Visitor',
    phone: phone.trim() || 'Not provided',
    email: email.trim() || 'Not provided',
    service: selectedService || 'General Inquiry',
    brief: brief.trim() || 'Hi MSKodex Labs, I would like to discuss a project.',
  });

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage,
  )}`;

  const currentYear = new Date().getFullYear();

  return (
    <>
      <section
        id="contact"
        className="relative bg-[#0B101C]/70 py-20 sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-[#06B6D4]/10 blur-[130px]"
        />

        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-[#06B6D4]">Contact &amp; Project Inquiry</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Start Your Project With MSKodex Labs
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Share your requirements below and we&apos;ll follow up with an engineering plan,
              timeline estimate, and transparent quote.
            </p>
          </div>

          <div className="glass-surface mt-10 rounded-2xl border border-[#1E293B] p-6 sm:p-8 lg:p-10">
            {submitted ? (
              <div className="py-8 text-center sm:py-10">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#10B981]/35 bg-[#10B981]/12 text-[#10B981]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-white">
                  Inquiry Sent Successfully
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                  Thank you{submittedSummary?.name ? `, ${submittedSummary.name}` : ''}. Your brief
                  for{' '}
                  <span className="font-medium text-cyan-300">
                    {submittedSummary?.service || 'your project'}
                  </span>{' '}
                  has been received. We&apos;ll follow up with you shortly.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-[#1E293B] bg-slate-900/70 px-5 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-800 cursor-pointer"
                  >
                    Submit Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  name="_honey"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="e.g. Aarav Sharma"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className={`h-11 w-full rounded-lg border bg-[#090D16]/90 px-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-rose-400/70 focus:ring-rose-400/40'
                          : 'border-[#1E293B] focus:border-[#06B6D4] focus:ring-[#06B6D4]/30'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone / WhatsApp */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'error-phone' : undefined}
                      className={`h-11 w-full rounded-lg border bg-[#090D16]/90 px-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-rose-400/70 focus:ring-rose-400/40'
                          : 'border-[#1E293B] focus:border-[#06B6D4] focus:ring-[#06B6D4]/30'
                      }`}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`h-11 w-full rounded-lg border bg-[#090D16]/90 px-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-rose-400/70 focus:ring-rose-400/40'
                          : 'border-[#1E293B] focus:border-[#06B6D4] focus:ring-[#06B6D4]/30'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Service Category */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-2 block text-sm font-medium text-slate-200"
                    >
                      Service Category
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={selectedService}
                      onChange={(e) => onSelectedServiceChange(e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`h-11 w-full rounded-lg border bg-[#090D16] px-3.5 text-sm text-white transition-colors focus:outline-none focus:ring-2 ${
                        errors.service
                          ? 'border-rose-400/70 focus:ring-rose-400/40'
                          : 'border-[#1E293B] focus:border-[#06B6D4] focus:ring-[#06B6D4]/30'
                      }`}
                    >
                      <option value="" className="bg-[#0D1322] text-slate-400">
                        Select a service...
                      </option>
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#0D1322] text-slate-100">
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="error-service" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Brief */}
                <div>
                  <label
                    htmlFor="contact-brief"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    rows={4}
                    value={brief}
                    onChange={(e) => {
                      setBrief(e.target.value);
                      if (errors.brief) setErrors((p) => ({ ...p, brief: undefined }));
                    }}
                    placeholder="Outline your goals, required features, integrations (AI, payments, WhatsApp), and preferred timeline..."
                    aria-invalid={Boolean(errors.brief)}
                    aria-describedby={errors.brief ? 'error-brief' : undefined}
                    className={`w-full resize-y rounded-lg border bg-[#090D16]/90 px-3.5 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                      errors.brief
                        ? 'border-rose-400/70 focus:ring-rose-400/40'
                        : 'border-[#1E293B] focus:border-[#06B6D4] focus:ring-[#06B6D4]/30'
                    }`}
                  />
                  {errors.brief && (
                    <p id="error-brief" className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.brief}</span>
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex flex-col gap-3 rounded-xl border border-rose-400/40 bg-rose-500/10 p-4 text-xs text-rose-200 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                    <a
                      href={fallbackMailtoHref}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-rose-300/40 bg-rose-500/20 px-3 py-1.5 font-semibold text-white transition-colors hover:bg-rose-500/30 whitespace-nowrap"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-4 pt-2">

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="glow-cyan-btn inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-7 text-sm font-semibold text-[#090D16] transition-all duration-150 hover:bg-cyan-400 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1322]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Inquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="border-t border-[#1E293B] bg-[#060910]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <a
              href="#top"
              className="inline-flex w-fit items-center gap-2.5 text-base font-bold tracking-tight text-white"
            >
              <BrandMark />
              <span>{SITE_CONFIG.brandName}</span>
            </a>
            <p className="text-xs text-slate-400">
              &copy; {currentYear} {SITE_CONFIG.brandName}. All rights reserved.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-white whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" className="transition-colors hover:text-white whitespace-nowrap">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MSKodex Labs on GitHub"
              title="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E293B] text-slate-400 transition-colors hover:border-slate-500 hover:text-white"
            >
              <GitHubIcon />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MSKodex Labs on LinkedIn"
              title="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E293B] text-slate-400 transition-colors hover:border-slate-500 hover:text-white"
            >
              <LinkedInIcon />
            </a>
            <a
              href={SITE_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Developer Portfolio"
              title="Developer Portfolio"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E293B] text-slate-400 transition-colors hover:border-[#06B6D4]/60 hover:text-[#06B6D4]"
            >
              <Globe className="h-4.5 w-4.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Subtle Floating WhatsApp Quick-Chat Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Quick chat on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-[#10B981]/45 bg-[#10B981] px-4 text-sm font-semibold text-[#090D16] shadow-[0_12px_32px_-8px_rgba(16,185,129,0.65)] transition-transform duration-150 hover:scale-105 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
