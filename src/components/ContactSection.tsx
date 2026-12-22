import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, MessageCircle } from 'lucide-react';
import { SERVICE_OPTIONS, WHATSAPP_NUMBER } from '../data/agencyData';
import {
  buildWhatsAppUrl,
  validateInquiryForm,
  type InquiryFormData,
  type InquiryFormErrors,
  type SubmittedInquiry,
} from '../utils/agency';
import { RevealSection } from './RevealSection';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  focusTrigger: number;
}

const STORAGE_KEY = 'zentrova_submitted_inquiries_v1';

export function ContactSection({
  selectedService,
  onServiceChange,
  focusTrigger,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [recentCount, setRecentCount] = useState(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setRecentCount(parsed.length);
        }
      }
    } catch {
      // Ignore storage read issues
    }
  }, []);

  useEffect(() => {
    if (focusTrigger === 0) return;
    setSubmitted(null);
    const input = document.getElementById('lead-name');
    if (input) {
      window.setTimeout(() => {
        input.focus({ preventScroll: true });
      }, 420);
    }
  }, [focusTrigger]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload: InquiryFormData = {
      name,
      businessName,
      whatsapp,
      service: selectedService,
      notes,
    };

    const nextErrors = validateInquiryForm(payload);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const record: SubmittedInquiry = {
      ...payload,
      name: payload.name.trim(),
      businessName: payload.businessName.trim(),
      whatsapp: payload.whatsapp.trim(),
      notes: payload.notes?.trim() ?? '',
      id: `ZD-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toISOString(),
    };

    setSubmitted(record);

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const prev = raw ? JSON.parse(raw) : [];
      const next = Array.isArray(prev) ? [record, ...prev].slice(0, 10) : [record];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setRecentCount(next.length);
    } catch {
      // Ignore storage write issues
    }
  };

  const handleResetForm = () => {
    setSubmitted(null);
    setName('');
    setBusinessName('');
    setWhatsapp('');
    setNotes('');
    setErrors({});
  };

  const directWhatsAppUrl = buildWhatsAppUrl(WHATSAPP_NUMBER, {
    service: selectedService,
  });

  return (
    <section
      id="contact"
      className="relative scroll-mt-16 overflow-x-clip border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 h-[340px] w-[520px] rounded-full bg-[#4F46E5]/[0.08] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Consultation & WhatsApp */}
          <RevealSection className="lg:col-span-5">
            <p className="text-sm font-medium tracking-[0.04em] text-[#E6C96A]">
              Book Your Free Audit
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-[-0.025em] text-white"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.12 }}
            >
              Ready to scale qualified leads across the UAE?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-400">
              Share your business details and we will reply on WhatsApp with a 15-minute audit slot and a clear growth plan tailored to your market.
            </p>

            <div className="mt-9 border-t border-white/[0.08] pt-7">
              <p className="text-xs font-medium text-zinc-400">
                Prefer a direct conversation?
              </p>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/[0.08] px-6 py-3.5 text-sm font-semibold text-[#E6C96A] transition-all duration-200 hover:bg-[#D4AF37]/15 hover:text-white sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <dl className="mt-9 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-7 text-sm">
              <div>
                <dt className="text-xs text-zinc-400">Operating Hours</dt>
                <dd className="mt-1 font-medium text-white">Mon–Sat · 9 AM–8 PM GST</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-400">Response SLA</dt>
                <dd className="mt-1 font-medium text-white">Under 2 Hours on WhatsApp</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-400">Email</dt>
                <dd className="mt-1 font-medium text-zinc-200">hello@zentrovadigital.ae</dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-400">Markets Served</dt>
                <dd className="mt-1 font-medium text-zinc-200">Dubai, Abu Dhabi &amp; Global</dd>
              </div>
            </dl>
          </RevealSection>

          {/* Right Column: Lead Capture Form */}
          <RevealSection delayMs={80} className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-9">
              {submitted ? (
                <div data-testid="inquiry-confirmation" className="py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Audit request received, {submitted.name}.
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                    Reference <span className="font-mono text-[#E6C96A]">{submitted.id}</span> has been saved for{' '}
                    <span className="font-semibold text-white">{submitted.businessName}</span>. Our team will contact you on{' '}
                    <span className="font-mono text-white">{submitted.whatsapp}</span> with available discovery slots.
                  </p>

                  <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#0A0A0C]/60 p-4 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-zinc-400">Selected Service</span>
                      <span className="font-medium text-white">{submitted.service}</span>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_NUMBER, submitted)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/15 px-6 py-3 text-sm font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-baseline justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <h3 className="font-display text-lg font-semibold text-white">
                      Request Your Growth Plan
                    </h3>
                    {recentCount > 0 && (
                      <span className="text-xs text-zinc-400 tabular-nums">
                        {recentCount} saved {recentCount === 1 ? 'request' : 'requests'}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="mb-2 block text-xs font-medium text-zinc-300"
                      >
                        Full Name <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        id="lead-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Tariq Al Mansoori"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'lead-name-error' : undefined}
                        className={`w-full rounded-lg border bg-[#0A0A0C]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] ${
                          errors.name ? 'border-rose-400/80' : 'border-white/12'
                        }`}
                      />
                      {errors.name && (
                        <p id="lead-name-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-business"
                        className="mb-2 block text-xs font-medium text-zinc-300"
                      >
                        Business Name <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        id="lead-business"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        value={businessName}
                        onChange={(e) => {
                          setBusinessName(e.target.value);
                          if (errors.businessName)
                            setErrors((p) => ({ ...p, businessName: undefined }));
                        }}
                        placeholder="Marina Crest Properties"
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={
                          errors.businessName ? 'lead-business-error' : undefined
                        }
                        className={`w-full rounded-lg border bg-[#0A0A0C]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] ${
                          errors.businessName ? 'border-rose-400/80' : 'border-white/12'
                        }`}
                      />
                      {errors.businessName && (
                        <p id="lead-business-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.businessName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-whatsapp"
                        className="mb-2 block text-xs font-medium text-zinc-300"
                      >
                        WhatsApp Number <span className="text-[#D4AF37]">*</span>
                      </label>
                      <input
                        id="lead-whatsapp"
                        name="whatsapp"
                        type="tel"
                        autoComplete="tel"
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(e.target.value);
                          if (errors.whatsapp)
                            setErrors((p) => ({ ...p, whatsapp: undefined }));
                        }}
                        placeholder="+971 50 123 4567"
                        aria-invalid={Boolean(errors.whatsapp)}
                        aria-describedby={
                          errors.whatsapp ? 'lead-whatsapp-error' : undefined
                        }
                        className={`w-full rounded-lg border bg-[#0A0A0C]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] ${
                          errors.whatsapp ? 'border-rose-400/80' : 'border-white/12'
                        }`}
                      />
                      {errors.whatsapp && (
                        <p id="lead-whatsapp-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.whatsapp}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-service"
                        className="mb-2 block text-xs font-medium text-zinc-300"
                      >
                        Service Needed <span className="text-[#D4AF37]">*</span>
                      </label>
                      <div className="relative">
                        <select
                          id="lead-service"
                          name="service"
                          value={selectedService}
                          onChange={(e) => {
                            onServiceChange(e.target.value);
                            if (errors.service)
                              setErrors((p) => ({ ...p, service: undefined }));
                          }}
                          aria-invalid={Boolean(errors.service)}
                          aria-describedby={
                            errors.service ? 'lead-service-error' : undefined
                          }
                          className={`w-full appearance-none rounded-lg border bg-[#0A0A0C]/80 py-3 pl-4 pr-10 text-sm text-white transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] cursor-pointer ${
                            errors.service ? 'border-rose-400/80' : 'border-white/12'
                          }`}
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option} className="bg-[#141418] text-white">
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                          aria-hidden="true"
                        />
                      </div>
                      {errors.service && (
                        <p id="lead-service-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-notes"
                      className="mb-2 block text-xs font-medium text-zinc-300"
                    >
                      Goals or Timeline <span className="text-zinc-500">(Optional)</span>
                    </label>
                    <textarea
                      id="lead-notes"
                      name="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your target monthly leads, launch date, or current website."
                      className="w-full resize-none rounded-lg border border-white/12 bg-[#0A0A0C]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-colors focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-gold flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141418]"
                  >
                    <span>Get My Free Growth Plan</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
