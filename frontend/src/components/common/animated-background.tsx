/**
 * Decorative, GPU-friendly ambient background: aurora blobs + grid.
 * Pure CSS animation (see globals.css keyframes), pointer-events disabled.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px] animate-float" />
      <div className="absolute bottom-0 right-0 size-[34rem] translate-x-1/3 translate-y-1/3 rounded-full bg-chart-2/10 blur-[120px]" />
      <div className="absolute left-0 top-1/3 size-[28rem] -translate-x-1/3 rounded-full bg-chart-4/10 blur-[120px]" />
    </div>
  );
}
