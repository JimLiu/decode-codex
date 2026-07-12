// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
export function formatAppServerFatalErrorMessage(
  errorMessage: unknown,
): string {
  if (errorMessage instanceof Error) return errorMessage.message;
  if (typeof errorMessage === "string") return errorMessage;
  try {
    return JSON.stringify(errorMessage, null, 2);
  } catch {
    return String(errorMessage);
  }
}
