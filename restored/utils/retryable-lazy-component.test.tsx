import { describe, expect, test } from "bun:test";
import type { ComponentType } from "react";
import { createRetryableLazyComponent } from "./retryable-lazy-component";

describe("createRetryableLazyComponent", () => {
  test("deduplicates successful prefetches", async () => {
    let calls = 0;
    const component: ComponentType<{ value: string }> = () => null;
    const Lazy = createRetryableLazyComponent(async () => {
      calls += 1;
      return component;
    });
    await Promise.all([Lazy.prefetch(), Lazy.prefetch()]);
    expect(calls).toBe(1);
  });

  test("clears rejected import and prefetch caches for retry", async () => {
    let calls = 0;
    const component: ComponentType = () => null;
    const Lazy = createRetryableLazyComponent(async () => {
      calls += 1;
      if (calls === 1) throw new Error("temporary");
      return component;
    });
    await expect(Lazy.prefetch()).rejects.toThrow("temporary");
    await Lazy.prefetch();
    expect(calls).toBe(2);
  });
});
