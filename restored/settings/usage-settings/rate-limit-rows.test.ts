// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { buildUsageRateLimitRows } from "./rate-limit-rows";

describe("buildUsageRateLimitRows", () => {
  test("sorts and names standard rate-limit windows", () => {
    const rows = buildUsageRateLimitRows({
      entry: {
        limitName: "core",
        snapshot: {
          primary: { windowDurationMins: 10080 },
          secondary: { windowDurationMins: 300 },
        },
      },
      keyPrefix: "core",
    });
    expect(rows.map(({ key }) => key)).toEqual([
      "core-five-hour",
      "core-weekly",
    ]);
  });
});
