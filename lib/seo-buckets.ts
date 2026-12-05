/* Rank buckets shared by the admin dashboard and the weekly report. */
export const BUCKETS = ["Top 3", "Top 10", "Top 20", "Top 50", "Not ranking", "Not yet tracked"] as const;
export type Bucket = (typeof BUCKETS)[number];

/** `checked` = at least one rank check exists; position null = not found in the checked results. */
export function bucketFor(position: number | null | undefined, checked: boolean): Bucket {
  if (!checked) return "Not yet tracked";
  if (position == null) return "Not ranking";
  if (position <= 3) return "Top 3";
  if (position <= 10) return "Top 10";
  if (position <= 20) return "Top 20";
  if (position <= 50) return "Top 50";
  return "Not ranking";
}

/** Positive = moved up (e.g. 12 → 8 is +4). null when either side is missing. */
export function positionChange(current: number | null | undefined, previous: number | null | undefined) {
  if (current == null || previous == null) return null;
  return previous - current;
}
