// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import {
  getNextAppPrefetchStage,
  MAX_APP_PREFETCH_STAGE,
} from "./app-prefetch-stages";

describe("app prefetch stage progression", () => {
  test("advances one idle stage at a time and caps at six", () => {
    expect(
      Array.from({ length: 8 }).reduce<number>(
        (stage) => getNextAppPrefetchStage(stage),
        0,
      ),
    ).toBe(MAX_APP_PREFETCH_STAGE);
    expect(getNextAppPrefetchStage(MAX_APP_PREFETCH_STAGE)).toBe(
      MAX_APP_PREFETCH_STAGE,
    );
  });
});
