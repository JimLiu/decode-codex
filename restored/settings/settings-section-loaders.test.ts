import { describe, expect, test } from "bun:test";
import {
  createRetryablePrefetcher,
  SETTINGS_SECTION_SLUGS,
  settingsSectionPrefetchers,
} from "./settings-section-loaders";

describe("settings section loaders", () => {
  test("registers every section from the source registry", () => {
    expect(Object.keys(settingsSectionPrefetchers)).toEqual([
      ...SETTINGS_SECTION_SLUGS,
    ]);
    expect(SETTINGS_SECTION_SLUGS).toHaveLength(28);
  });

  test("deduplicates success and retries a rejected prefetch", async () => {
    let calls = 0;
    const prefetch = createRetryablePrefetcher(async () => {
      calls += 1;
      if (calls === 1) throw new Error("temporary");
    });
    await expect(prefetch()).rejects.toThrow("temporary");
    await Promise.all([prefetch(), prefetch()]);
    expect(calls).toBe(2);
  });
});
