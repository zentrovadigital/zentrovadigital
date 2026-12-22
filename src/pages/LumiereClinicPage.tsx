import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
} from 'lucide-react';
import { BeforeAfterSlider } from '../components/lumiere/BeforeAfterSlider';
import {
  LUMIERE_DOCTORS,
  LUMIERE_FAQS,
  LUMIERE_IMAGES,
  LUMIERE_TRANSFORMATIONS,
  LUMIERE_TREATMENTS,
  LUMIERE_TRUST_PILLARS,
} from '../data/liveCaseStudiesData';
import { WHATSAPP_NUMBER } from '../data/agencyData';
import { buildWhatsAppUrl } from '../utils/agency';
import {
  validateLumiereBooking,
  type LumiereBookingErrors,
} from '../utils/caseStudies';

interface LumiereClinicPageProps {
  onBackToZentrova: () => void;
}

const PILLAR_ICONS = {
  specialists: Award,
  installments: CreditCard,
  preview: Sparkles,
};

const STORAGE_KEY = 'lumiere_bookings_v1';

export function LumiereClinicPage({ onBackToZentrova }: LumiereClinicPageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Fast 3-field booking card state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState<string>(LUMIERE_TREATMENTS[0]);
  const [errors, setErrors] = useState<LumiereBookingErrors>({});
  const [voucherCode, setVoucherCode] = useState<string | null>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const scrollToBooking = () => {
    setVoucherCode(null);
    const el = document.getElementById('lumiere-booking-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        document.getElementById('lumiere-name')?.focus({ preventScroll: true });
      }, 420);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateLumiereBooking({ name, phone, treatment });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const code = `LUM-${Date.now().toString().slice(-4)}`;
    setVoucherCode(code);

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const prev = raw ? JSON.parse(raw) : [];
      const next = [
        { code, name: name.trim(), phone: phone.trim(), treatment },
        ...(Array.isArray(prev) ? prev : []),
      ].slice(0, 10);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const clinicWhatsAppUrl = buildWhatsAppUrl(WHATSAPP_NUMBER, {
    service: `Lumière Dental & Skin Studio — ${treatment}`,
    name: name || undefined,
    whatsapp: phone || undefined,
  });

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF9F6] pb-20 text-[#1C1C1A] md:pb-0">
      {/* Clean Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#064E3B]/10 bg-[#FAF9F6]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3.5 min-w-0">
            <button
              type="button"
              onClick={onBackToZentrova}
              aria-label="Back to Zentrova Digital portfolio"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#064E3B]/15 bg-white text-[#064E3B] transition-colors hover:border-[#064E3B] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-serif text-lg font-semibold tracking-[-0.01em] text-[#064E3B] whitespace-nowrap truncate sm:text-xl">
              Lumière Dental &amp; Skin Studio
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToBooking}
            className="btn-emerald hidden md:inline-flex min-h-[42px] items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
          >
            Book Free Consultation
          </button>
        </div>
      </header>

      <main>
        {/* 1. Hero Section with Trust Badge + Fast 3-Field Booking Card */}
        <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
            {/* Left Copy & Trust */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#064E3B] sm:text-sm">
                <Star className="h-4 w-4 fill-[#C5A059] text-[#C5A059] shrink-0" aria-hidden="true" />
                <span>4.9/5 Rated by 450+ Patients in Jumeirah, Dubai</span>
              </div>

              <h1
                className="mt-5 font-serif font-semibold tracking-[-0.02em] text-[#064E3B]"
                style={{ fontSize: 'clamp(2.15rem, 4vw, 3.6rem)', lineHeight: 1.08 }}
              >
                Transform Your Smile &amp; Skin with Painless, Swiss-Certified Aesthetic Treatments.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A4942] sm:text-lg">
                Claim Your Complimentary 3D Digital Smile Design &amp; Skin Analysis Worth{' '}
                <span className="font-semibold text-[#064E3B]">500 AED</span> — Limited to 15 Patients This Week.
              </p>

              {/* Editorial clinic visual preview */}
              <div className="mt-8 overflow-hidden rounded-3xl border border-[#064E3B]/10 bg-[#ECE8DF] shadow-[0_18px_50px_rgba(6,78,59,0.08)] aspect-[16/9]">
                {!heroImgFailed ? (
                  <img
                    src={LUMIERE_IMAGES.hero}
                    alt="Sun-drenched Lumière Dental & Skin Studio sanctuary in Jumeirah, Dubai"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-[#064E3B]">
                    Lumière Sanctuary · Jumeirah Beach Road
                  </div>
                )}
              </div>
            </div>

            {/* Right Fast 3-Field Booking Card */}
            <div className="lg:col-span-5">
              <div
                id="lumiere-booking-card"
                className="rounded-3xl border border-[#064E3B]/12 bg-white p-6 shadow-[0_24px_64px_rgba(6,78,59,0.09)] sm:p-8"
              >
                {voucherCode ? (
                  <div data-testid="lumiere-confirmation" className="py-4 text-center">
                    <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#064E3B]/10 text-[#064E3B]">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h2 className="mt-4 font-serif text-2xl font-semibold text-[#064E3B]">
                      Consultation Reserved
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A4942]">
                      Thank you, <span className="font-semibold text-[#1C1C1A]">{name}</span>. Your complimentary 500 AED voucher code is{' '}
                      <span className="font-mono font-semibold text-[#064E3B]">{voucherCode}</span> for{' '}
                      <span className="font-medium text-[#1C1C1A]">{treatment}</span>.
                    </p>
                    <div className="mt-6 flex flex-col gap-3">
                      <a
                        href={clinicWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-emerald flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Confirm Time on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setVoucherCode(null)}
                        className="text-xs text-[#6B6A62] underline underline-offset-4 hover:text-[#064E3B] cursor-pointer"
                      >
                        Book for another guest
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="border-b border-[#064E3B]/10 pb-4">
                      <p className="text-xs font-semibold tracking-[0.06em] text-[#C5A059]">
                        COMPLIMENTARY 500 AED VALUE
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-semibold text-[#064E3B]">
                        Private Consultation
                      </h2>
                      <p className="mt-1 text-xs text-[#6B6A62]">
                        3D smile design or multispectral skin analysis · Zero obligation
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="lumiere-name"
                        className="mb-1.5 block text-xs font-semibold text-[#1C1C1A]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="lumiere-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Layla Mansoor"
                        className={`w-full rounded-xl border bg-[#FAF9F6] px-4 py-3 text-sm text-[#1C1C1A] placeholder-[#8E8C83] focus:border-[#064E3B] focus:outline-none focus:ring-1 focus:ring-[#064E3B] ${
                          errors.name ? 'border-rose-500' : 'border-[#064E3B]/15'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lumiere-phone"
                        className="mb-1.5 block text-xs font-semibold text-[#1C1C1A]"
                      >
                        UAE Phone / WhatsApp *
                      </label>
                      <input
                        id="lumiere-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        placeholder="+971 55 123 4567"
                        className={`w-full rounded-xl border bg-[#FAF9F6] px-4 py-3 text-sm text-[#1C1C1A] placeholder-[#8E8C83] focus:border-[#064E3B] focus:outline-none focus:ring-1 focus:ring-[#064E3B] ${
                          errors.phone ? 'border-rose-500' : 'border-[#064E3B]/15'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lumiere-treatment"
                        className="mb-1.5 block text-xs font-semibold text-[#1C1C1A]"
                      >
                        Select Treatment *
                      </label>
                      <div className="relative">
                        <select
                          id="lumiere-treatment"
                          value={treatment}
                          onChange={(e) => setTreatment(e.target.value)}
                          className="w-full appearance-none rounded-xl border border-[#064E3B]/15 bg-[#FAF9F6] py-3 pl-4 pr-10 text-sm text-[#1C1C1A] focus:border-[#064E3B] focus:outline-none focus:ring-1 focus:ring-[#064E3B] cursor-pointer"
                        >
                          {LUMIERE_TREATMENTS.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#064E3B]"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn-emerald mt-2 flex min-h-[52px] w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold cursor-pointer"
                    >
                      Claim Free 500 AED Consultation
                    </button>

                    <p className="text-center text-[11px] text-[#6B6A62]">
                      0% Interest Tabby &amp; Tamara available · Complimentary valet parking
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interactive Before & After Comparison Showcase */}
        <section className="border-t border-[#064E3B]/10 bg-[#F3F1EC]/70 py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#C5A059]">
                NATURAL CLINICAL RESULTS
              </p>
              <h2
                className="mt-2.5 font-serif font-semibold tracking-[-0.02em] text-[#064E3B]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.7rem)', lineHeight: 1.12 }}
              >
                Interactive Before &amp; After Showcase
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A4942] sm:text-base">
                Drag across either portrait or use the quick toggles to inspect tone, translucency, and natural finish.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              {LUMIERE_TRANSFORMATIONS.map((item) => (
                <BeforeAfterSlider key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* 3. Why Choose Lumière (3-Column Trust Grid) */}
        <section className="border-t border-[#064E3B]/10 py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#C5A059]">
                WHY LUMIÈRE
              </p>
              <h2
                className="mt-2.5 font-serif font-semibold tracking-[-0.02em] text-[#064E3B]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)', lineHeight: 1.12 }}
              >
                Clinical precision meets calm Jumeirah hospitality.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {LUMIERE_TRUST_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id];
                return (
                  <article
                    key={pillar.id}
                    className="rounded-3xl border border-[#064E3B]/10 bg-white p-8 shadow-[0_8px_30px_rgba(6,78,59,0.04)]"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#064E3B]/[0.07] text-[#064E3B]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-6 font-serif text-xl font-semibold text-[#064E3B] md:min-h-[3.5rem]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#57564F]">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Meet Our Lead Doctors */}
        <section className="border-t border-[#064E3B]/10 bg-[#F3F1EC]/70 py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#C5A059]">
                MEDICAL TEAM
              </p>
              <h2
                className="mt-2.5 font-serif font-semibold tracking-[-0.02em] text-[#064E3B]"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.55rem)', lineHeight: 1.12 }}
              >
                Meet our DHA-licensed lead specialists.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {LUMIERE_DOCTORS.map((doc) => (
                <article
                  key={doc.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-[#064E3B]/10 bg-white shadow-[0_8px_30px_rgba(6,78,59,0.04)]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#ECE8DF]">
                    {doc.image ? (
                      <img
                        src={doc.image}
                        alt={doc.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#064E3B] to-[#0A3A2E] text-white">
                        <span className="font-serif text-4xl font-semibold tracking-wide text-[#E6C96A]">
                          {doc.initials}
                        </span>
                        <span className="mt-2 text-[11px] font-medium tracking-[0.12em] text-white/75">
                          LEAD SPECIALIST
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-[11px] font-medium text-[#C5A059] tabular-nums">
                        {doc.dhaLicense}
                      </p>
                      <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#064E3B]">
                        {doc.name}
                      </h3>
                      <p className="text-xs font-medium text-[#57564F]">{doc.role}</p>
                      <p className="mt-3 text-sm leading-relaxed text-[#4A4942]">
                        {doc.bio}
                      </p>
                    </div>

                    <div className="mt-5 space-y-1.5 border-t border-[#064E3B]/10 pt-4 text-xs text-[#57564F]">
                      <p>
                        <span className="font-semibold text-[#1C1C1A]">Focus:</span>{' '}
                        {doc.specialization}
                      </p>
                      <p>
                        <span className="font-semibold text-[#1C1C1A]">Languages:</span>{' '}
                        {doc.languages}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Location, Timings & FAQ */}
        <section className="border-t border-[#064E3B]/10 py-18 sm:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
            {/* Location Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#064E3B]/12 bg-[#064E3B] p-7 text-white shadow-[0_18px_48px_rgba(6,78,59,0.16)] sm:p-8">
                <p className="text-xs font-semibold tracking-[0.08em] text-[#E6C96A]">
                  VISIT OUR VILLA STUDIO
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold">
                  Jumeirah Beach Road, Dubai
                </h2>

                <ul className="mt-6 space-y-4 text-sm text-white/90">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C96A]" />
                    <span>Villa 42, Jumeirah Beach Road, Jumeirah 2, Dubai, UAE (Complimentary Valet)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C96A]" />
                    <span>Open Daily: 10:00 AM – 9:00 PM GST</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C96A]" />
                    <span className="font-mono tabular-nums">+971 4 512 8890</span>
                  </li>
                </ul>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={clinicWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#064E3B] transition-colors hover:bg-[#FAF9F6]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#C5A059]">
                PATIENT FAQ
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#064E3B] sm:text-3xl">
                Common questions before your visit.
              </h2>

              <div className="mt-6 divide-y divide-[#064E3B]/10 rounded-3xl border border-[#064E3B]/10 bg-white">
                {LUMIERE_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-[#064E3B] cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#C5A059] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm leading-relaxed text-[#57564F]">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with subtle Zentrova credit */}
      <footer className="border-t border-[#064E3B]/10 bg-[#F3F1EC]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-10 text-xs text-[#57564F] sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="font-serif text-sm font-semibold text-[#064E3B]">
              Lumière Dental &amp; Skin Studio — Jumeirah, Dubai
            </p>
            <p className="mt-1 text-[#6B6A62]">
              Clinical Aesthetic Showcase · Fictional Demo Clinic
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToZentrova}
            className="text-left text-xs font-medium text-[#064E3B] underline-offset-4 transition-colors hover:text-[#C5A059] hover:underline cursor-pointer sm:text-right"
          >
            Patient Acquisition Funnel Designed &amp; Built by Zentrova Digital
          </button>
        </div>
      </footer>

      {/* Mobile Floating Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#064E3B]/12 bg-[#FAF9F6]/96 px-4 py-2.5 backdrop-blur-xl md:hidden">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={scrollToBooking}
            className="btn-emerald flex min-h-[44px] items-center justify-center rounded-full px-3 text-xs font-semibold cursor-pointer"
          >
            Book Free Consultation
          </button>
          <a
            href={clinicWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#064E3B]/25 bg-white px-3 text-xs font-semibold text-[#064E3B]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
