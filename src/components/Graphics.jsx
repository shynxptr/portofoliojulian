import React from 'react'

/**
 * Crisp 4-point Vectorheart sparkle star (References 2 & 4)
 */
export function SparkleStar({ className = 'w-6 h-6', color = 'currentColor' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 0C33.6 22.5 41.5 30.4 64 32C41.5 33.6 33.6 41.5 32 64C30.4 41.5 22.5 33.6 0 32C22.5 30.4 30.4 22.5 32 0Z"
        fill={color}
      />
    </svg>
  )
}

/**
 * Signature Hero Orbit Star + Architectural Targeting Rings (References 1, 2, 4)
 */
export function OrbitStarHero({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 520 520" fill="none" className={className} aria-hidden="true">
      {/* Outer technical crosshair & degree circles */}
      <g className="animate-spin-slow" style={{ transformOrigin: '260px 260px' }}>
        <circle cx="260" cy="260" r="236" stroke="#0B0C10" strokeWidth="0.75" strokeDasharray="4 6" opacity="0.45" />
        <circle cx="260" cy="260" r="196" stroke="#001EFF" strokeWidth="1" opacity="0.75" />
        <circle cx="260" cy="260" r="190" stroke="#001EFF" strokeWidth="0.5" strokeDasharray="2 8" opacity="0.5" />
        {/* Tick marks */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 15 * Math.PI) / 180
          const x1 = 260 + Math.cos(angle) * 228
          const y1 = 260 + Math.sin(angle) * 228
          const x2 = 260 + Math.cos(angle) * (i % 3 === 0 ? 244 : 235)
          const y2 = 260 + Math.sin(angle) * (i % 3 === 0 ? 244 : 235)
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={i % 3 === 0 ? '#001EFF' : '#0B0C10'}
              strokeWidth={i % 3 === 0 ? '1.2' : '0.6'}
              opacity={i % 3 === 0 ? '0.9' : '0.45'}
            />
          )
        })}
      </g>

      {/* Secondary counter-rotating orbital schematic */}
      <g className="animate-spin-reverse-slow" style={{ transformOrigin: '260px 260px' }}>
        <circle cx="260" cy="260" r="138" stroke="#0B0C10" strokeWidth="0.8" opacity="0.55" />
        <circle cx="398" cy="260" r="18" stroke="#001EFF" strokeWidth="1" />
        <circle cx="398" cy="260" r="4" fill="#001EFF" />
        <circle cx="145" cy="182" r="28" stroke="#0B0C10" strokeWidth="0.7" opacity="0.5" />
        <circle cx="145" cy="182" r="3" fill="#0B0C10" />
      </g>

      {/* Diagonal architectural construction hairlines */}
      <line x1="20" y1="260" x2="500" y2="260" stroke="#0B0C10" strokeWidth="0.6" opacity="0.35" />
      <line x1="260" y1="20" x2="260" y2="500" stroke="#0B0C10" strokeWidth="0.6" opacity="0.35" />
      <line x1="65" y1="455" x2="455" y2="65" stroke="#001EFF" strokeWidth="0.9" opacity="0.7" />
      <line x1="85" y1="85" x2="435" y2="435" stroke="#0B0C10" strokeWidth="0.5" strokeDasharray="3 5" opacity="0.4" />

      {/* Cobalt wash geometric shards behind star */}
      <polygon points="260,62 340,210 260,185 190,220" fill="#7C8BFF" opacity="0.28" />
      <polygon points="260,458 175,305 260,335 345,295" fill="#001EFF" opacity="0.16" />

      {/* Tilted Vectorheart elliptical orbit rings */}
      <g transform="rotate(-24 260 260)">
        <ellipse cx="260" cy="260" rx="205" ry="68" stroke="#001EFF" strokeWidth="3.5" />
        <ellipse cx="260" cy="260" rx="185" ry="52" stroke="#0B0C10" strokeWidth="0.9" strokeDasharray="6 4" />
        <circle cx="445" cy="260" r="9" fill="#001EFF" />
        <circle cx="75" cy="260" r="6" fill="#0B0C10" />
      </g>

      {/* Central bold 4-point star (cobalt fill + white inner core) */}
      <path
        d="M260 72C269 194 316 248 446 260C316 272 269 326 260 448C251 326 204 272 74 260C204 248 251 194 260 72Z"
        fill="#001EFF"
      />
      <path
        d="M260 124C266 208 298 251 392 260C298 269 266 312 260 396C254 312 222 269 128 260C222 251 254 208 260 124Z"
        fill="#F4F5F8"
      />
      <path
        d="M260 198C263 236 278 255 318 260C278 265 263 284 260 322C257 284 242 265 202 260C242 255 257 236 260 198Z"
        fill="#0B0C10"
      />

      {/* Floating satellite sparkles */}
      <path d="M412 108C413 120 418 125 430 126C418 127 413 132 412 144C411 132 406 127 394 126C406 125 411 120 412 108Z" fill="#0B0C10" />
      <path d="M108 378C109 392 115 398 129 399C115 400 109 406 108 420C107 406 101 400 87 399C101 398 107 392 108 378Z" fill="#001EFF" />
    </svg>
  )
}

/**
 * Technical Barcode Stamp (Reference 3 & 4)
 */
export function BarcodeStamp({ code = '0301 ∞ 1023', className = '', dark = false }) {
  const bars = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 1, 3, 2, 1, 4, 1, 2, 1, 3, 1, 2]
  const color = dark ? '#FFFFFF' : '#001EFF'
  let x = 0
  return (
    <div className={`inline-flex flex-col items-start gap-1 ${className}`}>
      <svg viewBox="0 0 112 24" className="h-5 w-28" aria-hidden="true">
        {bars.map((w, idx) => {
          const rect = (
            <rect key={idx} x={x} y="0" width={w * 1.6} height="24" fill={color} />
          )
          x += (w + 1.1) * 1.6
          return rect
        })}
      </svg>
      <span
        className={`font-mono-tech text-[9px] tracking-[0.22em] ${
          dark ? 'text-white/75' : 'text-[#001EFF]'
        }`}
      >
        {code}
      </span>
    </div>
  )
}

/**
 * Dashed Technical Divider Rail (Reference 4 top/bottom frames)
 */
export function DashedTelemetryRail({
  left = 'INDEX // 01',
  center = '(*)',
  right = 'SYS.READY',
  dark = false,
}) {
  return (
    <div
      className={`w-full flex items-center gap-2 sm:gap-3 py-2 font-mono-tech text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.2em] uppercase ${
        dark ? 'text-white/70' : 'text-[#001EFF]'
      }`}
    >
      <span className="shrink-0 font-semibold max-w-[55%] truncate">{left}</span>
      <div
        className={`flex-1 min-w-[12px] border-b border-dashed ${
          dark ? 'border-white/30' : 'border-[#001EFF]/45'
        }`}
      />
      <span className="hidden sm:inline shrink-0 px-1.5">{center}</span>
      <div
        className={`hidden sm:block flex-1 border-b border-dashed ${
          dark ? 'border-white/30' : 'border-[#001EFF]/45'
        }`}
      />
      <span className="shrink-0 max-w-[40%] truncate text-right">{right}</span>
    </div>
  )
}

/**
 * Topographic Contour Backdrop (Reference 3 bottom section)
 */
export function TopographicBackdrop({ className = 'w-full h-full', stroke = '#001EFF' }) {
  return (
    <svg
      viewBox="0 0 1200 280"
      fill="none"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path
          key={i}
          d={`M-40 ${220 - i * 24} C 180 ${110 - i * 16}, 320 ${270 - i * 14}, 540 ${160 - i * 18} C 760 ${50 - i * 10}, 940 ${250 - i * 18}, 1240 ${120 - i * 15}`}
          stroke={stroke}
          strokeWidth={i === 2 ? '1.6' : '0.85'}
          opacity={0.18 + i * 0.06}
        />
      ))}
      {/* Target coordinate reticle */}
      <circle cx="960" cy="145" r="78" stroke={stroke} strokeWidth="1" opacity="0.45" />
      <circle cx="960" cy="145" r="46" stroke={stroke} strokeWidth="0.7" strokeDasharray="4 4" opacity="0.45" />
      <line x1="860" y1="145" x2="1060" y2="145" stroke={stroke} strokeWidth="0.7" opacity="0.45" />
      <line x1="960" y1="45" x2="960" y2="245" stroke={stroke} strokeWidth="0.7" opacity="0.45" />
    </svg>
  )
}

/**
 * Bespoke Procedural Vector Poster Cover for Each Project Card
 */
export function ProjectArtwork({ variant = 'orbital', index = '01' }) {
  if (variant === 'topographic') {
    return (
      <svg viewBox="0 0 400 240" className="w-full h-full" fill="none" aria-hidden="true">
        <rect width="400" height="240" fill="#F4F5F8" />
        {/* Contour waves */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path
            key={i}
            d={`M-20 ${210 - i * 20} Q 100 ${120 - i * 12}, 200 ${175 - i * 16} T 420 ${130 - i * 14}`}
            stroke={i % 2 === 0 ? '#001EFF' : '#0B0C10'}
            strokeWidth={i === 3 ? '2' : '1'}
            opacity={0.75}
          />
        ))}
        {/* Crosshair */}
        <circle cx="290" cy="115" r="56" stroke="#001EFF" strokeWidth="1.5" />
        <circle cx="290" cy="115" r="32" stroke="#0B0C10" strokeWidth="0.9" strokeDasharray="3 3" />
        <line x1="215" y1="115" x2="365" y2="115" stroke="#001EFF" strokeWidth="1" />
        <line x1="290" y1="40" x2="290" y2="190" stroke="#001EFF" strokeWidth="1" />
        {/* Bold diagonal slashes */}
        <polygon points="24,20 48,20 34,58 10,58" fill="#0B0C10" />
        <polygon points="56,20 80,20 66,58 42,58" fill="#001EFF" />
        <text x="20" y="218" fill="#0B0C10" fontSize="11" fontFamily="JetBrains Mono, monospace">
          LOC // 10°41&apos;E — GRID {index}
        </text>
      </svg>
    )
  }

  if (variant === 'vectorstar') {
    return (
      <svg viewBox="0 0 400 240" className="w-full h-full" fill="none" aria-hidden="true">
        <rect width="400" height="240" fill="#0B0C10" />
        {/* Periwinkle & cobalt diagonal shards */}
        <polygon points="0,0 230,0 140,240 0,240" fill="#001EFF" opacity="0.85" />
        <polygon points="180,0 320,0 240,240 120,240" fill="#7C8BFF" opacity="0.35" />
        {/* Tilted orbit */}
        <g transform="rotate(-18 200 120)">
          <ellipse cx="200" cy="120" rx="142" ry="44" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="342" cy="120" r="7" fill="#FFFFFF" />
        </g>
        {/* Sharp 4-point white star */}
        <path
          d="M200 24C206 90 232 114 302 120C232 126 206 150 200 216C194 150 168 126 98 120C168 114 194 90 200 24Z"
          fill="#FFFFFF"
        />
        <text x="18" y="26" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
          SYNTH // VECTORHEART {index}
        </text>
        <text x="328" y="224" fill="#7C8BFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
          (*) 04
        </text>
      </svg>
    )
  }

  if (variant === 'blueprint') {
    return (
      <svg viewBox="0 0 400 240" className="w-full h-full" fill="none" aria-hidden="true">
        <rect width="400" height="240" fill="#001EFF" />
        {/* Fine architectural grid */}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`v-${i}`} x1={i * 34} y1="0" x2={i * 34} y2="240" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.22" />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 34} x2="400" y2={i * 34} stroke="#FFFFFF" strokeWidth="0.5" opacity="0.22" />
        ))}
        {/* Concentric geometry */}
        <circle cx="200" cy="120" r="88" stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="200" cy="120" r="62" stroke="#FFFFFF" strokeWidth="0.8" strokeDasharray="4 4" />
        <rect x="138" y="58" width="124" height="124" stroke="#FFFFFF" strokeWidth="1.2" transform="rotate(45 200 120)" />
        <line x1="40" y1="200" x2="360" y2="40" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="200" cy="120" r="14" fill="#FFFFFF" />
        <text x="18" y="222" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
          EXHIBITION ARCHIVE // SPEC {index}
        </text>
      </svg>
    )
  }

  // Default: 'orbital' (Steins;Gate Zero + Cobalt fusion)
  return (
    <svg viewBox="0 0 400 240" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="400" height="240" fill="#E9ECF2" />
      <circle cx="155" cy="120" r="95" stroke="#0B0C10" strokeWidth="0.9" opacity="0.5" />
      <circle cx="155" cy="120" r="64" stroke="#001EFF" strokeWidth="1.4" />
      <circle cx="255" cy="95" r="52" stroke="#0B0C10" strokeWidth="0.8" strokeDasharray="3 4" />
      <circle cx="255" cy="95" r="20" fill="#001EFF" />
      <line x1="25" y1="210" x2="355" y2="25" stroke="#001EFF" strokeWidth="1.3" />
      <line x1="155" y1="12" x2="155" y2="228" stroke="#0B0C10" strokeWidth="0.6" opacity="0.4" />
      <line x1="30" y1="120" x2="370" y2="120" stroke="#0B0C10" strokeWidth="0.6" opacity="0.4" />
      <path
        d="M155 72C157 104 171 118 203 120C171 122 157 136 155 168C153 136 139 122 107 120C139 118 153 104 155 72Z"
        fill="#0B0C10"
      />
      <rect x="280" y="182" width="102" height="28" fill="#001EFF" />
      <text x="290" y="200" fill="#FFFFFF" fontSize="11" fontFamily="JetBrains Mono, monospace">
        INDEX.{index}
      </text>
    </svg>
  )
}

/**
 * Seamless Marquee Telemetry Tape
 */
export function MarqueeTape({ items = [], reverse = false, variant = 'cobalt' }) {
  const styles =
    variant === 'cobalt'
      ? 'bg-[#001EFF] text-white border-y border-[#0B0C10]'
      : variant === 'dark'
        ? 'bg-[#0B0C10] text-white border-y border-[#001EFF]'
        : 'bg-[#F4F5F8] text-[#0B0C10] border-y border-[#0B0C10]'

  const content = items.join('   ///   ')
  return (
    <div className={`w-full overflow-hidden py-2 select-none ${styles}`}>
      <div
        className={`flex w-max whitespace-nowrap font-mono-tech text-[11px] font-semibold tracking-[0.22em] uppercase ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        <span className="pr-10">{content}   ///   </span>
        <span className="pr-10">{content}   ///   </span>
      </div>
    </div>
  )
}

