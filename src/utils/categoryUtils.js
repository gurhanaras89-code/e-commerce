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
