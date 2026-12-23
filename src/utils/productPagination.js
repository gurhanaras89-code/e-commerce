export const PRODUCTS_PER_PAGE = 25;

export function getProductPagination(search) {
  const searchParams = new URLSearchParams(search);
  const requestedOffset = Number(searchParams.get("offset"));
  const offset = Number.isSafeInteger(requestedOffset) && requestedOffset >= 0
    ? Math.floor(requestedOffset / PRODUCTS_PER_PAGE) * PRODUCTS_PER_PAGE
    : 0;

  return { limit: PRODUCTS_PER_PAGE, offset };
}

export function getCurrentProductPage(offset, limit = PRODUCTS_PER_PAGE) {
  return Math.floor(offset / limit) + 1;
}

export function getProductPageOffset(page, limit = PRODUCTS_PER_PAGE) {
  return Math.max(0, page - 1) * limit;
}

export function getProductPageCount(total, limit = PRODUCTS_PER_PAGE) {
  return Math.ceil(Math.max(0, total) / limit);
}
