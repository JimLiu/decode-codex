// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (S1e).
// Typed boundary for the two independently split route-performance trackers.
import { tt as appRoutePerformanceTracker } from "../../ref/webview/assets/app-initial~app-main~projects-index-page~hotkey-window-thread-page~thread-app-shell-chrome~~bg7586oi-CciHdJrc.js";
import { yP as navigationPerformanceTracker } from "../../ref/webview/assets/app-initial~app-main~onboarding-page~hotkey-window-thread-page~quick-chat-window-page~chatg~gwqc41kz-Bj9ubaFn.js";

type RoutePerformanceTracker = {
  routeChanged(threadId: string | null): void;
};

const routeTrackers = [
  appRoutePerformanceTracker,
  navigationPerformanceTracker,
] as RoutePerformanceTracker[];

export function reportPerformanceRouteChanged(threadId: string | null): void {
  for (const tracker of routeTrackers) tracker.routeChanged(threadId);
}
