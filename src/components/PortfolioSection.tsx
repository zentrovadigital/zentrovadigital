import { useState } from 'react';
import { ExternalLink, ArrowUpRight, Layers } from 'lucide-react';
import {
  CASE_STUDIES,
  WORK_CATEGORIES,
  type CaseStudy,
  type WorkCategory,
} from '../data/agencyData';
import { filterCaseStudies } from '../utils/agency';
import type { AppRoute } from '../utils/caseStudies';
import { RevealSection } from './RevealSection';

interface PortfolioSectionProps {
  onOpenCaseStudy: (study: CaseStudy) => void;
  onOpenLivePage: (route: AppRoute) => void;
}

export function PortfolioSection({
  onOpenCaseStudy,
  onOpenLivePage,
}: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleStudies = filterCaseStudies(CASE_STUDIES, activeCategory);

  return (
    <section
      id="work"
      className="relative scroll-mt-16 border-t border-white/[0.06] bg-[#0D0D11]/60 py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <RevealSection className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-[0.04em] text-[#E6C96A]">
              Featured Work
            </p>
            <h2
              className="mt-3 font-display font-bold tracking-[-0.025em] text-white"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)', lineHeight: 1.12 }}
            >
              Commercial outcomes built for Dubai &amp; UAE markets.
            </h2>
          </div>

          {/* Interactive filter tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio work by discipline"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.08] bg-[#141418] p-1"
          >
            {WORK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#0A0A0C] shadow-[0_0_16px_rgba(212,175,55,0.28)]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {visibleStudies.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-white/[0.08] bg-[#141418] px-8 py-16 text-center">
            <p className="font-display text-lg font-semibold text-white">
              No case studies match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 text-sm font-medium text-[#D4AF37] underline underline-offset-4 cursor-pointer"
            >
              View all featured work
            </button>
          </div>
        ) : (
          <div
            data-testid="portfolio-grid"
            className={`mt-12 grid grid-cols-1 gap-6 ${
              visibleStudies.length === 1
                ? 'max-w-xl'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleStudies.map((study) => {
              const hasFailed = Boolean(failedImages[study.id]);
              return (
                <article
                  key={study.id}
                  data-testid="portfolio-card"
                  className="glass-card group flex flex-col overflow-hidden rounded-2xl"
                >
                  {/* 4:3 visual showcase with zero-broken-image fallback */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141418]">
                    {!hasFailed ? (
                      <img
                        src={study.image}
                        alt={study.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [study.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(79,70,229,0.22),rgba(20,20,24,1)_65%)] p-6 text-center">
                        <Layers className="h-8 w-8 text-[#D4AF37]/80" aria-hidden="true" />
                        <p className="mt-3 text-sm font-medium text-zinc-200">
                          {study.client}
                        </p>
                      </div>
                    )}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0C]/85 via-[#0A0A0C]/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                      <div>
                        <p className="font-mono text-2xl font-medium tracking-tight text-white tabular-nums">
                          {study.heroStat}
                        </p>
                        <p className="text-xs text-zinc-300">{study.heroStatLabel}</p>
                      </div>
                      <span className="font-mono text-xs text-[#E6C96A] tabular-nums">
                        {study.timeframe}
                      </span>
                    </div>
                  </div>

                  {/* Card content with unboxed zero-pill metadata */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span className="text-[#E6C96A]">{study.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{study.location}</span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                        {study.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {study.summary}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-2 border-t border-white/[0.06] pt-4">
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy(study)}
                        aria-label={`View case study: ${study.title}`}
                        className="inline-flex min-h-[40px] w-full items-center justify-between text-sm font-semibold text-white transition-colors hover:text-[#D4AF37] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-sm"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#D4AF37] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      {study.liveRoute && (
                        <button
                          type="button"
                          onClick={() => onOpenLivePage(study.liveRoute!)}
                          aria-label={`Open live page: ${study.liveLabel ?? study.title}`}
                          className="inline-flex min-h-[38px] w-full items-center justify-between rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/[0.07] px-3.5 py-2 text-xs font-semibold text-[#E6C96A] transition-colors hover:border-[#D4AF37]/65 hover:bg-[#D4AF37]/15 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                        >
                          <span>Open Live Demo: {study.liveLabel}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
