import { useEffect, useState, type FormEvent } from 'react';
import {
  Anchor,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Download,
  Lock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Waves,
  X,
} from 'lucide-react';
import { FloorPlanSchematic } from '../components/aurelia/FloorPlanSchematic';
import {
  AURELIA_BUDGET_OPTIONS,
  AURELIA_FAQS,
  AURELIA_HIGHLIGHTS,
  AURELIA_IMAGES,
  AURELIA_TRUST_BADGES,
  AURELIA_UNITS,
  type AureliaUnitType,
} from '../data/liveCaseStudiesData';
import { WHATSAPP_NUMBER } from '../data/agencyData';
import { buildWhatsAppUrl } from '../utils/agency';
import {
  AURELIA_PRICE_MAX,
  AURELIA_PRICE_MIN,
  calculateAureliaRoi,
  formatAedNumber,
  validateAureliaLead,
  type AureliaLeadErrors,
} from '../utils/caseStudies';

interface AureliaResidencesPageProps {
  onBackToZentrova: () => void;
}

const HIGHLIGHT_ICONS = {
  marina: Anchor,
  pool: Waves,
  jbr: MapPin,
  smarthome: Cpu,
};

const STORAGE_KEY = 'aurelia_vip_leads_v1';

export function AureliaResidencesPage({
  onBackToZentrova,
}: AureliaResidencesPageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [poolImgFailed, setPoolImgFailed] = useState(false);

  // Hero Lead Form state
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [budget, setBudget] = useState<string>(AURELIA_BUDGET_OPTIONS[0]);
  const [errors, setErrors] = useState<AureliaLeadErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Interactive ROI Calculator state
  const [price, setPrice] = useState<number>(2_500_000);
  const roi = calculateAureliaRoi(price);
  const sliderPercent =
    ((roi.propertyPrice - AURELIA_PRICE_MIN) /
      (AURELIA_PRICE_MAX - AURELIA_PRICE_MIN)) *
    100;

  // Unit tabs & unlock modal
  const [activeUnitId, setActiveUnitId] = useState<'1br' | '2br' | '3br'>('1br');
  const activeUnit: AureliaUnitType =
    AURELIA_UNITS.find((u) => u.id === activeUnitId) ?? AURELIA_UNITS[0];

  const [unlockModalUnit, setUnlockModalUnit] = useState<string | null>(null);
  const [modalName, setModalName] = useState('');
  const [modalPhone, setModalPhone] = useState('');
  const [modalErrors, setModalErrors] = useState<AureliaLeadErrors>({});
  const [modalUnlocked, setModalUnlocked] = useState(false);

  // FAQ accordion
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (!unlockModalUnit) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setUnlockModalUnit(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [unlockModalUnit]);

  const scrollToHeroForm = (prefillBudget?: string) => {
    if (prefillBudget) setBudget(prefillBudget);
    setSubmittedRef(null);
    const el = document.getElementById('aurelia-hero-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        document.getElementById('aurelia-name')?.focus({ preventScroll: true });
      }, 420);
    }
  };

  const handleHeroSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateAureliaLead({ name, whatsapp, budget });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const refId = `AUR-${Date.now().toString().slice(-5)}`;
    setSubmittedRef(refId);

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const prev = raw ? JSON.parse(raw) : [];
      const next = [
        { refId, name: name.trim(), whatsapp: `+971 ${whatsapp.trim()}`, budget },
        ...(Array.isArray(prev) ? prev : []),
      ].slice(0, 10);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleModalSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateAureliaLead({
      name: modalName,
      whatsapp: modalPhone,
      budget: unlockModalUnit ?? 'Floor Plan Request',
    });
    setModalErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setModalUnlocked(true);
  };

  const openUnlockModal = (label: string) => {
    setUnlockModalUnit(label);
    setModalUnlocked(false);
    setModalErrors({});
  };

  const vipWhatsAppUrl = buildWhatsAppUrl(WHATSAPP_NUMBER, {
    service: `Aurelia Residences — VIP Inquiry (${budget})`,
    name: name || undefined,
    whatsapp: whatsapp ? `+971 ${whatsapp}` : undefined,
  });

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0B0D11] text-[#F5F5F7]">
      {/* Sticky Luxury Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0D11]/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackToZentrova}
              aria-label="Back to Zentrova Digital portfolio"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.03] text-zinc-300 transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="font-display text-base font-bold tracking-[-0.02em] text-white whitespace-nowrap truncate sm:text-lg">
              Aurelia Residences
            </span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openUnlockModal('Full Project Brochure & ROI Sheet')}
              className="hidden sm:inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#D4AF37]/60 hover:text-[#E6C96A] whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Brochure</span>
            </button>

            <a
              href={vipWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp VIP Desk</span>
              <span className="sm:hidden">VIP Desk</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Section with Embedded Lead Form */}
        <section className="relative overflow-hidden border-b border-white/[0.08]">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {!heroImgFailed ? (
              <img
                src={AURELIA_IMAGES.hero}
                alt=""
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover object-[76%_center] opacity-90"
              />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(ellipse_at_75%_35%,rgba(212,175,55,0.2),rgba(11,13,17,1)_70%)]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D11] via-[#0B0D11]/82 to-[#0B0D11]/12" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-transparent to-[#0B0D11]/55" />
          </div>

          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-24">
            {/* Hero Copy */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#E6C96A]">
                LIMITED WATERFRONT RELEASE | DUBAI MARINA
              </p>

              <h1
                className="mt-5 font-display font-bold tracking-[-0.03em] text-white"
                style={{ fontSize: 'clamp(2.1rem, 4.1vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Own Panoramic Marina Views Starting at 1.85M AED with a 1% Monthly Payment Plan.
              </h1>

              <p className="mt-6 text-base font-medium leading-relaxed text-zinc-200 sm:text-lg">
                <span className="whitespace-nowrap">0% Tax</span>
                <span className="mx-2 text-[#D4AF37]" aria-hidden="true">•</span>
                <span className="whitespace-nowrap">Golden Visa Eligible</span>
                <span className="mx-2 text-[#D4AF37]" aria-hidden="true">•</span>
                <span className="whitespace-nowrap">High 8.5% Net Rental Yield</span>
                <span className="mx-2 text-[#D4AF37]" aria-hidden="true">•</span>
                <span className="whitespace-nowrap">Handover Q4 2028.</span>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#roi-calculator"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/18 bg-[#12151D]/80 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#D4AF37]/60 hover:text-[#E6C96A]"
                >
                  <span>Calculate Monthly Plan</span>
                  <ArrowRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => openUnlockModal('Full Project Brochure & ROI Sheet')}
                  className="inline-flex sm:hidden min-h-[46px] items-center gap-2 rounded-lg border border-white/18 bg-[#12151D]/80 px-5 py-2.5 text-sm font-medium text-white cursor-pointer"
                >
                  <Download className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Brochure</span>
                </button>
              </div>
            </div>

            {/* Embedded Interactive Lead Form */}
            <div className="lg:col-span-5">
              <div
                id="aurelia-hero-form"
                className="rounded-2xl border border-[#D4AF37]/30 bg-[#11141C]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-7"
              >
                {submittedRef ? (
                  <div data-testid="aurelia-confirmation" className="py-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#D4AF37]">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <h2 className="mt-4 font-display text-xl font-bold text-white">
                      VIP Investor Dossier Ready
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      Reference <span className="font-mono text-[#E6C96A]">{submittedRef}</span> registered for{' '}
                      <span className="font-semibold text-white">{name}</span> ({budget}). A senior waterfront advisor will share floor plans on WhatsApp shortly.
                    </p>
                    <div className="mt-6 flex flex-col gap-3">
                      <a
                        href={vipWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Receive Instantly on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedRef(null)}
                        className="text-xs text-zinc-400 underline underline-offset-4 hover:text-white cursor-pointer"
                      >
                        Submit another inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleHeroSubmit} noValidate className="space-y-4">
                    <div className="border-b border-white/[0.08] pb-3.5">
                      <h2 className="font-display text-lg font-semibold text-white">
                        Priority Off-Plan Registration
                      </h2>
                      <p className="mt-1 text-xs text-zinc-400">
                        Direct developer inventory · Zero agency commission
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="aurelia-name"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Full Name *
                      </label>
                      <input
                        id="aurelia-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Omar Al Hashimi"
                        className={`w-full rounded-lg border bg-[#0B0D11]/90 px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] ${
                          errors.name ? 'border-rose-400/80' : 'border-white/12'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-300">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="aurelia-whatsapp"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        WhatsApp Number *
                      </label>
                      <div className="flex overflow-hidden rounded-lg border border-white/12 bg-[#0B0D11]/90 focus-within:border-[#D4AF37] focus-within:ring-1 focus-within:ring-[#D4AF37]">
                        <span className="inline-flex items-center border-r border-white/10 bg-white/[0.04] px-3.5 font-mono text-xs text-[#E6C96A] shrink-0">
                          +971
                        </span>
                        <input
                          id="aurelia-whatsapp"
                          type="tel"
                          value={whatsapp}
                          onChange={(e) => {
                            setWhatsapp(e.target.value);
                            if (errors.whatsapp)
                              setErrors((p) => ({ ...p, whatsapp: undefined }));
                          }}
                          placeholder="50 123 4567"
                          className="w-full bg-transparent px-3.5 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none"
                        />
                      </div>
                      {errors.whatsapp && (
                        <p className="mt-1 text-xs text-rose-300">{errors.whatsapp}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="aurelia-budget"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Investment Budget *
                      </label>
                      <div className="relative">
                        <select
                          id="aurelia-budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full appearance-none rounded-lg border border-white/12 bg-[#0B0D11]/90 py-3 pl-4 pr-10 text-sm text-white focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] cursor-pointer"
                        >
                          {AURELIA_BUDGET_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#11141C]">
                              {opt}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn-gold mt-2 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold cursor-pointer"
                    >
                      <span>Get Floor Plans &amp; ROI Sheet</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. Interactive ROI & Payment Plan Calculator */}
        <section id="roi-calculator" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.1em] text-[#E6C96A]">
                INVESTOR CALCULATOR
              </p>
              <h2
                className="mt-2.5 font-display font-bold tracking-[-0.025em] text-white"
                style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', lineHeight: 1.12 }}
              >
                Interactive ROI &amp; 1% Monthly Payment Plan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Slide across our release price range to model your down payment, monthly installments, and projected 8.5% net rental income in real time.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.08] bg-[#11141C]/80 p-6 backdrop-blur-xl sm:p-9 lg:grid-cols-12 lg:items-center">
              {/* Slider Column */}
              <div className="lg:col-span-5">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="aurelia-price-slider"
                    className="text-sm font-medium text-zinc-300"
                  >
                    Selected Property Price
                  </label>
                  <span
                    data-testid="roi-price-display"
                    className="font-mono text-2xl font-medium text-[#D4AF37] tabular-nums sm:text-3xl"
                  >
                    {formatAedNumber(roi.propertyPrice)} AED
                  </span>
                </div>

                <div className="mt-6">
                  <input
                    id="aurelia-price-slider"
                    type="range"
                    min={AURELIA_PRICE_MIN}
                    max={AURELIA_PRICE_MAX}
                    step={50_000}
                    value={roi.propertyPrice}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="aurelia-slider w-full"
                    style={{
                      background: `linear-gradient(to right, #D4AF37 0%, #D4AF37 ${sliderPercent}%, rgba(255,255,255,0.14) ${sliderPercent}%, rgba(255,255,255,0.14) 100%)`,
                    }}
                  />
                  <div className="mt-2.5 flex justify-between font-mono text-xs text-zinc-500 tabular-nums">
                    <span>1.8M AED</span>
                    <span>3.4M AED</span>
                    <span>5.0M AED</span>
                  </div>
                </div>

                {/* Golden Visa Indicator */}
                <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5 text-xs">
                  <span className="text-zinc-400">Residency Eligibility</span>
                  <span className="font-semibold text-[#E6C96A]">
                    {roi.propertyPrice >= 2_000_000
                      ? '10-Year UAE Golden Visa Eligible'
                      : '2-Year Investor Visa Tier'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToHeroForm(roi.budgetTier)}
                  className="btn-gold mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold cursor-pointer"
                >
                  <span>Lock This Payment Plan</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              {/* Output Metric Cards */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
                <div className="rounded-xl border border-white/[0.08] bg-[#0B0D11]/90 p-5">
                  <p className="text-xs text-zinc-400">Down Payment (20%)</p>
                  <p
                    data-testid="roi-down-payment"
                    className="mt-2 font-mono text-2xl font-medium text-white tabular-nums"
                  >
                    {formatAedNumber(roi.downPayment)}
                  </p>
                  <p className="mt-1 text-xs text-[#E6C96A]">AED on booking</p>
                </div>

                <div className="rounded-xl border border-[#D4AF37]/35 bg-[#16130D]/90 p-5">
                  <p className="text-xs text-zinc-300">Monthly Plan (1%)</p>
                  <p
                    data-testid="roi-monthly"
                    className="mt-2 font-mono text-2xl font-medium text-[#D4AF37] tabular-nums"
                  >
                    {formatAedNumber(roi.monthlyInstallment)}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">AED / month × 36</p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#0B0D11]/90 p-5">
                  <p className="text-xs text-zinc-400">Annual Rental (8.5%)</p>
                  <p
                    data-testid="roi-annual-yield"
                    className="mt-2 font-mono text-2xl font-medium text-white tabular-nums"
                  >
                    {formatAedNumber(roi.annualRentalIncome)}
                  </p>
                  <p className="mt-1 text-xs text-[#E6C96A]">
                    ~{formatAedNumber(roi.monthlyRentalIncome)} AED / mo
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Project Highlights (4 Icon Cards + Pool Feature Image) */}
        <section className="border-t border-white/[0.08] bg-[#0E1117]/60 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.1em] text-[#E6C96A]">
                  WATERFRONT LIFESTYLE
                </p>
                <h2
                  className="mt-2.5 font-display font-bold tracking-[-0.025em] text-white"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', lineHeight: 1.12 }}
                >
                  Resort-caliber amenities above the marina.
                </h2>

                <div className="mt-7 overflow-hidden rounded-2xl border border-white/[0.08] aspect-[4/3] bg-[#0B0D11]">
                  {!poolImgFailed ? (
                    <img
                      src={AURELIA_IMAGES.pool}
                      alt="Level 42 cantilevered infinity sky pool overlooking Dubai Marina"
                      referrerPolicy="no-referrer"
                      onError={() => setPoolImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-zinc-400">
                      Infinity Sky Pool · Level 42
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                {AURELIA_HIGHLIGHTS.map((item) => {
                  const Icon = HIGHLIGHT_ICONS[item.id];
                  return (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-white/[0.08] bg-[#11141C]/80 p-6 transition-colors hover:border-[#D4AF37]/40"
                    >
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                        {item.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Unit Types & Floor Plan Preview */}
        <section className="border-t border-white/[0.08] py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-[#E6C96A]">
                  RESIDENCE COLLECTION
                </p>
                <h2
                  className="mt-2.5 font-display font-bold tracking-[-0.025em] text-white"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)', lineHeight: 1.12 }}
                >
                  Unit types &amp; floor plan preview.
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Select Aurelia residence unit type"
                className="flex flex-wrap gap-1 rounded-xl border border-white/[0.08] bg-[#11141C] p-1"
              >
                {AURELIA_UNITS.map((unit) => {
                  const isActive = unit.id === activeUnitId;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveUnitId(unit.id)}
                      className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#D4AF37] text-[#0B0D11]'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {unit.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 rounded-2xl border border-white/[0.08] bg-[#11141C]/80 p-6 sm:p-8 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {activeUnit.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {activeUnit.description}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-4 border-y border-white/[0.08] py-5">
                    <div>
                      <p className="text-xs text-zinc-400">Total Area</p>
                      <p className="mt-1 font-mono text-lg font-medium text-white tabular-nums">
                        {activeUnit.areaSqFt}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">Starting Price</p>
                      <p className="mt-1 font-mono text-lg font-medium text-[#D4AF37] tabular-nums">
                        {activeUnit.startingPrice}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">1% Monthly Plan</p>
                      <p className="mt-1 text-sm font-medium text-white tabular-nums">
                        {activeUnit.monthlyOnePercent}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-400">Aspect</p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {activeUnit.view}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-zinc-300">
                    {activeUnit.rooms.map((room) => (
                      <div key={room.label} className="flex items-center justify-between border-b border-white/[0.06] pb-2">
                        <span className="text-zinc-400">{room.label}</span>
                        <span className="font-mono text-zinc-200 tabular-nums">{room.size}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openUnlockModal(`${activeUnit.title} — PDF Floor Plan`)}
                    className="btn-gold inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold cursor-pointer"
                  >
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>Unlock PDF Floor Plan</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <FloorPlanSchematic unitId={activeUnit.id} areaSqFt={activeUnit.areaSqFt} />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Social Proof, Trust Badges & FAQ */}
        <section className="border-t border-white/[0.08] bg-[#0E1117]/60 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            {/* Developer Trust Strip */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {AURELIA_TRUST_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className="flex flex-col gap-1 rounded-xl border border-white/[0.08] bg-[#11141C] p-5"
                >
                  <ShieldCheck className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                  <p className="mt-2 font-display text-base font-semibold text-white">
                    {badge.label}
                  </p>
                  <p className="text-xs text-zinc-400">{badge.detail}</p>
                </div>
              ))}
            </div>

            {/* FAQ Accordion */}
            <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold tracking-[0.1em] text-[#E6C96A]">
                  INVESTOR FAQ
                </p>
                <h2 className="mt-2.5 font-display text-2xl font-bold text-white sm:text-3xl">
                  Key acquisition details.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Clear guidance on Golden Visa residency, foreign ownership rights, and payment schedules.
                </p>
              </div>

              <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#11141C] lg:col-span-8">
                {AURELIA_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-sm font-semibold text-white transition-colors hover:text-[#E6C96A] cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#D4AF37] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 text-sm leading-relaxed text-zinc-400">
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
      <footer className="border-t border-white/[0.08] bg-[#07080B]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-5 py-10 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="font-display text-sm font-semibold text-white">
              Aurelia Residences — Dubai Marina
            </p>
            <p className="mt-1 text-zinc-500">
              DLD Escrow Registered Off-Plan Showcase · Fictional Demo Project
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToZentrova}
            className="text-left text-xs text-[#E6C96A] underline-offset-4 transition-colors hover:text-white hover:underline cursor-pointer sm:text-right"
          >
            High-Converting Real Estate Funnel Designed &amp; Built by Zentrova Digital
          </button>
        </div>
      </footer>

      {/* Unlock PDF Floor Plan Modal */}
      {unlockModalUnit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="unlock-plan-title"
        >
          <button
            type="button"
            aria-label="Close floor plan unlock dialog"
            onClick={() => setUnlockModalUnit(null)}
            className="absolute inset-0 bg-[#0B0D11]/85 backdrop-blur-md cursor-default"
          />
          <div className="animate-modal-in relative z-10 w-full max-w-md rounded-2xl border border-[#D4AF37]/30 bg-[#11141C] p-6 shadow-2xl sm:p-7">
            <button
              type="button"
              onClick={() => setUnlockModalUnit(null)}
              aria-label="Close dialog"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-zinc-300 hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {modalUnlocked ? (
              <div className="py-3 text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#D4AF37]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3
                  id="unlock-plan-title"
                  className="mt-4 font-display text-xl font-bold text-white"
                >
                  Floor Plan Unlocked
                </h3>
                <p className="mt-2 text-sm text-zinc-300">
                  We have prepared <span className="text-[#E6C96A]">{unlockModalUnit}</span> for {modalName}. Open WhatsApp below to receive the high-resolution PDF instantly.
                </p>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_NUMBER, {
                    name: modalName,
                    whatsapp: `+971 ${modalPhone}`,
                    service: `Request PDF: ${unlockModalUnit}`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send PDF via WhatsApp</span>
                </a>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} noValidate className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-[#E6C96A]">Instant Access</p>
                  <h3
                    id="unlock-plan-title"
                    className="mt-1 pr-8 font-display text-xl font-bold text-white"
                  >
                    Unlock {unlockModalUnit}
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="modal-name"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={modalName}
                    onChange={(e) => setModalName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-lg border border-white/12 bg-[#0B0D11] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-[#D4AF37] focus:outline-none"
                  />
                  {modalErrors.name && (
                    <p className="mt-1 text-xs text-rose-300">{modalErrors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="mb-1.5 block text-xs font-medium text-zinc-300"
                  >
                    WhatsApp Number *
                  </label>
                  <div className="flex overflow-hidden rounded-lg border border-white/12 bg-[#0B0D11] focus-within:border-[#D4AF37]">
                    <span className="inline-flex items-center border-r border-white/10 px-3 font-mono text-xs text-[#E6C96A]">
                      +971
                    </span>
                    <input
                      id="modal-phone"
                      type="tel"
                      value={modalPhone}
                      onChange={(e) => setModalPhone(e.target.value)}
                      placeholder="50 123 4567"
                      className="w-full bg-transparent px-3.5 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none"
                    />
                  </div>
                  {modalErrors.whatsapp && (
                    <p className="mt-1 text-xs text-rose-300">{modalErrors.whatsapp}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn-gold flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg text-sm font-semibold cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Unlock PDF &amp; Pricing Sheet</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
