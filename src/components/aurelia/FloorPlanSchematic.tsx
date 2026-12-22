interface FloorPlanSchematicProps {
  unitId: '1br' | '2br' | '3br';
  areaSqFt: string;
}

export function FloorPlanSchematic({ unitId, areaSqFt }: FloorPlanSchematicProps) {
  return (
    <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-xl border border-[#D4AF37]/20 bg-[#080A0F] p-5">
      {/* Subtle architectural blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(212,175,55,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.28) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#E6C96A]/85">
        <span>ARCHITECTURAL PLAN</span>
        <span className="tabular-nums">{areaSqFt}</span>
      </div>

      <svg
        viewBox="0 0 360 200"
        className="relative z-10 my-4 h-auto w-full"
        role="img"
        aria-label={`Architectural schematic floor plan for ${unitId} residence`}
      >
        {/* Outer perimeter */}
        <rect
          x="18"
          y="16"
          width="324"
          height="168"
          fill="rgba(212,175,55,0.03)"
          stroke="rgba(212,175,55,0.85)"
          strokeWidth="2"
        />

        {unitId === '1br' && (
          <>
            {/* Living / Dining */}
            <rect x="24" y="22" width="174" height="114" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <text x="111" y="76" textAnchor="middle" fill="#F5F5F7" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">LIVING &amp; DINING</text>
            <text x="111" y="92" textAnchor="middle" fill="#D4AF37" fontSize="9" fontFamily="JetBrains Mono, monospace">5.6m × 4.2m</text>

            {/* Primary Suite */}
            <rect x="204" y="22" width="132" height="114" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <text x="270" y="76" textAnchor="middle" fill="#F5F5F7" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">PRIMARY SUITE</text>
            <text x="270" y="92" textAnchor="middle" fill="#D4AF37" fontSize="9" fontFamily="JetBrains Mono, monospace">4.4m × 3.8m</text>

            {/* Balcony / Terrace */}
            <rect x="24" y="142" width="312" height="36" fill="rgba(212,175,55,0.06)" stroke="rgba(212,175,55,0.65)" strokeDasharray="4 3" strokeWidth="1" />
            <text x="180" y="164" textAnchor="middle" fill="#E6C96A" fontSize="10" fontFamily="JetBrains Mono, monospace">MARINA VIEW TERRACE · 140 SQ. FT.</text>
          </>
        )}

        {unitId === '2br' && (
          <>
            {/* Corner Great Room */}
            <rect x="24" y="22" width="150" height="114" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <text x="99" y="76" textAnchor="middle" fill="#F5F5F7" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">GREAT ROOM</text>
            <text x="99" y="92" textAnchor="middle" fill="#D4AF37" fontSize="9" fontFamily="JetBrains Mono, monospace">7.4m × 4.8m</text>

            {/* Primary Suite */}
            <rect x="180" y="22" width="156" height="54" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <text x="258" y="47" textAnchor="middle" fill="#F5F5F7" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">PRIMARY SUITE</text>
            <text x="258" y="62" textAnchor="middle" fill="#D4AF37" fontSize="8.5" fontFamily="JetBrains Mono, monospace">4.8m × 4.1m</text>

            {/* Guest Suite */}
            <rect x="180" y="82" width="156" height="54" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <text x="258" y="107" textAnchor="middle" fill="#F5F5F7" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">GUEST SUITE</text>
            <text x="258" y="122" textAnchor="middle" fill="#D4AF37" fontSize="8.5" fontFamily="JetBrains Mono, monospace">4.0m × 3.6m</text>

            {/* Wraparound Terrace */}
            <rect x="24" y="142" width="312" height="36" fill="rgba(212,175,55,0.06)" stroke="rgba(212,175,55,0.65)" strokeDasharray="4 3" strokeWidth="1" />
            <text x="180" y="164" textAnchor="middle" fill="#E6C96A" fontSize="10" fontFamily="JetBrains Mono, monospace">WRAPAROUND 270° TERRACE · 260 SQ. FT.</text>
          </>
        )}

        {unitId === '3br' && (
          <>
            {/* Grand Salon */}
            <rect x="24" y="22" width="166" height="106" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <text x="107" y="70" textAnchor="middle" fill="#F5F5F7" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">GRAND SALON &amp; BAR</text>
            <text x="107" y="86" textAnchor="middle" fill="#D4AF37" fontSize="9" fontFamily="JetBrains Mono, monospace">10.2m × 6.0m</text>

            {/* Master Wing */}
            <rect x="196" y="22" width="140" height="50" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <text x="266" y="46" textAnchor="middle" fill="#F5F5F7" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">SKY MASTER WING</text>
            <text x="266" y="60" textAnchor="middle" fill="#D4AF37" fontSize="8.5" fontFamily="JetBrains Mono, monospace">5.8m × 4.6m</text>

            {/* Suites 2 & 3 */}
            <rect x="196" y="78" width="67" height="50" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <text x="229" y="106" textAnchor="middle" fill="#F5F5F7" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">SUITE 2</text>

            <rect x="269" y="78" width="67" height="50" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <text x="302" y="106" textAnchor="middle" fill="#F5F5F7" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif">SUITE 3</text>

            {/* Plunge Pool Deck */}
            <rect x="24" y="134" width="312" height="44" fill="rgba(212,175,55,0.08)" stroke="rgba(212,175,55,0.75)" strokeDasharray="4 3" strokeWidth="1" />
            <rect x="218" y="142" width="106" height="28" fill="rgba(79,70,229,0.22)" stroke="rgba(212,175,55,0.8)" strokeWidth="1" />
            <text x="122" y="160" textAnchor="middle" fill="#E6C96A" fontSize="9.5" fontFamily="JetBrains Mono, monospace">SKY TERRACE · 540 SQ. FT.</text>
            <text x="271" y="160" textAnchor="middle" fill="#F5F5F7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">PLUNGE POOL</text>
          </>
        )}
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-zinc-400">
        <span>Indicative schematic layout</span>
        <span className="text-[#E6C96A]">Full CAD PDF available</span>
      </div>
    </div>
  );
}
