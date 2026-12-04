"use client";

/**
 * Simple bounce arrow at the bottom — only shown on the first menu page.
 */
export function ScrollDownHint({
  visible,
  label,
  onClick,
}: {
  visible: boolean;
  label: string;
  onClick: () => void;
}) {
  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="absolute inset-x-0 bottom-8 z-30 mx-auto flex h-11 w-11 items-center justify-center text-white/80"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-7 animate-bounce motion-reduce:animate-none"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 5v14" />
        <path d="M6 13l6 6 6-6" />
      </svg>
    </button>
  );
}
