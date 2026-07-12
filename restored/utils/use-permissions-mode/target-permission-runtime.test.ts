// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { describe, expect, test } from "bun:test";
import { selectAvailablePermissionProfiles } from "./permission-profiles";
import { resolveProjectlessDefaultAgentMode } from "./target-permission-rules";

describe("target permissions runtime", () => {
  test("filters profiles rejected by the app server before requirements", () => {
    expect(
      selectAvailablePermissionProfiles(
        [
          { allowed: false, id: "server-denied" },
          { allowed: true, id: "workspace" },
        ],
        null,
        "server-denied",
      ),
    ).toEqual({
      defaultProfileId: null,
      profiles: [{ allowed: true, id: "workspace" }],
    });
  });

  test("applies requirements after the server allowed flag", () => {
    expect(
      selectAvailablePermissionProfiles(
        [
          { allowed: true, id: "workspace" },
          { allowed: true, id: "read-only" },
        ],
        { allowedPermissionProfiles: { "read-only": true } },
        "workspace",
      ),
    ).toEqual({
      defaultProfileId: null,
      profiles: [{ allowed: true, id: "read-only" }],
    });
  });

  test("uses granular only for projectless workspaces that permit it", () => {
    expect(resolveProjectlessDefaultAgentMode(true, true)).toBe("granular");
    expect(resolveProjectlessDefaultAgentMode(false, true)).toBe("auto");
  });
});
