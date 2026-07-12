import { describe, expect, it } from "bun:test";

import {
  requireConversationOrClientThreadId,
  resolveLocalConversationRouteView,
} from "./route-model";

const base = {
  conversationExists: true,
  conversationId: "conversation-1",
  conversationWasLoaded: true,
  hostAvailability: "available",
  pendingProjectlessThread: null,
  routeKind: "local-thread",
  threadWasDeleted: false,
};

describe("local conversation route model", () => {
  it("rejects unrelated routes", () => {
    expect(
      resolveLocalConversationRouteView({ ...base, routeKind: "settings" }),
    ).toEqual({ kind: "redirect-home" });
  });

  it("prioritizes pending projectless state", () => {
    expect(
      resolveLocalConversationRouteView({
        ...base,
        pendingProjectlessThread: { status: "creating", title: "New task" },
      }),
    ).toEqual({
      kind: "pending-projectless",
      thread: { status: "creating", title: "New task" },
    });
  });

  it("shows the unavailable connection surface", () => {
    expect(
      resolveLocalConversationRouteView({
        ...base,
        hostAvailability: "unavailable",
      }),
    ).toEqual({ kind: "remote-connection-unavailable" });
  });

  it("redirects a conversation that disappeared after loading", () => {
    expect(
      resolveLocalConversationRouteView({
        ...base,
        conversationCwd: "/repo",
        conversationExists: false,
      }),
    ).toEqual({ kind: "redirect-home", prefillCwd: "/repo" });
  });

  it("resolves the effective thread id", () => {
    expect(
      requireConversationOrClientThreadId("client-1", "server-1", () => true),
    ).toBe("server-1");
    expect(
      requireConversationOrClientThreadId("client-1", null, (id) =>
        id.startsWith("client-"),
      ),
    ).toBe("client-1");
    expect(() =>
      requireConversationOrClientThreadId("invalid", null, () => false),
    ).toThrow("Expected a pending client thread or server conversation");
  });
});
