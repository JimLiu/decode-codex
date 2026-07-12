// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { formatAppServerFatalErrorMessage } from "./app-server-fatal-error-model";

describe("app-server fatal error boundary", () => {
  test("preserves Error and string messages", () => {
    expect(formatAppServerFatalErrorMessage(new Error("boom"))).toBe("boom");
    expect(formatAppServerFatalErrorMessage("raw failure")).toBe("raw failure");
  });

  test("renders structured payloads deterministically", () => {
    expect(
      formatAppServerFatalErrorMessage({ code: 42, reason: "bad config" }),
    ).toBe('{\n  "code": 42,\n  "reason": "bad config"\n}');
  });
});
