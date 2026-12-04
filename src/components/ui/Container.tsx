import type { ReactNode } from "react";

const sizes = {
  /** Homepage and shared chrome. */
  default: "max-w-3xl",
  /** Menu pages — room for a multi-column category grid. */
  wide: "max-w-6xl",
} as const;

/** Centered content column with responsive, mobile-first horizontal padding. */
export function Container({
  children,
  className = "",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: keyof typeof sizes;
}) {
  return (
    <div className={`mx-auto w-full ${sizes[size]} px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}
