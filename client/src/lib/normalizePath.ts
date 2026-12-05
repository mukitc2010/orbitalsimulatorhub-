/**
 * Path key used for route matching and the page-title map.
 * Netlify serves many routes with a trailing slash; the map and wouter
 * patterns are stored without one. "/" is preserved.
 */
export function normalizePath(path: string): string {
  const withoutSuffix = path.split("?")[0].split("#")[0];
  if (withoutSuffix.length > 1 && withoutSuffix.endsWith("/")) {
    return withoutSuffix.replace(/\/+$/, "") || "/";
  }
  return withoutSuffix || "/";
}
