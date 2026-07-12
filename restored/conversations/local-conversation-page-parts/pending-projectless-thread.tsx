// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js
import React from "react";

import type { PendingProjectlessThread } from "./route-model";
import { FormattedMessage } from "../../vendor/react-intl";

export type PendingProjectlessThreadPageProps = {
  onBack(): void;
  pendingThread: PendingProjectlessThread;
};

export function PendingProjectlessThreadPage({
  onBack,
  pendingThread,
}: PendingProjectlessThreadPageProps): React.ReactElement {
  return (
    <div className="relative h-full min-h-0">
      <header className="flex h-12 items-center border-b border-token-border-default px-4 text-sm font-medium">
        {pendingThread.title}
      </header>
      <div className="h-full min-h-0">
        {pendingThread.status === "creating" ? (
          <div
            aria-label="Starting task"
            className="h-full animate-pulse bg-token-bg-secondary"
            role="status"
          />
        ) : (
          <div
            className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center"
            role="alert"
          >
            <FormattedMessage
              id="localConversation.pendingProjectless.failed"
              defaultMessage="Could not start this task"
            />
            <button
              className="rounded-md px-3 py-1.5 text-token-text-secondary hover:bg-token-bg-secondary"
              onClick={onBack}
              type="button"
            >
              <FormattedMessage
                id="localConversation.pendingProjectless.back"
                defaultMessage="Go back"
              />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PendingProjectlessThreadPage;
