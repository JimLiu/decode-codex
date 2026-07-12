// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useEffect } from "react";
import { initWindowVisibilitySignal } from "../runtime/window-focus-state";

/** jHe: initializes the renderer-visible/focused signal consumed by heartbeat effects. */
export function ElectronWindowFocusStateEffect(): null {
  useEffect(() => {
    initWindowVisibilitySignal();
  }, []);
  return null;
}
