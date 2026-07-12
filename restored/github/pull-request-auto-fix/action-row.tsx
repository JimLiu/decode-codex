// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js
import React from "react";

import type { PullRequestAutoFixDisabledReason } from "./core";
import { FormattedMessage } from "../../vendor/react-intl";

export type PullRequestAutoFixAction = {
  canOpen: boolean;
  checked: boolean;
  disabled: boolean;
  disabledReason: PullRequestAutoFixDisabledReason | null;
  loading: boolean;
  onChange(enabled: boolean): void;
  onOpen(): void;
};

export function PullRequestAutoFixActionRow({
  action,
}: {
  action: PullRequestAutoFixAction;
}): React.ReactElement {
  return (
    <div className="flex min-w-0 items-start gap-3 py-2 text-sm">
      <span aria-hidden className="inline-flex size-4 shrink-0 justify-center">
        ☑
      </span>
      <span className="w-24 shrink-0 text-token-text-tertiary">
        <FormattedMessage
          id="pullRequestSidePanel.autoFix.toggleLabel"
          defaultMessage="Auto-fix"
        />
      </span>
      <span className="flex min-w-0 flex-1 items-center gap-3">
        {action.canOpen ? (
          <>
            <button
              className="min-w-0 truncate rounded-sm text-token-text-primary focus-visible:outline-2"
              onClick={action.onOpen}
              type="button"
            >
              {action.checked ? (
                <FormattedMessage
                  id="pullRequestSidePanel.autoFix.running"
                  defaultMessage="Auto-fixing PR"
                />
              ) : (
                <FormattedMessage
                  id="pullRequestSidePanel.autoFix.pausedStatus"
                  defaultMessage="Auto-fix paused"
                />
              )}
              <span aria-hidden className="ms-1">
                ↗
              </span>
            </button>
            <button
              className="ms-auto rounded px-1 py-0.5 text-token-text-primary hover:bg-token-bg-secondary disabled:opacity-50"
              disabled={action.loading}
              onClick={() => action.onChange(!action.checked)}
              type="button"
            >
              {action.checked ? (
                <FormattedMessage
                  id="pullRequestSidePanel.autoFix.pause"
                  defaultMessage="Pause"
                />
              ) : (
                <FormattedMessage
                  id="pullRequestSidePanel.autoFix.resume"
                  defaultMessage="Resume"
                />
              )}
            </button>
          </>
        ) : (
          <>
            <button
              className="text-token-text-primary hover:text-token-text-tertiary disabled:opacity-50"
              disabled={action.disabled || action.loading}
              onClick={() => action.onChange(true)}
              title={action.disabledReason ?? undefined}
              type="button"
            >
              <FormattedMessage
                id="pullRequestSidePanel.autoFix.start"
                defaultMessage="Auto-fix PR"
              />
            </button>
            <span className="min-w-0 truncate text-token-text-tertiary">
              <FormattedMessage
                id="pullRequestSidePanel.autoFix.description"
                defaultMessage="Fix failing checks, resolve merge conflicts, and make the PR ready for review"
              />
            </span>
          </>
        )}
      </span>
    </div>
  );
}

export default PullRequestAutoFixActionRow;
