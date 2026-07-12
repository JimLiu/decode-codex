import { describe, expect, test } from "bun:test";
import {
  AppStartupPerformanceTracker,
  type AppStartupSpan,
} from "./app-startup-performance-tracker";

function recorder() {
  const events: string[] = [];
  let recording = true;
  const span: AppStartupSpan = {
    abort: (reason) => { events.push(`abort:${reason}`); recording = false; },
    end: () => { events.push("end"); recording = false; },
    fail: (reason) => events.push(`fail:${reason}`),
    isRecording: () => recording,
    mark: (name, atMs) => events.push(`${name}:${atMs}`),
  };
  return { events, span };
}

describe("AppStartupPerformanceTracker", () => {
  test("ends only after the matching content, shell, and required sidebar", () => {
    const { events, span } = recorder();
    const tracker = new AppStartupPerformanceTracker(() => span);
    tracker.start("thread", 10);
    tracker.markHomeVisible(20);
    tracker.markThreadVisible(30);
    tracker.markShellVisible(40);
    expect(events).toEqual(["thread_visible:30", "shell_visible:40"]);
    tracker.markSidebarReady(50);
    expect(events).toEqual([
      "thread_visible:30",
      "shell_visible:40",
      "sidebar_ready:50",
      "end",
    ]);
  });

  test("can complete without a sidebar and preserves failure/abort reasons", () => {
    const first = recorder();
    const tracker = new AppStartupPerformanceTracker(() => first.span);
    tracker.start("home", 10, false);
    tracker.failSidebarHistorySync();
    tracker.markShellVisible(20);
    tracker.markHomeVisible(30);
    expect(first.events).toEqual(["shell_visible:20", "home_visible:30", "end"]);

    const second = recorder();
    const pending = new AppStartupPerformanceTracker(() => second.span);
    pending.start("remote_thread", 10);
    pending.failSidebarHistorySync();
    pending.dispose();
    expect(second.events).toEqual([
      "fail:sidebar_history_sync_failed",
      "abort:app_disposed",
    ]);
  });
});
