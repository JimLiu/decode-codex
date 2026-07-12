// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { useAuth } from "../auth/use-auth";
import { useAppScopeValue } from "../boundaries/app-scope";
import { codexRequest } from "../runtime/request";
import { windowVisibleSignal } from "../runtime/window-focus-state";
import { useInterval } from "../utils/use-interval";
import { useGateValue } from "../vendor/statsig-current-runtime";

const SENTINEL_HEARTBEAT_GATE = "4080277432";
const SENTINEL_HEARTBEAT_INTERVAL_MS = 60_000;

function sendSentinelHeartbeat(): void {
  void codexRequest.safePost("/sentinel/heartbeat").catch(ignoreHeartbeatError);
}

function ignoreHeartbeatError(): void {}

/** Sends the ChatGPT sentinel heartbeat only while the Electron window is focused. */
export function SentinelHeartbeatEffect(): null {
  const { authMethod } = useAuth();
  const isWindowFocused = useAppScopeValue<boolean | null>(windowVisibleSignal);
  const isEnabled = useGateValue(SENTINEL_HEARTBEAT_GATE);
  const intervalMs =
    isEnabled && authMethod === "chatgpt" && isWindowFocused === true
      ? SENTINEL_HEARTBEAT_INTERVAL_MS
      : null;

  useInterval(sendSentinelHeartbeat, intervalMs);
  return null;
}
