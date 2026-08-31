const KEY = "thiqti_compare";

export function loadCompareIds(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string" && x.length > 0);
  } catch {
    return [];
  }
}

function writeCompare(ids: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    /* ignore */
  }
}

export function toggleCompare(id: string): string[] {
  const ids = loadCompareIds();
  const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
  writeCompare(next);
  return next;
}

export function removeCompare(id: string): string[] {
  const next = loadCompareIds().filter((x) => x !== id);
  writeCompare(next);
  return next;
}

export function clearCompare(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

export function isCompared(id: string): boolean {
  return loadCompareIds().includes(id);
}

export function setCompareSelection(ids: string[]): string[] {
  const unique = [...new Set(ids)].filter((x): x is string => typeof x === "string");
  writeCompare(unique.slice(0, 6));
  return unique.slice(0, 6);
}