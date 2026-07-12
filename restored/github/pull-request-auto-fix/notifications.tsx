// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js
import React from "react";

export type AutoFixMessageFormatter = (descriptor: {
  defaultMessage: string;
  id: string;
}) => string;

export type AutoFixToastController = {
  danger(
    message: React.ReactNode,
    options?: { description?: React.ReactNode },
  ): void;
  info(
    message: React.ReactNode,
    options?: { description?: React.ReactNode },
  ): void;
};

export function notifyPullRequestAutoFixPaused({
  formatMessage,
  toast,
}: {
  formatMessage: AutoFixMessageFormatter;
  toast: AutoFixToastController;
}): void {
  toast.info(
    formatMessage({
      id: "pullRequestSidePanel.autoFix.paused",
      defaultMessage: "Automatic fix paused",
    }),
  );
}

export function notifyPullRequestAutoFixStarted({
  formatMessage,
  onViewProgress,
  runError,
  toast,
}: {
  formatMessage: AutoFixMessageFormatter;
  onViewProgress(): void;
  runError?: string | null;
  toast: AutoFixToastController;
}): void {
  const progressLink = (
    <button
      className="cursor-interaction underline decoration-current decoration-[0.5px]"
      onClick={onViewProgress}
      type="button"
    >
      {formatMessage({
        id: "pullRequestSidePanel.autoFix.viewProgress",
        defaultMessage: "View progress",
      })}
    </button>
  );

  if (runError != null) {
    toast.danger(
      formatMessage({
        id: "pullRequestSidePanel.autoFix.runError",
        defaultMessage: "Automatic fix will retry on schedule",
      }),
      {
        description: (
          <span>
            {runError} {progressLink}
          </span>
        ),
      },
    );
    return;
  }

  toast.info(
    <span className="whitespace-nowrap">
      {formatMessage({
        id: "pullRequestSidePanel.autoFix.started",
        defaultMessage: "Automatic fix started",
      })}{" "}
      {progressLink}
    </span>,
  );
}

export function notifyPullRequestAutoFixMutationError({
  error,
  formatMessage,
  starting,
  toast,
}: {
  error: Error;
  formatMessage: AutoFixMessageFormatter;
  starting: boolean;
  toast: AutoFixToastController;
}): void {
  toast.danger(
    starting
      ? formatMessage({
          id: "pullRequestSidePanel.autoFix.error",
          defaultMessage: "Could not start automatic fix",
        })
      : formatMessage({
          id: "pullRequestSidePanel.autoFix.pauseError",
          defaultMessage: "Could not pause automatic fix",
        }),
    { description: error.message },
  );
}
