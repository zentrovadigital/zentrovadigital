import { PROCESS_STEPS } from '../data/agencyData';
import { RevealSection } from './RevealSection';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative scroll-mt-16 border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.04em] text-[#E6C96A]">
            How We Work
          </p>
          <h2
            className="mt-3 font-display font-bold tracking-[-0.025em] text-white"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.12 }}
          >
            From first call to live revenue in three focused steps.
          </h2>
        </RevealSection>

        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {/* Subtle connecting hairline on desktop */}
          <div
            className="pointer-events-none hidden md:block absolute left-0 right-0 top-[21px] h-px bg-gradient-to-r from-[#D4AF37]/40 via-[#4F46E5]/35 to-white/10"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((step, index) => (
            <RevealSection key={step.number} delayMs={index * 90}>
              <div className="relative flex flex-col">
                <div className="relative z-10 flex items-center">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/45 bg-[#0A0A0C] font-mono text-sm font-medium text-[#D4AF37] tabular-nums shrink-0">
                    {step.number}
                  </span>
                  <span className="bg-[#0A0A0C] pl-3 pr-4 text-xs font-medium text-zinc-400">
                    {step.timeframe}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.015em] text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {step.description}
                </p>

                <p className="mt-5 border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-zinc-300">
                  <span className="text-[#E6C96A]">Outcome:</span> {step.outcome}
                </p>
              </div>
            </RevealSection>
          ))}
        </div>
      </div>
    </section>
  );
}
