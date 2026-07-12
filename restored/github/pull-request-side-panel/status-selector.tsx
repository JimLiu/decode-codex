// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js
import React from "react";

import type { PullRequestDisplayStatus } from "./status-model";
import { FormattedMessage, useIntl } from "../../vendor/react-intl";

export type PullRequestStatusSelectorProps = {
  disabled?: boolean;
  onStatusChange(status: Exclude<PullRequestDisplayStatus, "merged">): void;
  status: PullRequestDisplayStatus;
};

export function PullRequestStatusLabel({
  status,
}: {
  status: PullRequestDisplayStatus;
}): React.ReactElement {
  switch (status) {
    case "closed":
      return (
        <FormattedMessage
          id="pullRequestSidePanel.state.closed"
          defaultMessage="Closed"
        />
      );
    case "draft":
      return (
        <FormattedMessage
          id="pullRequestSidePanel.state.draft"
          defaultMessage="Draft"
        />
      );
    case "merged":
      return (
        <FormattedMessage
          id="pullRequestSidePanel.state.merged"
          defaultMessage="Merged"
        />
      );
    case "open":
      return (
        <FormattedMessage
          id="pullRequestSidePanel.state.open"
          defaultMessage="Open"
        />
      );
  }
}

export function PullRequestStatusSelector({
  disabled = false,
  onStatusChange,
  status,
}: PullRequestStatusSelectorProps): React.ReactElement {
  const intl = useIntl();
  return (
    <details className="relative shrink-0">
      <summary
        aria-label={intl.formatMessage({
          id: "pullRequestSidePanel.status.change",
          defaultMessage: "Change pull request status",
        })}
        className="flex cursor-interaction list-none items-center gap-0.5 rounded-lg p-1.5 text-base leading-5 text-token-text-primary hover:bg-token-list-hover-background"
        aria-disabled={disabled}
      >
        <PullRequestStatusLabel status={status} />
        <span aria-hidden>⌄</span>
      </summary>
      {disabled ? null : (
        <div className="absolute end-0 z-10 mt-1 min-w-40 rounded-md border border-token-border-default bg-token-bg-primary p-1 shadow-lg">
          <StatusOption
            currentStatus={status}
            onSelect={onStatusChange}
            status="open"
          />
          <StatusOption
            currentStatus={status}
            disabled={status === "closed"}
            onSelect={onStatusChange}
            status="draft"
          />
          <div className="my-1 border-t border-token-border-default" />
          <StatusOption
            currentStatus={status}
            onSelect={onStatusChange}
            status="closed"
          />
        </div>
      )}
    </details>
  );
}

function StatusOption({
  currentStatus,
  disabled = false,
  onSelect,
  status,
}: {
  currentStatus: PullRequestDisplayStatus;
  disabled?: boolean;
  onSelect(status: Exclude<PullRequestDisplayStatus, "merged">): void;
  status: Exclude<PullRequestDisplayStatus, "merged">;
}): React.ReactElement {
  const selected = currentStatus === status;
  return (
    <button
      className="flex w-full items-center justify-between rounded px-2 py-1 text-start text-sm hover:bg-token-bg-secondary disabled:opacity-50"
      disabled={disabled || selected}
      onClick={(event) => {
        onSelect(status);
        event.currentTarget.closest("details")?.removeAttribute("open");
      }}
      type="button"
    >
      {status === "closed" ? (
        <FormattedMessage
          id="pullRequestSidePanel.status.close"
          defaultMessage="Close pull request"
        />
      ) : status === "draft" ? (
        <FormattedMessage
          id="pullRequestSidePanel.status.draft"
          defaultMessage="Draft"
        />
      ) : (
        <FormattedMessage
          id="pullRequestSidePanel.status.open"
          defaultMessage="Open"
        />
      )}
      {selected ? <span aria-hidden>✓</span> : null}
    </button>
  );
}

export default PullRequestStatusSelector;
