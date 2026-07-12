// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
export const MAX_APP_PREFETCH_STAGE = 6;

export function getNextAppPrefetchStage(stage: number): number {
  return Math.min(MAX_APP_PREFETCH_STAGE, stage + 1);
}
