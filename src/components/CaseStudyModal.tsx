import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import type { CaseStudy } from '../data/agencyData';
import type { AppRoute } from '../utils/caseStudies';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onStartSimilar: (formOption: string) => void;
  onOpenLivePage: (route: AppRoute) => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onStartSimilar,
  onOpenLivePage,
}: CaseStudyModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [study?.id]);

  useEffect(() => {
    if (!study) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close case study backdrop"
        onClick={onClose}
        className="absolute inset-0 bg-[#0A0A0C]/85 backdrop-blur-md cursor-default"
      />

      {/* Modal Panel */}
      <div className="animate-modal-in relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#141418] shadow-2xl">
        {/* Top image band */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0A0C]">
          {!imageError ? (
            <img
              src={study.image}
              alt={study.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.2),rgba(10,10,12,1)_70%)]" />
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/45 to-transparent"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0C]/75 text-white backdrop-blur-md transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-5 left-6 right-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
              <span className="text-[#E6C96A]">{study.category}</span>
              <span aria-hidden="true">·</span>
              <span>{study.client}</span>
              <span aria-hidden="true">·</span>
              <span>{study.location}</span>
            </div>
            <h3
              id="case-study-modal-title"
              className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl"
            >
              {study.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {/* Quantitative Results Grid */}
          <div className="grid grid-cols-2 gap-4 border-b border-white/[0.08] pb-7 sm:grid-cols-4">
            {study.results.map((metric) => (
              <div key={metric.label}>
                <p className="font-mono text-2xl font-medium text-[#D4AF37] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{metric.label}</p>
              </div>
            ))}
          </div>

          {/* Challenge & Strategy */}
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h4 className="font-display text-sm font-semibold text-white">
                The Challenge
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {study.challenge}
              </p>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-white">
                Our Execution
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {study.strategy}
              </p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="mt-7 border-t border-white/[0.08] pt-6">
            <h4 className="font-display text-sm font-semibold text-white">
              Deliverables Shipped ({study.timeframe})
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {study.deliverables.map((item) => (
                <p key={item} className="text-sm text-zinc-300">
                  <span className="mr-2 text-[#D4AF37]" aria-hidden="true">
                    —
                  </span>
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* Attributable Client Quote */}
          <blockquote className="mt-7 border-t border-white/[0.08] pt-6">
            <p className="text-base italic leading-relaxed text-zinc-200">
              &ldquo;{study.quote.text}&rdquo;
            </p>
            <footer className="mt-3 text-xs text-zinc-400">
              <span className="font-semibold text-white">{study.quote.author}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{study.quote.role}</span>
            </footer>
          </blockquote>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/12 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
            >
              Close Preview
            </button>
            <div className="flex flex-col gap-3 sm:flex-row">
              {study.liveRoute && (
                <button
                  type="button"
                  onClick={() => onOpenLivePage(study.liveRoute!)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-5 py-2.5 text-sm font-semibold text-[#E6C96A] transition-colors hover:bg-[#D4AF37]/20 hover:text-white cursor-pointer"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Live Page</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onStartSimilar(study.formOption)}
                className="btn-gold inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold cursor-pointer"
              >
                <span>Build Something Like This</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
