// Shape of the UI dictionary. Restaurant/menu content lives separately
// in `src/content/restaurants` — this file only covers shared interface copy.

export interface Dictionary {
  metadata: {
    siteName: string;
    /** Combined destination wordmark, e.g. "LE MONDE × EPIC". */
    wordmark: string;
    /** Short, factual descriptor of the shared destination. */
    tagline: string;
    description: string;
  };
  common: {
    skipToContent: string;
    languageSwitcherLabel: string;
    backToHome: string;
  };
  home: {
    /** Small overline above the hero headline. */
    heroEyebrow: string;
    /** Hero headline, split across two editorial lines. */
    heroTitleTop: string;
    heroTitleBottom: string;
    /** Supporting description beneath the headline. */
    heroLede: string;
    /** Heading for the restaurant-choice section. */
    destinationsLabel: string;
    /** Call-to-action label for entering a restaurant menu. */
    enterMenu: string;
  };
  menu: {
    categoriesNavLabel: string;
    menuLabel: string;
    switchRestaurantLabel: string;
    /** Shown when a dish has no verified source price. */
    priceUnavailable: string;
    /** Accessibility label for the first-page scroll-down cue. */
    scrollDownHint: string;
  };
}
