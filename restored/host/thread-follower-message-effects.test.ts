// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { THREAD_FOLLOWER_PROXY_DESCRIPTORS } from "./thread-follower-message-model";

describe("thread follower message descriptors", () => {
  test("maps every request to its exact host method and response channel", () => {
    expect(THREAD_FOLLOWER_PROXY_DESCRIPTORS).toHaveLength(12);
    for (const descriptor of THREAD_FOLLOWER_PROXY_DESCRIPTORS) {
      expect(descriptor.requestType.endsWith("-request")).toBe(true);
      expect(descriptor.hostMethod.endsWith("-for-host")).toBe(true);
      expect(descriptor.responseType.endsWith("-response")).toBe(true);
      expect(descriptor.responseType).toBe(
        descriptor.requestType.replace(/-request$/, "-response"),
      );
    }
  });
});
