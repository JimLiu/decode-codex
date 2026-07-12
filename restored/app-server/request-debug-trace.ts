// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { appScopeRoot, createAppScopeSignal } from "../boundaries/app-scope";

export type AppServerRequestDebugTraceEntry = {
  hostId: string;
  id: string;
  method: string;
  params: unknown;
  receivedAtMs: number;
};

export const MAX_APP_SERVER_REQUEST_DEBUG_TRACES = 300;
export const appServerRequestDebugTraceEnabledSignal = createAppScopeSignal(
  appScopeRoot,
  false,
);
export const appServerRequestDebugTraceEntriesSignal = createAppScopeSignal<
  AppServerRequestDebugTraceEntry[]
>(appScopeRoot, () => []);
export const appServerRequestDebugTraceSequenceSignal = createAppScopeSignal(
  appScopeRoot,
  0,
);

type TraceStore = {
  get<T>(signal: unknown): T;
  set<T>(signal: unknown, value: T | ((current: T) => T)): void;
};

export function recordAppServerRequestDebugTrace(
  store: TraceStore,
  input: { hostId: string; method: string; params: unknown },
): void {
  if (!store.get<boolean>(appServerRequestDebugTraceEnabledSignal)) return;
  const receivedAtMs = Date.now();
  const sequence = store.get<number>(appServerRequestDebugTraceSequenceSignal);
  const entry: AppServerRequestDebugTraceEntry = {
    ...input,
    id: `${receivedAtMs}:${sequence}`,
    receivedAtMs,
  };
  store.set(appServerRequestDebugTraceSequenceSignal, sequence + 1);
  store.set<AppServerRequestDebugTraceEntry[]>(
    appServerRequestDebugTraceEntriesSignal,
    (current) => [entry, ...current].slice(0, MAX_APP_SERVER_REQUEST_DEBUG_TRACES),
  );
}

export function clearAppServerRequestDebugTracesForHost(
  store: TraceStore,
  hostId: string,
): void {
  store.set<AppServerRequestDebugTraceEntry[]>(
    appServerRequestDebugTraceEntriesSignal,
    (current) => current.filter((entry) => entry.hostId !== hostId),
  );
}

export function initDebugAppServerTraceChunk(): void {}
