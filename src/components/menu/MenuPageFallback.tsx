/**
 * Neutral placeholder while a menu page's content is resolving.
 * Mirrors the full-page vertical slide so layout does not jump.
 */
export function MenuPageFallback() {
  return (
    <div
      aria-hidden="true"
      className="h-[100dvh] animate-pulse bg-[var(--menu-surface,#2c3542)] motion-reduce:animate-none"
    >
      <div className="h-[32%] min-h-[9.5rem] bg-white/5" />
      <div className="flex flex-col px-6 py-8">
        <div className="mx-auto h-8 w-40 rounded-sm bg-white/10" />
        <div className="mx-auto mt-4 h-px w-48 bg-white/15" />
        <div className="mt-8 grid grid-cols-2 gap-4">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="h-5 rounded-sm bg-white/10" />
          ))}
        </div>
      </div>
    </div>
  );
}
