// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js

import {
  hasRateLimitWindow,
  MONTH_MINUTES,
  WEEK_MINUTES,
} from "../../utils/rate-limit-status/windows";
import type { RateLimitBucket } from "../../utils/rate-limit-status/types";

export type UsageRateLimitEntry = {
  limitName?: string | null;
  snapshot: {
    primary?: RateLimitBucket | null;
    secondary?: RateLimitBucket | null;
  };
};

export type UsageRateLimitRow = {
  bucket: RateLimitBucket;
  key: string;
  limitName?: string | null;
};

const FIVE_HOURS_MINUTES = 300;

export function buildUsageRateLimitRows({
  entry,
  keyPrefix,
}: {
  entry: UsageRateLimitEntry;
  keyPrefix: string;
}): UsageRateLimitRow[] {
  const buckets = [
    { bucket: entry.snapshot.primary, role: "primary" as const },
    { bucket: entry.snapshot.secondary, role: "secondary" as const },
  ]
    .filter(
      (
        candidate,
      ): candidate is {
        bucket: RateLimitBucket;
        role: "primary" | "secondary";
      } => hasRateLimitWindow(candidate.bucket),
    )
    .sort(
      (left, right) =>
        (left.bucket.windowDurationMins ?? 0) -
        (right.bucket.windowDurationMins ?? 0),
    );
  if (buckets.length === 0) return [];

  const keyCounts = new Map<string, number>();
  return buckets.map(({ bucket, role }, index) => {
    const baseKey = getUsageRateLimitWindowKey(bucket, role, index);
    const duplicateIndex = keyCounts.get(baseKey) ?? 0;
    keyCounts.set(baseKey, duplicateIndex + 1);
    return {
      key: `${keyPrefix}-${
        duplicateIndex === 0 ? baseKey : `${baseKey}-${role}`
      }`,
      bucket,
      limitName: entry.limitName,
    };
  });
}

function getUsageRateLimitWindowKey(
  bucket: RateLimitBucket,
  role: "primary" | "secondary",
  index: number,
): string {
  const durationMinutes = bucket.windowDurationMins ?? 0;
  if (Math.abs(durationMinutes - FIVE_HOURS_MINUTES) <= 1) {
    return "five-hour";
  }
  if (Math.abs(durationMinutes - WEEK_MINUTES) <= 1) return "weekly";
  if (Math.abs(durationMinutes - MONTH_MINUTES) <= 1) return "monthly";
  return `${role}-${index}-${durationMinutes}`;
}

export function initUsageRateLimitRowsChunk(): void {}
