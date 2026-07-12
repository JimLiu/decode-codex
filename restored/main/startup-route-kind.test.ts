// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { getStartupRouteKind } from "./startup-route-kind";

describe("getStartupRouteKind", () => {
  test("classifies desktop startup paths", () => {
    expect(getStartupRouteKind("/index.html")).toBe("home");
    expect(getStartupRouteKind("/extension/panel/new")).toBe("home");
    expect(getStartupRouteKind("/local/thread-id")).toBe("thread");
    expect(getStartupRouteKind("/remote/task-id")).toBe("remote_thread");
    expect(getStartupRouteKind("/settings")).toBeNull();
  });
});
