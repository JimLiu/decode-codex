// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { collectAndDispatchAppStateSnapshot } from "./app-state-snapshot-message-effect";

describe("app-state snapshot message effect", () => {
  test("forwards non-null snapshots with the original request id", async () => {
    const calls: unknown[][] = [];
    await collectAndDispatchAppStateSnapshot(
      { hostId: "remote", reason: "diagnostics", requestId: "request-1" },
      async (method, params) => {
        calls.push([method, params]);
        return { app: "ready" };
      },
      (type, payload) => calls.push([type, payload]),
    );
    expect(calls).toEqual([
      [
        "collect-app-state-snapshot-for-host",
        { hostId: "remote", reason: "diagnostics" },
      ],
      [
        "electron-app-state-snapshot-response",
        { requestId: "request-1", fields: { app: "ready" } },
      ],
    ]);
  });

  test("does not respond when the host has no snapshot", async () => {
    const responses: unknown[] = [];
    await collectAndDispatchAppStateSnapshot(
      { hostId: "local", reason: null, requestId: "request-2" },
      async () => null,
      (...args) => responses.push(args),
    );
    expect(responses).toEqual([]);
  });
});
