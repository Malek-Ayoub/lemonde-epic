import type { Metadata } from "next";
import { Inter, Noto_Kufi_Arabic } from "next/font/google";
import "../../globals.css";

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const arabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  variable: "--font-ar",
  display: "swap",
});

/**
 * Admin navigations may block on auth/session — not part of the public instant UX.
 * Note: this only opts out navigations *into* this layout from outside. Sibling
 * page navigations under /admin still validate each page segment — those pages
 * also export `instant = false`.
 */
export const instant = false;

export const metadata: Metadata = {
  title: {
    default: "لوحة التحكم — LE MONDE × EPIC",
    template: "%s — لوحة التحكم",
  },
  robots: { index: false, follow: false },
};

/** Standalone Arabic admin shell (outside the public locale tree). */
export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${body.variable} ${arabic.variable} h-full`}>
      <body className="min-h-full bg-background font-arabic text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
