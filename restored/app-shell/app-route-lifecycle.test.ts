// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import {
  getPerformanceRouteThreadId,
  getLocalConversationIdFromPathname,
  shouldRememberAsSettingsReturnRoute,
} from "./app-route-lifecycle-model";

describe("app route lifecycle model", () => {
  test("extracts and decodes only local conversation routes", () => {
    expect(getLocalConversationIdFromPathname("/local/thread%2Fone")).toBe(
      "thread/one",
    );
    expect(getLocalConversationIdFromPathname("/remote/thread-one")).toBeNull();
    expect(getLocalConversationIdFromPathname("/local/%E0%A4%A")).toBe(
      "%E0%A4%A",
    );
  });

  test("excludes settings and checkout surfaces from the return route", () => {
    expect(shouldRememberAsSettingsReturnRoute("/local/thread-one")).toBe(true);
    expect(shouldRememberAsSettingsReturnRoute("/settings/general")).toBe(
      false,
    );
    expect(shouldRememberAsSettingsReturnRoute("/pricing-plan")).toBe(false);
    expect(shouldRememberAsSettingsReturnRoute("/checkout/web")).toBe(false);
  });

  test("reports only local, client-local, and remote thread route ids", () => {
    expect(
      getPerformanceRouteThreadId({
        conversationId: "conversation-1",
        pathname: "/local/conversation-1",
        projectContext: null,
        routeKind: "local-thread",
        routeTemplate: "/local/:conversationId",
        search: "",
      }),
    ).toBe("conversation-1");
    expect(
      getPerformanceRouteThreadId({
        pathname: "/remote/task-1",
        routeKind: "remote-thread",
        routeTemplate: "/remote/:taskId",
        search: "",
        taskId: "task-1",
      }),
    ).toBe("task-1");
    expect(
      getPerformanceRouteThreadId({
        pathname: "/",
        projectContext: null,
        routeKind: "home",
        routeTemplate: "/",
        search: "",
      }),
    ).toBeNull();
  });
});
