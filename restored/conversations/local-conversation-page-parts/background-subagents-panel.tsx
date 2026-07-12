// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js
import React from "react";

import {
  appShellIntlSignal,
  backgroundAgentSnapshotSignal,
  localConversationRouteScope,
  rightPanelController as rightPanelControllerRaw,
  sendAppServerRequest,
  useScope,
  useScopedValue,
} from "../local-conversation-page-runtime";
import { LocalConversationThread } from "../local-conversation-thread";
import type { IntlShape, Scope, SubagentThread } from "./types";
import {
  getSubagentPreview,
  getSubagentPreviewTimestamp,
  selectInlineActivitySubagents,
  selectSubagentsNeedingPreviewHydration,
  splitSubagentsByCompletion,
  type LocalConversationSubagent,
} from "./subagent-model";
import { FormattedMessage, useIntl } from "../../vendor/react-intl";

type BackgroundSubagentsPanelProps = {
  conversationId: string;
  hostId?: string;
  selectedThreadId?: string | null;
};

type BackgroundAgentSnapshot = {
  selectedThreadId?: string | null;
  threads?: SubagentThread[];
};

type RightPanelController = {
  openTab(
    scope: Scope,
    component: React.ComponentType<BackgroundSubagentsPanelProps>,
    options: {
      id: string;
      props: BackgroundSubagentsPanelProps;
      title: string;
    },
  ): void;
};

const rightPanelController = rightPanelControllerRaw as RightPanelController;

export function BackgroundSubagentsPanel({
  conversationId,
  hostId = "local",
  selectedThreadId: requestedThreadId,
}: BackgroundSubagentsPanelProps): React.ReactElement {
  const snapshot = useScopedValue(
    backgroundAgentSnapshotSignal,
    conversationId,
  ) as BackgroundAgentSnapshot | null;
  const subagents = React.useMemo(
    () =>
      selectInlineActivitySubagents(
        (snapshot?.threads ?? []).map(normalizeSubagentThread),
      ),
    [snapshot?.threads],
  );
  const [selectedThreadId, setSelectedThreadId] = React.useState<string | null>(
    requestedThreadId ?? snapshot?.selectedThreadId ?? null,
  );
  const selectedSubagent = subagents.find(
    (subagent) => subagent.conversationId === selectedThreadId,
  );

  if (selectedThreadId != null) {
    return (
      <div className="flex h-full min-h-0 flex-col">
        <SelectedSubagentHeader
          conversationId={selectedThreadId}
          displayName={selectedSubagent?.displayName ?? ""}
          onBack={() => setSelectedThreadId(null)}
        />
        <div className="min-h-0 flex-1 overflow-y-auto">
          <LocalConversationThread conversationId={selectedThreadId} />
        </div>
      </div>
    );
  }

  return (
    <SubagentList
      hostId={hostId}
      onSelect={(subagentId) => setSelectedThreadId(subagentId)}
      subagents={subagents}
    />
  );
}

function normalizeSubagentThread(
  thread: SubagentThread,
): LocalConversationSubagent {
  const status =
    thread.status === "done" ||
    thread.status === "completed" ||
    thread.status === "failed"
      ? "done"
      : thread.status === "active" || thread.status === "running"
        ? "active"
        : "pending";
  return {
    conversationId: thread.conversationId ?? thread.id,
    displayName: thread.displayName ?? thread.title ?? thread.id,
    lastAssistantMessage: thread.lastAssistantMessage,
    lastAssistantMessageAtMs: thread.lastAssistantMessageAtMs,
    showInlineActivity:
      thread.showInlineActivity ?? thread.status !== "archived",
    status,
    statusSummary: thread.statusSummary ?? thread.status,
  };
}

function SubagentList({
  hostId,
  onSelect,
  subagents,
}: {
  hostId: string;
  onSelect(conversationId: string): void;
  subagents: LocalConversationSubagent[];
}): React.ReactElement {
  const { active, done } = splitSubagentsByCompletion(subagents);
  return (
    <div className="h-full min-h-0 overflow-y-auto px-3 py-5">
      <SubagentSection
        emptyState={
          <FormattedMessage
            id="localConversation.subagentsPanel.noActive"
            defaultMessage="No active subagents"
          />
        }
        hostId={hostId}
        onSelect={onSelect}
        previewLineCount={2}
        subagents={active}
        title={
          <FormattedMessage
            id="localConversation.subagentsPanel.active"
            defaultMessage="Active"
          />
        }
        visibleItemLimit={4}
      />
      <SubagentSection
        className="mt-6"
        hostId={hostId}
        onSelect={onSelect}
        previewLineCount={1}
        subagents={done}
        title={
          <FormattedMessage
            id="localConversation.subagentsPanel.done"
            defaultMessage="Done · {count}"
            values={{ count: done.length }}
          />
        }
        visibleItemLimit={10}
      />
    </div>
  );
}

function SubagentSection({
  className,
  emptyState,
  hostId,
  onSelect,
  previewLineCount,
  subagents,
  title,
  visibleItemLimit,
}: {
  className?: string;
  emptyState?: React.ReactNode;
  hostId: string;
  onSelect(conversationId: string): void;
  previewLineCount: 1 | 2;
  subagents: LocalConversationSubagent[];
  title: React.ReactNode;
  visibleItemLimit: number;
}): React.ReactElement | null {
  const [visibleCount, setVisibleCount] = React.useState(visibleItemLimit);
  const requestedIds = React.useRef(new Set<string>());
  const visibleSubagents = subagents.slice(0, visibleCount);

  React.useEffect(() => {
    const threadIds = selectSubagentsNeedingPreviewHydration(
      visibleSubagents,
      requestedIds.current,
    );
    if (threadIds.length === 0) return;
    for (const threadId of threadIds) requestedIds.current.add(threadId);
    void sendAppServerRequest("hydrate-background-threads", {
      hostId,
      includeTurns: true,
      threadIds,
    }).catch(() => {
      for (const threadId of threadIds) requestedIds.current.delete(threadId);
    });
  }, [hostId, visibleSubagents]);

  if (subagents.length === 0 && emptyState == null) return null;
  return (
    <section className={className}>
      <h2 className="mb-2 text-sm text-token-text-tertiary">{title}</h2>
      {subagents.length === 0 ? (
        <div className="py-1 text-sm text-token-text-tertiary">
          {emptyState}
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          {visibleSubagents.map((subagent) => (
            <SubagentRow
              key={subagent.conversationId}
              onSelect={onSelect}
              previewLineCount={previewLineCount}
              subagent={subagent}
            />
          ))}
          {visibleCount < subagents.length ? (
            <button
              className="mt-2 ms-9 self-start text-sm text-token-text-secondary hover:text-token-foreground"
              onClick={() =>
                setVisibleCount((count) => count + visibleItemLimit)
              }
              type="button"
            >
              Show more
            </button>
          ) : null}
        </div>
      )}
    </section>
  );
}

function SubagentRow({
  onSelect,
  previewLineCount,
  subagent,
}: {
  onSelect(conversationId: string): void;
  previewLineCount: 1 | 2;
  subagent: LocalConversationSubagent;
}): React.ReactElement {
  const preview = getSubagentPreview(subagent);
  const timestamp = getSubagentPreviewTimestamp(subagent);
  return (
    <button
      className="flex min-h-8 w-full cursor-interaction items-start gap-2 rounded-md px-1 py-1 text-start hover:bg-token-bg-secondary focus-visible:bg-token-bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2"
      onClick={() => onSelect(subagent.conversationId)}
      type="button"
    >
      <span
        aria-hidden
        className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-token-bg-secondary text-xs"
      >
        {subagent.displayName.slice(0, 1).toUpperCase()}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-2 text-sm">
          <span className="min-w-0 flex-1 truncate text-token-foreground">
            {subagent.displayName}
          </span>
          {timestamp == null ? null : (
            <time
              className="shrink-0 text-token-text-tertiary"
              dateTime={timestamp}
            >
              {new Date(timestamp).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })}
            </time>
          )}
        </span>
        {preview == null && subagent.status === "done" ? null : (
          <span
            className={`block text-sm leading-5 text-token-text-secondary ${
              previewLineCount === 2 ? "line-clamp-2" : "truncate"
            } ${subagent.lastAssistantMessage == null ? "loading-shimmer-pure-text" : ""}`}
          >
            {preview ??
              (subagent.status === "active" ? (
                <FormattedMessage
                  id="localConversation.subagentsPanel.working"
                  defaultMessage="Working"
                />
              ) : (
                <FormattedMessage
                  id="localConversation.subagentsPanel.thinking"
                  defaultMessage="Thinking"
                />
              ))}
          </span>
        )}
      </span>
    </button>
  );
}

function SelectedSubagentHeader({
  conversationId,
  displayName,
  onBack,
}: {
  conversationId: string;
  displayName: string;
  onBack(): void;
}): React.ReactElement {
  const intl = useIntl();
  return (
    <div className="flex h-12 shrink-0 items-center gap-2 border-b border-token-border-heavy px-4">
      <button
        aria-label={intl.formatMessage({
          id: "localConversation.subagentsPanel.back",
          defaultMessage: "Back to subagents",
        })}
        className="flex size-6 cursor-interaction items-center justify-center rounded-md text-token-text-secondary hover:bg-token-bg-secondary hover:text-token-foreground"
        onClick={onBack}
        type="button"
      >
        ←
      </button>
      <span
        aria-hidden
        className="flex size-6 items-center justify-center rounded-full bg-token-bg-secondary text-xs"
      >
        {displayName.slice(0, 1).toUpperCase() || conversationId.slice(0, 1)}
      </span>
      <span className="min-w-0 flex-1 truncate text-sm font-medium">
        {displayName}
      </span>
    </div>
  );
}

export function openBackgroundSubagentsPanel(
  scope: Scope,
  conversationId: string,
  subagentThreadId?: string | null,
  hostId: string = "local",
): void {
  const intl = scope.get<IntlShape>(appShellIntlSignal);
  rightPanelController.openTab(scope, BackgroundSubagentsPanel, {
    id: `subagents:${conversationId}`,
    title: intl.formatMessage({
      id: "localConversation.subagentsPanel.title",
      defaultMessage: "Subagents",
    }),
    props: {
      conversationId,
      hostId,
      selectedThreadId: subagentThreadId,
    },
  });
}
