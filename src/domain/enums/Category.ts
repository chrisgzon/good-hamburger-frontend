/**
 * Mirrors GoodHamburger.Domain.EnumCategoriesId on the backend.
 */
export enum CategoryId {
  Sandwiches = 1,
  Extras = 2,
}

/**
 * Mirrors GoodHamburger.Domain.EnumExtraProductsId.
 * The backend identifies the upsell items ("Fries", "Soft drink") by their
 * fixed seed-data ids to decide which discount tier applies. We mirror that
 * same convention here purely to drive an instant client-side preview;
 * the authoritative discount is always whatever the API returns.
 */
export const ExtraProductId = {
  Fries: 4,
  SoftDrink: 5,
} as const;
