/**
 * Page-loading indicator: a white infinity (∞) trail on the navy theme.
 * A bright head dot travels the lemniscate path, followed by a fading
 * trail of smaller dots — like a spark of light looping forever.
 * Pure SVG/SMIL, so it animates with no JavaScript timers.
 */
const TRAIL_PATH =
  'M 110 55 C 135 15, 195 15, 195 55 C 195 95, 135 95, 110 55 C 85 15, 25 15, 25 55 C 25 95, 85 95, 110 55 Z'

const TRAIL_DOTS = [
  { r: 6, opacity: 1 },
  { r: 5, opacity: 0.85 },
  { r: 4.2, opacity: 0.65 },
  { r: 3.5, opacity: 0.5 },
  { r: 2.9, opacity: 0.38 },
  { r: 2.3, opacity: 0.28 },
  { r: 1.8, opacity: 0.2 },
  { r: 1.3, opacity: 0.13 },
]

export function InfinityTrailLoader({ label = 'Loading…' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-label={label}
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-10"
    >
      <svg
        width="220"
        height="110"
        viewBox="0 0 220 110"
        fill="none"
        aria-hidden="true"
        className="max-w-full drop-shadow-[0_0_8px_rgba(255,255,255,0.85)]"
      >
        {/* Faint full loop underneath the trail */}
        <path d={TRAIL_PATH} stroke="rgba(255,255,255,0.22)" strokeWidth="3" strokeLinecap="round" />
        {/* Travelling white trail: head dot + fading followers */}
        {TRAIL_DOTS.map((dot, i) => (
          <circle key={i} r={dot.r} fill="#ffffff" opacity={dot.opacity}>
            <animateMotion
              dur="2.2s"
              begin={`${-i * 0.09}s`}
              repeatCount="indefinite"
              path={TRAIL_PATH}
            />
          </circle>
        ))}
      </svg>
      <p className="text-sm font-medium tracking-[0.25em] text-white/80 uppercase">{label}</p>
    </div>
  )
}
