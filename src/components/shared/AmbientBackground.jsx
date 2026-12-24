/**
 * Vibrant gradient-glow backdrop for hero/marketing sections — modern, energetic,
 * and theme-aware. Pure CSS, decorative only (pointer-events-none, aria-hidden).
 *
 * `tone`: 'blue' (brand), 'warm' (red/amber for emergency surfaces), 'slate'.
 */
export default function AmbientBackground({ tone = 'blue' }) {
  const glows =
    tone === 'warm'
      ? ['hsl(0 84% 60% / 0.28)', 'hsl(28 92% 55% / 0.22)']
      : tone === 'slate'
      ? ['hsl(222 89% 60% / 0.22)', 'hsl(189 94% 50% / 0.16)']
      : ['hsl(222 89% 60% / 0.30)', 'hsl(189 94% 50% / 0.26)'];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none" aria-hidden="true">
      {/* Vibrant color glows */}
      <div
        className="absolute -top-32 -left-24 w-[32rem] h-[32rem] rounded-full blur-3xl ambient-float-slow"
        style={{ background: `radial-gradient(circle, ${glows[0]}, transparent 70%)` }}
      />
      <div
        className="absolute -top-16 right-[-8rem] w-[28rem] h-[28rem] rounded-full blur-3xl ambient-float-slower"
        style={{ background: `radial-gradient(circle, ${glows[1]}, transparent 70%)` }}
      />
      {/* Fine dotted grid for a modern, techy texture */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--primary) / 0.5) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(130% 90% at 50% 0%, black, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(130% 90% at 50% 0%, black, transparent 72%)',
        }}
      />
    </div>
  );
}
