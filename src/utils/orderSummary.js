const SHIPPING_FEE_KURUS = 1000;
const FREE_SHIPPING_THRESHOLD_KURUS = 15000;
const turkishLiraFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
});

export function formatTurkishLira(amount) {
  return turkishLiraFormatter.format(amount);
}

export function calculateOrderSummary(cart) {
  const selectedItems = cart.filter((item) => item.selected !== false);
  const subtotalKurus = selectedItems.reduce((total, item) => {
    const price = Number(item.price);
    const quantity = Number(item.quantity) || 1;
    const priceKurus = Number.isFinite(price) && price > 0 ? Math.round(price * 100) : 0;
    return total + priceKurus * quantity;
  }, 0);
  const shippingKurus = selectedItems.length > 0 ? SHIPPING_FEE_KURUS : 0;
  const shippingDiscountKurus = subtotalKurus >= FREE_SHIPPING_THRESHOLD_KURUS
    ? shippingKurus
    : 0;

  return {
    subtotal: subtotalKurus / 100,
    shipping: shippingKurus / 100,
    shippingDiscount: shippingDiscountKurus / 100,
    total: (subtotalKurus + shippingKurus - shippingDiscountKurus) / 100,
  };
}
