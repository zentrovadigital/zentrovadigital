import { Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/agencyData';
import { RevealSection } from './RevealSection';

interface PricingSectionProps {
  onSelectTier: (formOption: string) => void;
}

export function PricingSection({ onSelectTier }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="relative scroll-mt-16 overflow-x-clip border-t border-white/[0.06] bg-[#0D0D11]/60 py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-[#D4AF37]/[0.06] blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium tracking-[0.04em] text-[#E6C96A]">
            Transparent Packages
          </p>
          <h2
            className="mt-3 font-display font-bold tracking-[-0.025em] text-white"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.12 }}
          >
            Straightforward AED pricing with zero hidden agency retainers.
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Choose a focused launch sprint or plug in a full remote growth team. Cancel or scale anytime.
          </p>
        </RevealSection>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, index) => (
            <RevealSection
              key={tier.id}
              delayMs={index * 70}
              className="flex"
            >
              <article
                className={`relative flex w-full flex-col justify-between overflow-hidden rounded-2xl p-8 transition-transform duration-200 hover:-translate-y-1 ${
                  tier.featured
                    ? 'border border-[#D4AF37]/50 bg-gradient-to-b from-[#1B1814]/95 via-[#141418]/95 to-[#141418] shadow-[0_0_50px_rgba(212,175,55,0.12)]'
                    : 'glass-card'
                }`}
              >
                {tier.featured && (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                    aria-hidden="true"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="text-xs font-semibold tracking-[0.02em] text-[#D4AF37] whitespace-nowrap">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-bold tracking-[-0.03em] text-white tabular-nums">
                      {tier.priceDisplay}
                    </span>
                    <span className="text-sm text-zinc-400">
                      / {tier.cadence}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {tier.summary}
                  </p>

                  <ul className="mt-7 space-y-3.5 border-t border-white/[0.08] pt-7">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-zinc-200"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.featured ? 'text-[#D4AF37]' : 'text-zinc-400'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onSelectTier(tier.formOption)}
                    className={`flex min-h-[48px] w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                      tier.featured
                        ? 'btn-gold'
                        : 'border border-white/15 bg-white/[0.03] text-white hover:border-[#D4AF37]/50 hover:bg-white/[0.06]'
                    }`}
                  >
                    {tier.ctaLabel}
                  </button>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
