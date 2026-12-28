function normalizeText(value) {
  return String(value ?? "")
    .trim()
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getGenderValue(category) {
  const gender = category.gender;
  if (typeof gender === "string" || typeof gender === "number") return String(gender);
  return gender?.code ?? gender?.name ?? gender?.title ?? "";
}

export function getCategoryTitle(category) {
  return category.title ?? category.name ?? category.code ?? "Category";
}

export function getCategoryGender(category) {
  const gender = normalizeText(getGenderValue(category));
  if (["k", "kadin", "woman", "women", "female"].includes(gender)) return "kadin";
  if (["e", "erkek", "man", "men", "male"].includes(gender)) return "erkek";
  return gender;
}

export function getCategoryPath(category) {
  const gender = getCategoryGender(category);
  const name = normalizeText(category.title ?? category.name ?? category.code);
  if (!gender || !name || category.id == null) return null;
  return `/shop/${gender}/${name}/${category.id}`;
}

function getProductSlug(name) {
  return String(name ?? "")
    .trim()
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "product";
}

export function getProductDetailPath(product, categories = [], route = {}) {
  const categoryId = product.category_id ?? route.categoryId;
  const routeMatchesProduct = route.categoryId
    && (product.category_id == null || String(product.category_id) === String(route.categoryId));
  const category = routeMatchesProduct
    ? { id: route.categoryId, gender: route.gender, title: route.categoryName }
    : categories.find((item) => String(item.id) === String(categoryId));
  const categoryGender = category ? getCategoryGender(category) : "";
  const gender = categoryGender || "unisex";
  const categoryName = normalizeText(category?.title ?? category?.name) || "uncategorized";
  const resolvedCategoryId = category?.id ?? categoryId ?? "0";

  return `/shop/${gender}/${categoryName}/${encodeURIComponent(resolvedCategoryId)}/${getProductSlug(product.name)}/${encodeURIComponent(product.id)}`;
}

export function getTopCategories(categories, limit = 5) {
  return [...categories]
    .sort((left, right) => {
      const leftRating = Number(left.rating_value ?? left.rating);
      const rightRating = Number(right.rating_value ?? right.rating);
      return (Number.isFinite(rightRating) ? rightRating : -Infinity)
        - (Number.isFinite(leftRating) ? leftRating : -Infinity);
    })
    .slice(0, limit);
}
