import { useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH, TRUST_METRICS } from '../data/agencyData';

interface HeroProps {
  onPrimaryCta: () => void;
}

export function Hero({ onPrimaryCta }: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-[#0A0A0C] pt-16"
    >
      {/* Full-bleed atmospheric Dubai skyline */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {!imageError ? (
          <img
            src={HERO_IMAGE_PATH}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[72%_center] opacity-80"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_75%_40%,rgba(212,175,55,0.18),rgba(79,70,229,0.14)_35%,rgba(10,10,12,1)_72%)]" />
        )}

        {/* Measured architectural scrims for crisp readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/95 via-[#0A0A0C]/85 to-[#0A0A0C]/35 md:from-[#0A0A0C] md:via-[#0A0A0C]/86 md:to-[#0A0A0C]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-[#0A0A0C]/45" />
        {/* Restrained electric indigo atmospheric wash */}
        <div className="absolute -right-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[#4F46E5]/12 blur-[120px]" />
      </div>

      {/* Main Hero Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-medium tracking-[0.06em] text-[#E6C96A]">
            Dubai &amp; UAE&apos;s Remote Growth Partner
          </p>

          <h1
            className="font-display font-bold tracking-[-0.03em] text-white"
            style={{
              fontSize: 'clamp(2.05rem, 4.3vw, 3.85rem)',
              lineHeight: 1.09,
            }}
          >
            We Build High-Converting Websites, Viral Reels &amp; Profitable Ads That Scale Your Revenue.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            All-in-one digital execution for ambitious Real Estate, Healthcare, and E-commerce brands—without the overhead of an in-house team.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onPrimaryCta}
              className="btn-gold inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg px-7 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0C]"
            >
              <span>Get a Free Growth Plan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#work"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#141418]/75 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-[#D4AF37]/50 hover:bg-[#191920]/90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>View Our Work</span>
              <ArrowDownRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Full-width Trust Metrics Strip */}
      <div className="relative z-10 border-t border-white/[0.08] bg-[#0A0A0C]/75 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-3 md:divide-x md:divide-y-0">
            {TRUST_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4 md:justify-start md:gap-5 md:py-6 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <span className="font-mono text-2xl font-medium tracking-tight text-[#D4AF37] tabular-nums shrink-0 sm:text-[1.75rem]">
                  {metric.value}
                </span>
                <div className="text-left sm:text-right md:text-left">
                  <p className="font-display text-sm font-semibold text-white">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">{metric.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
