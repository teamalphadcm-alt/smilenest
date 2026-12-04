/* SQLite has no list columns, so string lists (related services, SEO
   keywords) are stored as JSON text. These convert at the database edge. */

export function toList(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const v = JSON.parse(value);
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export const fromList = (list: string[]) => JSON.stringify(list);

/** Filter for "this JSON list contains `item`" (exact match on the quoted value). */
export const listHas = (item: string) => ({ contains: JSON.stringify(item) });
