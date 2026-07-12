// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { updateRemoteHostedPipHiddenThreadIds } from "./state";

describe("updateRemoteHostedPipHiddenThreadIds", () => {
  test("adds hidden threads once and keeps them sorted", () => {
    expect(updateRemoteHostedPipHiddenThreadIds(["b"], "a", false)).toEqual([
      "a",
      "b",
    ]);
    expect(updateRemoteHostedPipHiddenThreadIds(["a"], "a", false)).toEqual([
      "a",
    ]);
  });

  test("removes threads when they become visible", () => {
    expect(updateRemoteHostedPipHiddenThreadIds(["a", "b"], "a", true)).toEqual(
      ["b"],
    );
    expect(updateRemoteHostedPipHiddenThreadIds(["a"], null, true)).toEqual([
      "a",
    ]);
  });
});
