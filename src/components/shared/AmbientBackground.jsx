/**
 * "Wayfinding" ambient background — a quiet, editorial contour/route motif that
 * echoes Novitae's logo (a network of waypoints) and the app's job: finding a
 * path to care. Pure inline SVG, so it's free perf-wise and crisp at any size.
 * Purely decorative: absolutely positioned, pointer-events-none, aria-hidden.
 *
 * `tone` tints the motif: 'blue' (primary), 'teal' (accent), or 'slate'.
 */
export default function AmbientBackground({ tone = 'blue' }) {
  const stroke =
    tone === 'teal'
      ? 'hsl(var(--accent))'
      : tone === 'slate'
      ? 'hsl(var(--muted-foreground))'
      : 'hsl(var(--primary))';

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Soft wash so the hero text always stays legible over the motif */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 80% at 50% -10%, hsl(var(--primary) / 0.06), transparent 60%)',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1200 600"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke={stroke} strokeWidth="1" fill="none" opacity="0.14">
          {/* Flowing contour lines — like a topographic map of routes */}
          <path d="M-50 140 C 220 60, 420 230, 700 150 S 1150 70, 1300 180" />
          <path d="M-50 210 C 220 130, 420 300, 700 220 S 1150 140, 1300 250" />
          <path d="M-50 300 C 240 210, 460 390, 720 300 S 1150 220, 1300 330" />
          <path d="M-50 400 C 260 320, 480 500, 760 400 S 1160 320, 1300 430" />
          <path d="M-50 500 C 260 430, 500 600, 780 500 S 1160 430, 1300 540" />
        </g>
        {/* A few waypoint nodes sitting on the routes */}
        <g fill={stroke} opacity="0.5">
          <circle cx="220" cy="131" r="3.5" />
          <circle cx="700" cy="220" r="3.5" />
          <circle cx="760" cy="400" r="3.5" />
          <circle cx="480" cy="296" r="3.5" />
        </g>
        <g stroke={stroke} strokeWidth="1" opacity="0.28">
          <circle cx="220" cy="131" r="10" fill="none" />
          <circle cx="760" cy="400" r="10" fill="none" />
        </g>
      </svg>
    </div>
  );
}
