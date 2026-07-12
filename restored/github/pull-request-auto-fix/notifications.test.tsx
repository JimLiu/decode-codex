import { describe, expect, it } from "bun:test";

import {
  notifyPullRequestAutoFixMutationError,
  notifyPullRequestAutoFixPaused,
  notifyPullRequestAutoFixStarted,
  type AutoFixToastController,
} from "./notifications";

function createRecorder() {
  const calls: Array<{ kind: string; message: unknown; options?: unknown }> =
    [];
  const toast: AutoFixToastController = {
    danger: (message, options) =>
      calls.push({ kind: "danger", message, options }),
    info: (message, options) => calls.push({ kind: "info", message, options }),
  };
  return { calls, toast };
}

const formatMessage = ({ id }: { id: string }) => id;

describe("pull request auto-fix notifications", () => {
  it("reports paused and successful start states", () => {
    const { calls, toast } = createRecorder();
    notifyPullRequestAutoFixPaused({ formatMessage, toast });
    notifyPullRequestAutoFixStarted({
      formatMessage,
      onViewProgress: () => {},
      toast,
    });
    expect(calls.map(({ kind }) => kind)).toEqual(["info", "info"]);
    expect(calls[0]?.message).toBe("pullRequestSidePanel.autoFix.paused");
  });

  it("distinguishes scheduled retry, start error, and pause error", () => {
    const { calls, toast } = createRecorder();
    notifyPullRequestAutoFixStarted({
      formatMessage,
      onViewProgress: () => {},
      runError: "offline",
      toast,
    });
    notifyPullRequestAutoFixMutationError({
      error: new Error("create failed"),
      formatMessage,
      starting: true,
      toast,
    });
    notifyPullRequestAutoFixMutationError({
      error: new Error("pause failed"),
      formatMessage,
      starting: false,
      toast,
    });
    expect(calls.map(({ kind }) => kind)).toEqual([
      "danger",
      "danger",
      "danger",
    ]);
    expect(calls[1]?.message).toBe("pullRequestSidePanel.autoFix.error");
    expect(calls[2]?.message).toBe("pullRequestSidePanel.autoFix.pauseError");
  });
});
