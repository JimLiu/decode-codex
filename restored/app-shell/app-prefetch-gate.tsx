// Restored from ref/webview/assets/app-initial~app-main~automations-page-Bc0ZtIBr.js
// Delays mounting the (code-split) app prefetch implementation until the app has
// been idle for a few seconds, so background prefetching never competes with
// initial render.

import React from "react";
import { preloadDynamicImport } from "../runtime/dynamic-module-preload";
import { lazyLoadWithSuspense } from "../runtime/appgen-library-hot-producer-runtime";
import {
  getNextAppPrefetchStage,
  MAX_APP_PREFETCH_STAGE,
} from "./app-prefetch-stages";

const APP_PREFETCH_DELAY_MS = 5000;
const APP_PREFETCH_IDLE_TIMEOUT_MS = 2000;
const LazyAppPrefetchImpl = lazyLoadWithSuspense(async () => {
  const loadedModule = await preloadDynamicImport(
    () =>
      import(
        "../runtime/current-app-initial/app-prefetch-impl-current-runtime"
      ),
    [],
    import.meta.url,
  );
  return loadedModule.appPrefetchImpl;
});

export function AppPrefetchGate() {
  const [stage, setStage] = React.useState(0);

  React.useEffect(() => {
    let cancelPendingIdle: (() => void) | undefined;
    const scheduleIdleStage = () => {
      const requestIdle = window.requestIdleCallback?.bind(window);
      const cancelIdle = window.cancelIdleCallback?.bind(window);
      const startPrefetch = () => {
        setStage(getNextAppPrefetchStage(stage));
      };
      if (requestIdle && cancelIdle) {
        const idleHandle = requestIdle(startPrefetch, {
          timeout: APP_PREFETCH_IDLE_TIMEOUT_MS,
        });
        cancelPendingIdle = () => {
          cancelIdle(idleHandle);
        };
        return;
      }
      const fallbackTimeout = globalThis.setTimeout(startPrefetch, 0);
      cancelPendingIdle = () => {
        globalThis.clearTimeout(fallbackTimeout);
      };
    };

    if (stage >= MAX_APP_PREFETCH_STAGE) return;
    if (stage > 0) {
      scheduleIdleStage();
      return () => cancelPendingIdle?.();
    }

    const initialDelayTimeout = globalThis.setTimeout(
      scheduleIdleStage,
      APP_PREFETCH_DELAY_MS,
    );

    return () => {
      globalThis.clearTimeout(initialDelayTimeout);
      cancelPendingIdle?.();
    };
  }, [stage]);

  if (stage === 0) return null;
  return <LazyAppPrefetchImpl stage={stage} />;
}
