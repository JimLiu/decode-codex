// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js

export type AppStartupSurface = "home" | "thread" | "remote_thread";

export interface AppStartupSpan {
  abort(reason: string): void;
  end(): void;
  fail(reason: string): void;
  isRecording(): boolean;
  mark(name: string, atMs: number): void;
}

export type AppStartupSpanFactory = (
  name: "app_start",
  attributes: { initialSurface: AppStartupSurface },
  options: { key: "initial-load"; startedAtMs: number },
) => AppStartupSpan;

const inertSpan: AppStartupSpan = {
  abort() {},
  end() {},
  fail() {},
  isRecording: () => false,
  mark() {},
};

let startAppStartupSpan: AppStartupSpanFactory = () => inertSpan;

/** Connects the restored singleton to the application's telemetry span runtime. */
export function configureAppStartupSpanFactory(
  factory: AppStartupSpanFactory,
): void {
  startAppStartupSpan = factory;
}

export function getPerformanceNowMs(): number {
  return performance.timeOrigin + performance.now();
}

export class AppStartupPerformanceTracker {
  private span: AppStartupSpan | null = null;
  private surface: AppStartupSurface | null = null;
  private shellVisible = false;
  private sidebarReady = false;
  private contentVisible = false;
  private requiresSidebar = true;

  constructor(private readonly startSpan: AppStartupSpanFactory) {}

  start(
    surface: AppStartupSurface,
    startedAtMs: number,
    requiresSidebar = true,
  ): void {
    if (this.span != null) return;
    const span = this.startSpan(
      "app_start",
      { initialSurface: surface },
      { key: "initial-load", startedAtMs },
    );
    if (!span.isRecording()) return;
    this.surface = surface;
    this.span = span;
    this.requiresSidebar = requiresSidebar;
  }

  markShellVisible(atMs = getPerformanceNowMs()): void {
    if (this.shellVisible || !this.isRecording()) return;
    this.shellVisible = true;
    this.span!.mark("shell_visible", atMs);
    this.maybeEnd();
  }

  isRecording(): boolean {
    return this.span?.isRecording() === true;
  }

  markSidebarReady(atMs = getPerformanceNowMs()): void {
    if (this.sidebarReady || !this.isRecording()) return;
    this.sidebarReady = true;
    this.span!.mark("sidebar_ready", atMs);
    this.maybeEnd();
  }

  markHomeVisible(atMs = getPerformanceNowMs()): void {
    this.markContentVisible("home_visible", "home", atMs);
  }

  markThreadVisible(atMs = getPerformanceNowMs()): void {
    this.markContentVisible("thread_visible", "thread", atMs);
  }

  markRemoteThreadVisible(atMs = getPerformanceNowMs()): void {
    this.markContentVisible("remote_thread_visible", "remote_thread", atMs);
  }

  failSidebarHistorySync(): void {
    if (this.requiresSidebar && this.isRecording()) {
      this.span!.fail("sidebar_history_sync_failed");
    }
  }

  dispose(): void {
    if (this.isRecording()) this.span!.abort("app_disposed");
  }

  private markContentVisible(
    markName: "home_visible" | "thread_visible" | "remote_thread_visible",
    surface: AppStartupSurface,
    atMs: number,
  ): void {
    if (this.contentVisible || !this.isRecording() || this.surface !== surface)
      return;
    this.contentVisible = true;
    this.span!.mark(markName, atMs);
    this.maybeEnd();
  }

  private maybeEnd(): void {
    if (
      this.shellVisible &&
      (!this.requiresSidebar || this.sidebarReady) &&
      this.contentVisible &&
      this.isRecording()
    ) {
      this.span!.end();
    }
  }
}

export const appStartupPerformanceTracker = new AppStartupPerformanceTracker(
  (name, attributes, options) =>
    startAppStartupSpan(name, attributes, options),
);

export function initAppStartupPerformanceTrackerChunk(): void {}
