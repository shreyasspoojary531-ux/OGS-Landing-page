const CHAR_SHIFT = 7

/**
 * Encodes an email address into shifted char codes on the server so the raw
 * address never appears in static HTML or serialized RSC payloads.
 */
export function encodeEmail(email: string): number[] {
  return Array.from(email).map((ch) => ch.charCodeAt(0) + CHAR_SHIFT)
}

export function decodeEmail(codes: ReadonlyArray<number>): string {
  return codes.map((code) => String.fromCharCode(code - CHAR_SHIFT)).join('')
}
