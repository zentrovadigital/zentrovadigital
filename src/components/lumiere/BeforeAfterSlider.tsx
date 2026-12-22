import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { TransformationCase } from '../../data/liveCaseStudiesData';

interface BeforeAfterSliderProps {
  item: TransformationCase;
}

export function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="overflow-hidden rounded-3xl border border-[#064E3B]/10 bg-white shadow-[0_12px_40px_rgba(6,78,59,0.05)]">
      {/* Interactive comparison viewport */}
      <div className="relative aspect-[4/3] w-full select-none overflow-hidden bg-[#ECE8DF]">
        {!imgFailed ? (
          <>
            {/* AFTER (Full clarity base image) */}
            <img
              src={item.image}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
            />

            {/* BEFORE (Genuine pixel-aligned pre-treatment photograph clipped on left) */}
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={item.beforeImage}
                alt={`Before treatment preview for ${item.title}`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#EDE9E0] p-6 text-center text-sm text-[#064E3B]">
            {item.title}
          </div>
        )}

        {/* Quiet corner labels */}
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#1C1C1A]/75 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          Before
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#064E3B]/90 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          After
        </span>

        {/* Divider line + handle positioned below focal smile/cheek area */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-[2px] bg-white/95 shadow-[0_0_12px_rgba(0,0,0,0.3)]"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
          aria-hidden="true"
        >
          <div className="absolute left-1/2 top-[78%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#C5A059] bg-white text-[#064E3B] shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Accessible range input covering the full image for mouse, touch, and keyboard */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after for ${item.title}`}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      {/* Quick toggle controls + patient quote */}
      <div className="p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#C5A059]">
              {item.category} · {item.duration}
            </p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-[#064E3B]">
              {item.title}
            </h3>
          </div>

          <div
            className="inline-flex items-center rounded-full border border-[#064E3B]/12 bg-[#FAF9F6] p-1 text-xs font-medium"
            role="group"
            aria-label={`View mode for ${item.title}`}
          >
            <button
              type="button"
              onClick={() => setPosition(92)}
              className={`rounded-full px-3 py-1.5 transition-colors cursor-pointer ${
                position >= 80
                  ? 'bg-[#064E3B] text-white'
                  : 'text-[#064E3B]/75 hover:text-[#064E3B]'
              }`}
            >
              Before
            </button>
            <button
              type="button"
              onClick={() => setPosition(50)}
              className={`rounded-full px-3 py-1.5 transition-colors cursor-pointer ${
                position > 20 && position < 80
                  ? 'bg-[#064E3B] text-white'
                  : 'text-[#064E3B]/75 hover:text-[#064E3B]'
              }`}
            >
              Split
            </button>
            <button
              type="button"
              onClick={() => setPosition(8)}
              className={`rounded-full px-3 py-1.5 transition-colors cursor-pointer ${
                position <= 20
                  ? 'bg-[#064E3B] text-white'
                  : 'text-[#064E3B]/75 hover:text-[#064E3B]'
              }`}
            >
              After
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 border-y border-[#064E3B]/10 py-4 text-xs sm:grid-cols-2">
          <div>
            <p className="font-semibold text-[#1C1C1A]">Before Visit</p>
            <p className="mt-1 leading-relaxed text-[#57564F]">{item.beforeSummary}</p>
          </div>
          <div>
            <p className="font-semibold text-[#064E3B]">Final Outcome</p>
            <p className="mt-1 leading-relaxed text-[#57564F]">{item.afterSummary}</p>
          </div>
        </div>

        <blockquote className="mt-5">
          <p className="text-sm italic leading-relaxed text-[#3B3A35]">
            &ldquo;{item.quote}&rdquo;
          </p>
          <footer className="mt-2.5 text-xs text-[#6B6A62]">
            <span className="font-semibold text-[#1C1C1A]">{item.patientName}</span>
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            <span>{item.patientMeta}</span>
          </footer>
        </blockquote>
      </div>
    </article>
  );
}
