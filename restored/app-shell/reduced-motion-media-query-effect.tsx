// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useEffect } from "react";
import { _appScopeO as getAppScopeStore } from "../boundaries/app-scope";
import {
  getReducedMotionMediaQuery,
  getSystemPrefersReducedMotion,
  systemPrefersReducedMotionSignal,
} from "../utils/reduced-motion-preference";

export function ReducedMotionMediaQueryEffect(): null {
  const store = getAppScopeStore();

  useEffect(() => {
    const mediaQuery = getReducedMotionMediaQuery();
    store.set(
      systemPrefersReducedMotionSignal,
      mediaQuery?.matches ?? getSystemPrefersReducedMotion(),
    );
    if (mediaQuery == null) return;

    const handleChange = (event: MediaQueryListEvent) => {
      store.set(systemPrefersReducedMotionSignal, event.matches);
    };
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }

    const legacyMediaQuery = mediaQuery as MediaQueryList & {
      addListener(listener: (event: MediaQueryListEvent) => void): void;
      removeListener(listener: (event: MediaQueryListEvent) => void): void;
    };
    legacyMediaQuery.addListener(handleChange);
    return () => legacyMediaQuery.removeListener(handleChange);
  }, [store]);

  return null;
}
