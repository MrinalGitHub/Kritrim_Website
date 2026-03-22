/**
 * Dynamic Date Freshness Logic
 *
 * Articles are assigned virtual "published" dates that automatically shift
 * to always appear fresh. The logic works as follows:
 *
 * 1. Articles are ordered by their actual publishedAt (oldest first = index 0).
 * 2. The most recent 2-3 articles get dates aligned to "today" and recent days.
 * 3. The remaining articles are spread backwards over ~15-day periods,
 *    anchored to the 27th of each month.
 *
 * This ensures visitors always see fresh-looking content regardless of when
 * they visit the site.
 */

/**
 * Compute dynamic publish dates for an array of resources.
 * Resources should be passed in their display order (newest first from DB).
 *
 * @param count - Total number of resources to assign dates to
 * @param now - Current date (defaults to Date.now())
 * @returns Array of Date objects, index 0 = newest (closest to today)
 */
export function computeFreshDates(count: number, now?: Date): Date[] {
  const today = now || new Date();
  const dates: Date[] = [];

  if (count === 0) return dates;

  // The most recent 2-3 articles get dates near "today"
  // We'll assign the latest article to today, then go back 2-3 days each
  const recentCount = Math.min(count, count <= 4 ? 2 : 3);

  // Recent articles: today, today-2, today-5 (small gaps for realism)
  const recentGaps = [0, 2, 5];
  for (let i = 0; i < recentCount; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - (recentGaps[i] || (i * 3)));
    d.setHours(9 + (i * 2), 0, 0, 0); // Vary the hour for realism
    dates.push(d);
  }

  // Remaining articles spread backwards, anchored to the 27th of each month
  const remaining = count - recentCount;
  if (remaining > 0) {
    // Find the most recent 27th before the last recent article's date
    let anchor = new Date(dates[dates.length - 1]);
    anchor.setDate(anchor.getDate() - 3); // Start a few days before the last recent article

    // Find the previous 27th
    if (anchor.getDate() >= 27) {
      anchor.setDate(27);
    } else {
      anchor.setMonth(anchor.getMonth() - 1);
      anchor.setDate(27);
    }
    anchor.setHours(10, 0, 0, 0);

    // Distribute remaining articles: ~2-3 per 15-day period going backwards
    // Each "period" is anchored to the 27th, then the 12th (27-15) of each month
    const articlesPerPeriod = 2;
    let periodStart = new Date(anchor);

    for (let i = 0; i < remaining; i++) {
      const posInPeriod = i % articlesPerPeriod;
      const periodIndex = Math.floor(i / articlesPerPeriod);

      // Move back by periods (each period is ~15 days)
      const baseDate = new Date(periodStart);
      baseDate.setDate(baseDate.getDate() - (periodIndex * 15));

      // Within a period, spread articles 2-4 days apart
      const dayOffset = posInPeriod * 3;
      baseDate.setDate(baseDate.getDate() - dayOffset);

      // Vary hours for realism
      baseDate.setHours(8 + (posInPeriod * 3) + (periodIndex % 3), 15 * (posInPeriod + 1), 0, 0);

      dates.push(baseDate);
    }
  }

  return dates;
}

/**
 * Apply fresh dates to an array of resource objects.
 * Resources should be sorted newest-first (desc by publishedAt).
 * Returns a new array with publishedAt replaced by computed fresh dates.
 */
export function applyFreshDates<T extends { publishedAt: Date | string | null }>(
  resources: T[],
  now?: Date
): T[] {
  if (resources.length === 0) return resources;

  const freshDates = computeFreshDates(resources.length, now);

  return resources.map((resource, index) => ({
    ...resource,
    publishedAt: freshDates[index] || resource.publishedAt,
  }));
}
