/**
 * Decorative, CSS-only blurred gradient blobs for hero/marketing sections.
 * Pure CSS (no canvas/WebGL) so it's essentially free perf-wise — safe to
 * use anywhere, unlike Hero3D which is reserved for the homepage.
 * Purely decorative: absolutely positioned, pointer-events-none, aria-hidden.
 */
export default function AmbientBackground({ tone = 'blue' }) {
  const palettes = {
    blue: ['bg-blue-400/30 dark:bg-blue-500/20', 'bg-teal-400/25 dark:bg-teal-500/15'],
    red: ['bg-red-400/20 dark:bg-red-500/15', 'bg-orange-300/20 dark:bg-orange-500/10'],
    slate: ['bg-slate-400/20 dark:bg-slate-500/15', 'bg-blue-300/15 dark:bg-blue-500/10'],
  };
  const [a, b] = palettes[tone] || palettes.blue;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className={`absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-3xl ambient-float-slow ${a}`} />
      <div className={`absolute top-1/3 -right-20 w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-3xl ambient-float-slower ${b}`} />
    </div>
  );
}
