import Link from "next/link";
import { logoutAction } from "@/lib/admin/actions";

export function AdminShell({
  children,
  title,
  breadcrumbs,
}: {
  children: React.ReactNode;
  title: string;
  breadcrumbs?: { href: string; label: string }[];
}) {
  return (
    <div className="min-h-full">
      <header className="border-b border-hairline bg-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="min-w-0">
            <p className="text-xs tracking-[0.18em] text-muted uppercase">
              LE MONDE × EPIC
            </p>
            <h1 className="mt-1 truncate text-lg font-bold text-foreground">
              {title}
            </h1>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded border border-hairline px-3 py-2 text-sm text-muted hover:border-foreground hover:text-foreground"
            >
              تسجيل الخروج
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="مسار التنقل" className="mb-6 flex flex-wrap gap-2 text-sm text-muted">
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {index > 0 ? <span aria-hidden="true">/</span> : null}
                <Link href={crumb.href} className="hover:text-foreground">
                  {crumb.label}
                </Link>
              </span>
            ))}
          </nav>
        ) : null}
        {children}
      </div>
    </div>
  );
}
