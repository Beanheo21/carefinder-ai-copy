/**
 * Bold, vibrant page header band — gives every screen the same energy as the
 * Home hero (gradient, glow, dotted texture) instead of a plain white title.
 * `tone`: 'brand' (blue→cyan), 'emergency' (red→rose), 'slate' (dark).
 */
export default function PageHero({ icon: Icon, title, subtitle, children, tone = 'brand' }) {
  const bg =
    tone === 'emergency'
      ? 'bg-gradient-to-br from-red-600 via-red-600 to-rose-500'
      : tone === 'slate'
      ? 'bg-slate-950'
      : 'bg-gradient-to-br from-blue-600 via-blue-600 to-cyan-500';

  return (
    <section className={`relative overflow-hidden text-white ${bg}`}>
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute -top-24 -right-16 h-72 w-72 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.25), transparent 70%)' }}
        />
        <div
          className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.14), transparent 70%)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage: 'radial-gradient(120% 100% at 50% 0%, black, transparent 78%)',
            WebkitMaskImage: 'radial-gradient(120% 100% at 50% 0%, black, transparent 78%)',
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 pt-10 pb-11 text-center">
        {Icon && (
          <div className="inline-flex w-14 h-14 rounded-2xl bg-white/15 ring-1 ring-white/25 items-center justify-center mb-4 backdrop-blur-sm">
            <Icon className="w-7 h-7 text-white" />
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{title}</h1>
        {subtitle && <p className="mt-3 text-white/85 max-w-xl mx-auto leading-relaxed">{subtitle}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
