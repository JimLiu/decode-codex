// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
export interface ConversationInputItem {
  type: string;
  text?: string;
  [key: string]: unknown;
}

export interface FileAttachment {
  path?: string | null;
  [key: string]: unknown;
}

export interface PendingWorktreeEntry {
  launchMode: string;
  id?: string;
  attempt?: string | number;
  phase?: string;
  hostId: string;
  sourceConversationId?: string;
  sourceCollaborationMode?: unknown;
  targetTurnId?: string | null;
  threadSource?: unknown;
  threadStartHostId?: string | null;
  startConversationParamsInput: {
    input: ConversationInputItem[];
    fileAttachments: FileAttachment[];
    [key: string]: unknown;
  };
  initialThreadTitle?: string | null;
  labelEdited?: boolean;
  label: string;
  threadGoalDraft?: {
    pastedTextAttachments?: Array<{ file: { path: string } }>;
  } | null;
  worktreeGitRoot?: string | null;
  worktreeOutputText?: string | null;
  localEnvironmentConfigPath?: string | null;
  errorMessage?: string | null;
  setupOutputText?: string | null;
  isPinned?: boolean;
  pinnedBeforeThreadId?: string | null;
  browserTransferSourceConversationId?: string | null;
  browserTransferSourceBrowserTabId?: string | null;
  browserTransferSourceBrowserTabIds?: string[] | null;
}

export interface PendingWorktreeHostConfig {
  id: string;
}

export interface WorktreeInitPayload {
  id: string;
  worktreeOutputText?: string | null;
  setup: null | {
    outcome: "completed" | "skipped";
    outputText?: string | null;
  };
}
