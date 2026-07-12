// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
export interface ThreadFollowerProxyDescriptor {
  requestType: string;
  hostMethod: string;
  responseType: string;
}

export const THREAD_FOLLOWER_PROXY_DESCRIPTORS = [
  ["start-turn", "start-turn"],
  ["load-complete-history", "load-complete-history"],
  ["compact-thread", "compact-thread"],
  ["steer-turn", "steer-turn"],
  ["interrupt-turn", "interrupt-turn"],
  ["update-thread-settings", "update-thread-settings"],
  ["edit-last-user-turn", "edit-last-user-turn"],
  ["command-approval-decision", "command-approval-decision"],
  ["file-approval-decision", "file-approval-decision"],
  [
    "permissions-request-approval-response",
    "permissions-request-approval-response",
  ],
  ["submit-user-input", "submit-user-input"],
  [
    "submit-mcp-server-elicitation-response",
    "submit-mcp-server-elicitation-response",
  ],
].map(([messageStem, methodStem]) => ({
  requestType: `thread-follower-${messageStem}-request`,
  hostMethod: `thread-follower-${methodStem}-for-host`,
  responseType: `thread-follower-${messageStem}-response`,
})) satisfies ThreadFollowerProxyDescriptor[];
