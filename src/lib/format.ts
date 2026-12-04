import type { Locale } from "@/content/i18n/config";

/**
 * Formats a verified numeric price for display.
 * When the source prints no currency, render a plain locale-grouped number —
 * never invent a currency code.
 */
export function formatPrice(
  amount: number,
  currency: string | undefined,
  locale: Locale,
): string {
  if (currency) {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(amount);
}
