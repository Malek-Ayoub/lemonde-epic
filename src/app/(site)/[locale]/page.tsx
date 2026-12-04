import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/content/i18n/config";
import { getDictionary } from "@/content/i18n";
import { getAllRestaurants } from "@/content/restaurants";
import { DestinationTree } from "@/components/home/DestinationTree";

type LocaleParams = Promise<{ locale: string }>;

/**
 * Homepage — app-style destination picker:
 * one headline, a forked tree, two buttons into Le Monde / Epic.
 *
 * Suspense: when Supabase is configured, restaurant data reads cookies()
 * via the server client — Cache Components requires a boundary so the
 * route can still ship an instant shell (same pattern as menu pages).
 */
export default function HomePage({ params }: { params: LocaleParams }) {
  return (
    <Suspense fallback={<HomePageFallback />}>
      <HomePageContent params={params} />
    </Suspense>
  );
}

async function HomePageContent({ params }: { params: LocaleParams }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const activeLocale: Locale = locale;
  const dict = getDictionary(activeLocale);
  const restaurants = await getAllRestaurants();

  return (
    <DestinationTree
      restaurants={restaurants}
      locale={activeLocale}
      dict={dict}
    />
  );
}

/** Deterministic placeholder matching the home hero atmosphere. */
function HomePageFallback() {
  return (
    <section
      aria-hidden="true"
      className="relative flex min-h-[calc(100dvh-5.25rem)] flex-col items-center justify-center overflow-hidden px-5 py-8 sm:min-h-[calc(100dvh-7rem)] sm:px-8"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#1a1a1a]" />
        <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,rgba(115,147,179,0.18)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(70%_50%_at_50%_85%,rgba(243,183,98,0.16)_0%,transparent_55%)]" />
      </div>
      <div className="w-full max-w-md animate-pulse space-y-3 text-center motion-reduce:animate-none">
        <div className="mx-auto h-8 w-48 rounded-sm bg-white/10" />
        <div className="mx-auto h-8 w-56 rounded-sm bg-white/10" />
        <div className="mx-auto mt-2 h-4 w-64 rounded-sm bg-white/5" />
        <div className="mx-auto mt-10 flex w-full max-w-sm justify-between gap-4">
          <div className="h-14 flex-1 rounded-sm bg-white/10" />
          <div className="h-14 flex-1 rounded-sm bg-white/10" />
        </div>
      </div>
    </section>
  );
}
