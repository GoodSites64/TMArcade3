/**
 * LocalStorage helpers that never throw. Storage can be blocked in private
 * browsing modes or by browser settings, so the interface must keep working
 * for the current session even when reads or writes fail.
 */
export function readStringArray(key: string): string[] {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seen = new Set<string>();
    const values: string[] = [];

    for (const item of parsed) {
      if (typeof item !== 'string' || item.length === 0 || seen.has(item)) continue;
      seen.add(item);
      values.push(item);
    }

    return values;
  } catch {
    return [];
  }
}

export function writeStringArray(key: string, values: readonly string[]): void {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(key, JSON.stringify(values));
  } catch {
    // Storage is unavailable; in-memory state still works for this session.
  }
}
