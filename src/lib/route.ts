/**
 * Decode a single route parameter.
 *
 * React Router returns raw (undecoded) params; this helper handles IDs
 * containing special characters such as `#TRX-...`.
 */
export function decodeParam(value?: string): string | undefined {
  if (!value) return undefined;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}
