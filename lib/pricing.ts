export function paiseToRupees(paise?: number | null): number | null {
  if (typeof paise !== "number" || Number.isNaN(paise) || paise <= 0) {
    return null;
  }
  return paise > 500 && paise % 100 === 0 ? Math.round(paise / 100) : paise;
}

export function parsePriceRupees(price: string | number): number {
  if (typeof price === "number") return price;
  return parseInt(String(price).replace(/[^\d]/g, ""), 10) || 0;
}

export function formatInr(rupees: number): string {
  return `₹${Math.round(rupees).toLocaleString("en-IN")}`;
}

export function getDiscountPercent(
  priceRupees: number,
  mrpRupees?: number | null
): number | null {
  if (!mrpRupees || mrpRupees <= priceRupees || priceRupees <= 0) {
    return null;
  }
  const pct = Math.round(((mrpRupees - priceRupees) / mrpRupees) * 100);
  return pct > 0 ? pct : null;
}

export function getProductPricing(
  price: string | number,
  mrp?: string | number | null,
  mrpInPaise?: number | null
) {
  const numericPrice = parsePriceRupees(price);
  const formattedPrice =
    typeof price === "string" && price.trim() ? price : formatInr(numericPrice);

  let numericMrp: number | null = null;
  if (typeof mrpInPaise === "number" && mrpInPaise > 0) {
    numericMrp = Math.round(mrpInPaise / 100);
  } else if (mrp !== undefined && mrp !== null && String(mrp).trim() !== "") {
    const parsed = parsePriceRupees(mrp);
    numericMrp = parsed > 0 ? parsed : null;
  }

  const discountPercent = getDiscountPercent(numericPrice, numericMrp);
  const formattedMrp =
    discountPercent && numericMrp ? formatInr(numericMrp) : null;

  return {
    numericPrice,
    formattedPrice,
    numericMrp: discountPercent ? numericMrp : null,
    formattedMrp,
    discountPercent,
  };
}
