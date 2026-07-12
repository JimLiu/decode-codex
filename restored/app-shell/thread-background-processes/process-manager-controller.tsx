// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (jXe/MXe).
// Owns the global process-manager command, polling, row reconciliation, and actions.
import { useEffect, useMemo, useRef, useState } from "react";
import { FormattedMessage } from "../../vendor/react-intl";
import { useGateValue } from "../../vendor/statsig-current-runtime";
import {
  appScopeO as useAppScopeStore,
  useAppScopeValue,
} from "../../boundaries/app-scope";
import { useNavigate } from "../../conversations/local-conversation-route-runtime";
import { sendHostRequest } from "../../runtime/host-request-runtime";
import { useHostQuery } from "../../runtime/host-query-runtime";
import { environmentTerminalControllerService } from "../../runtime/environment-terminal-runtime";
import { openProcessManagerRequestSignal } from "../../thread/process-pid-badges";
import {
  DialogLayout,
  DialogTitle,
  DialogDescription,
} from "../../ui/dialog-layout";
import { useCommandHandler } from "../../utils/keyboard-shortcuts-runtime";
import { conversationProcessInventorySignal } from "./conversation-process-signal";
import { ProcessManagerPanel } from "./process-manager-panel";
import {
  pendingBackgroundProcessRowsSignal,
  insertPendingProcessRows,
  prunePendingProcessRows,
  removePendingBackgroundProcessRow,
  setPendingBackgroundProcessRow,
} from "./pending-process-rows";
import {
  collectConversationProcessRows,
  mergeProcessRows,
  restoreRegisteredProcessRows,
} from "./process-rows";
import { selectRunningProcessRows } from "./process-metrics";
import type {
  ConversationProcessThread,
  PendingProcessRowState,
  ProcessMetric,
  ProcessRowWithMetrics,
  RegisteredConversationProcess,
} from "./types";

const PROCESS_MANAGER_GATE = "3264431617";
const POLL_INTERVAL_MS = 1_000;
const STARTING_ROW_TTL_MS = 15_000;

type ProcessListResponse<T> = { processes?: T[] };

export function ProcessManagerController() {
  if (!useGateValue(PROCESS_MANAGER_GATE)) return null;
  return <EnabledProcessManagerController />;
}

function EnabledProcessManagerController() {
  const store = useAppScopeStore();
  const navigate = useNavigate();
  const conversations = useAppScopeValue<ConversationProcessThread[]>(
    conversationProcessInventorySignal,
  );
  const highlightedTarget = useAppScopeValue<{
    processId: string;
    requestId: number;
  } | null>(openProcessManagerRequestSignal);
  const pendingRows = useAppScopeValue<Map<string, PendingProcessRowState>>(
    pendingBackgroundProcessRowsSignal,
  );
  const [open, setOpen] = useState(false);
  const [actionMenuOpen, setActionMenuOpen] = useState(false);
  const [nowMs, setNowMs] = useState(Date.now);
  const openRef = useRef(false);
  const polling = open && !actionMenuOpen;

  useCommandHandler("openProcessManager", () => {
    openRef.current = true;
    setOpen(true);
  });

  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(
      () => setNowMs(Date.now()),
      POLL_INTERVAL_MS,
    );
    return () => window.clearInterval(timer);
  }, [open]);

  const childQuery = useHostQuery<ProcessListResponse<ProcessMetric>>(
    "child-processes",
    { queryConfig: { enabled: polling, intervalMs: POLL_INTERVAL_MS } },
  );
  const registeredQuery = useHostQuery<
    ProcessListResponse<RegisteredConversationProcess>
  >("chat-processes", {
    queryConfig: { enabled: polling, intervalMs: POLL_INTERVAL_MS },
  });

  const runningRows = useMemo(() => {
    if (!open) return [];
    const liveRows = collectConversationProcessRows(conversations ?? []);
    const restoredRows = restoreRegisteredProcessRows(
      registeredQuery.data?.processes ?? [],
      conversations ?? [],
    );
    return selectRunningProcessRows(
      mergeProcessRows(restoredRows, liveRows),
      childQuery.data?.processes,
      nowMs,
    );
  }, [
    childQuery.data?.processes,
    conversations,
    nowMs,
    open,
    registeredQuery.data?.processes,
  ]);

  const effectivePendingRows = useMemo(
    () => prunePendingProcessRows(runningRows, pendingRows, nowMs),
    [nowMs, pendingRows, runningRows],
  );
  const rows = useMemo(
    () => insertPendingProcessRows(runningRows, effectivePendingRows),
    [effectivePendingRows, runningRows],
  );

  useEffect(() => {
    if (effectivePendingRows !== pendingRows) {
      store.set(pendingBackgroundProcessRowsSignal, effectivePendingRows);
    }
  }, [effectivePendingRows, pendingRows, store]);

  const close = () => {
    openRef.current = false;
    setActionMenuOpen(false);
    store.set(openProcessManagerRequestSignal, null);
    setOpen(false);
  };

  const start = (row: ProcessRowWithMetrics, rowIndex: number) => {
    const process = row.process;
    if (process.cwd == null) return;
    const startedAtMs = Date.now();
    const sessionId =
      environmentTerminalControllerService.addSessionForConversation(
        process.conversationId,
      );
    const startingRow: ProcessRowWithMetrics = {
      metrics: null,
      process: {
        ...process,
        commandExecutionStartedAtMs: startedAtMs,
        itemId: sessionId,
        osPid: null,
        processId: null,
        startedAtMs,
      },
    };
    setPendingBackgroundProcessRow(store, process.id, {
      expiresAtMs: startedAtMs + STARTING_ROW_TTL_MS,
      row: startingRow,
      rowIndex,
      sortRow: row,
      status: "starting",
    });
    void sendHostRequest("chat-process-register", {
      params: {
        persistIfUnmatched: true,
        record: {
          chatTitle: process.chatTitle,
          command: process.command,
          conversationId: process.conversationId,
          cwd: process.cwd,
          id: process.id,
          itemId: sessionId,
          osPid: null,
          processId: null,
          startedAtMs,
          turnId: process.turnId,
          updatedAtMs: startedAtMs,
        },
      },
    });
    environmentTerminalControllerService.create({
      conversationId: process.conversationId,
      conversationTitle: process.chatTitle,
      cwd: process.cwd,
      hostId: process.hostId,
      preserveOnOwnerDestroy: true,
      sessionId,
    });
    environmentTerminalControllerService.runHeadlessAction(sessionId, {
      command: process.command,
      cwd: process.cwd,
    });
  };

  const stopRequest = async (row: ProcessRowWithMetrics) => {
    if (row.process.stopAction === "kill-child-process") {
      if (row.metrics?.pid == null) throw new Error("Missing process id");
      const response = await sendHostRequest<{ killed?: boolean }>(
        "child-process-kill",
        { params: { pid: row.metrics.pid } },
      );
      if (!response.killed) throw new Error("Process is no longer running");
      return;
    }
    await sendHostRequest(row.process.stopAction, {
      params: {
        conversationId: row.process.conversationId,
        initiatedBy: "user",
      },
    });
  };

  const stop = (row: ProcessRowWithMetrics, rowIndex: number) => {
    setPendingBackgroundProcessRow(store, row.process.id, {
      row,
      rowIndex,
      sortRow: row,
      status: "stopping",
    });
    void stopRequest(row).then(
      () =>
        openRef.current
          ? setPendingBackgroundProcessRow(store, row.process.id, {
              row,
              rowIndex,
              sortRow: row,
              status: "stopped",
            })
          : removePendingBackgroundProcessRow(store, row.process.id),
      () => removePendingBackgroundProcessRow(store, row.process.id),
    );
  };

  const restart = (row: ProcessRowWithMetrics, rowIndex: number) => {
    setPendingBackgroundProcessRow(store, row.process.id, {
      row,
      rowIndex,
      sortRow: row,
      status: "stopping",
    });
    void stopRequest(row).then(
      () => start(row, rowIndex),
      () => removePendingBackgroundProcessRow(store, row.process.id),
    );
  };

  return (
    <DialogLayout
      open={open}
      onOpenChange={(next) => (next ? setOpen(true) : close())}
      size="xxwide"
    >
      <DialogTitle className="sr-only">
        <FormattedMessage
          id="codex.processManager.title"
          defaultMessage="Process manager"
        />
      </DialogTitle>
      <DialogDescription className="sr-only">
        <FormattedMessage
          id="codex.processManager.description"
          defaultMessage="Manage processes started by your tasks"
        />
      </DialogDescription>
      <div className="border-token-border bg-token-dropdown-background overflow-hidden rounded-xl border shadow-xl">
        <div className="border-token-border flex items-center border-b px-4 py-3 font-semibold">
          <FormattedMessage
            id="codex.processManager.title"
            defaultMessage="Process manager"
          />
        </div>
        <ProcessManagerPanel
          highlightedProcessTarget={
            highlightedTarget == null
              ? null
              : {
                  processId: highlightedTarget.processId,
                  requestId: String(highlightedTarget.requestId),
                }
          }
          nowMs={nowMs}
          rows={rows}
          processActionStatesById={effectivePendingRows}
          onActionMenuOpenChange={setActionMenuOpen}
          onOpenOutput={(row) => {
            navigate(
              `/local/${encodeURIComponent(row.process.conversationId)}`,
            );
            close();
          }}
          onRestartProcess={restart}
          onStartProcess={start}
          onStopProcess={stop}
        />
      </div>
    </DialogLayout>
  );
}
