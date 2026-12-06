const DEMO_PRICE_SCALE = 1_000;

const ngnFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

/**
 * DummyJSON provides sample prices, not live Nigerian prices.
 * The scale is only for illustrative NGN display in this prototype.
 */
export function formatCurrency(samplePrice: number): string {
  return ngnFormatter.format(samplePrice * DEMO_PRICE_SCALE);
}