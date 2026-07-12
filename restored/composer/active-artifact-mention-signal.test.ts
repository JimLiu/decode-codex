import { describe, expect, test } from "bun:test";
import { getComposerArtifactMentionKind } from "./artifact-mention";

describe("getComposerArtifactMentionKind", () => {
  test("recognizes plugin and skill paths and returns the last recognized mention", () => {
    expect(
      getComposerArtifactMentionKind(
        "[Docs](plugin://documents@1) then /skills/google-slides/SKILL.md",
      ),
    ).toBe("google-slides");
    expect(getComposerArtifactMentionKind("plugin://spreadsheets"))
      .toBe("spreadsheet");
  });

  test("ignores unrelated mentions", () => {
    expect(getComposerArtifactMentionKind("plugin://browser-use"))
      .toBeNull();
    expect(getComposerArtifactMentionKind(null)).toBeNull();
  });
});
