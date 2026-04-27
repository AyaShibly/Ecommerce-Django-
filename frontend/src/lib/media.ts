import { API_URL } from "./env";

const apiOrigin = (() => {
  try {
    return new URL(API_URL).origin;
  } catch {
    return "";
  }
})();

export function mediaUrl(path: string | null | undefined) {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("/assets/")) {
    return path;
  }
  if (path.startsWith("/media/")) {
    return `${apiOrigin}${path}`;
  }
  if (path.startsWith("media/")) {
    return `${apiOrigin}/${path}`;
  }
  if (path.startsWith("products/")) {
    return `${apiOrigin}/media/${path}`;
  }
  return path;
}
