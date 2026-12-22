import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/agencyData';
import { RevealSection } from './RevealSection';

interface ServicesSectionProps {
  onSelectService: (serviceOption: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="relative scroll-mt-16 overflow-x-clip py-24 sm:py-28 lg:py-32">
      {/* Subtle architectural indigo glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-16 h-[320px] w-[680px] -translate-x-1/2 rounded-full bg-[#4F46E5]/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.04em] text-[#E6C96A]">
            Core Capabilities
          </p>
          <h2
            className="mt-3 font-display font-bold tracking-[-0.025em] text-white"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.12 }}
          >
            Built to turn attention into qualified WhatsApp revenue.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Three tightly integrated growth disciplines operated under one roof—no fragmented freelancers or slow handoffs.
          </p>
        </RevealSection>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <RevealSection key={service.id} delayMs={index * 70} className="flex">
              <article className="glass-card group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl p-8">
                {/* Subtle top edge highlight */}
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-px opacity-70 transition-opacity duration-300 group-hover:opacity-100 ${
                    service.accent === 'gold'
                      ? 'bg-gradient-to-r from-transparent via-[#D4AF37]/65 to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#4F46E5]/80 to-transparent'
                  }`}
                  aria-hidden="true"
                />

                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400">
                    <span className="font-mono font-medium tabular-nums text-[#D4AF37]">
                      {service.number}
                    </span>
                    <span>{service.turnaround}</span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.015em] text-white lg:min-h-[3.5rem]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300 lg:min-h-[4.25rem]">
                    {service.description}
                  </p>

                  <ul className="mt-7 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="py-3 text-sm text-zinc-400 transition-colors group-hover:text-zinc-300"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.formOption)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-[#D4AF37] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
                  >
                    <span>Discuss this service</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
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
