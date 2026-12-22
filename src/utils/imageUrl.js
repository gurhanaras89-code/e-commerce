import apiClient from "../services/apiClient.js";

function getImageValue(source) {
  if (typeof source === "string") return source.trim();
  if (Array.isArray(source)) return getImageValue(source[0]);
  if (source && typeof source === "object") {
    return getImageValue(source.url ?? source.src ?? source.path);
  }
  return "";
}

export function getImageUrl(record) {
  const candidates = [
    record?.img,
    record?.image,
    record?.imageUrl,
    record?.image_url,
    record?.images,
  ];

  for (const candidate of candidates) {
    const value = getImageValue(candidate);
    if (!value) continue;

    const url = normalizeImageUrl(value);
    if (url) return url;
  }

  return "";
}

export function normalizeImageUrl(source) {
  const value = getImageValue(source);
  if (!value) return "";

  try {
    const url = new URL(value, apiClient.defaults.baseURL);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}
