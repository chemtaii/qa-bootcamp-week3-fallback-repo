/** Builds a case-insensitive pattern that matches the text anywhere, with regex characters escaped. */
export function containsIgnoringCase(text: string): RegExp {
  const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(escaped, 'i');
}
