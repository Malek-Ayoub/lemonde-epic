const ARABIC_SCRIPT = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;

export interface TextMeta {
  /** BCP-47 language of this run of text (not of the page). */
  lang: "ar" | "en";
  /** Natural direction of this run of text. */
  dir: "rtl" | "ltr";
  isArabic: boolean;
}

/**
 * Menu content is printed in Arabic even on the English page (English names are
 * only supplied where the source menu has them). Describing each run of text by
 * its own script lets us pick the Arabic typeface, the right direction and the
 * correct language tag regardless of the page locale.
 */
export function textMeta(text: string): TextMeta {
  const isArabic = ARABIC_SCRIPT.test(text);
  return isArabic
    ? { lang: "ar", dir: "rtl", isArabic: true }
    : { lang: "en", dir: "ltr", isArabic: false };
}
