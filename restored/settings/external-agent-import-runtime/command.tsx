// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (l3/HKe).
// Command-palette detection flow and selectable import review dialog.
import { useRef, useState } from "react";
import { FormattedMessage, useIntl } from "../../vendor/react-intl";
import { appScopeO as useAppScopeStore } from "../../boundaries/app-scope";
import { Button } from "../../ui/button";
import {
  DialogBody,
  DialogFooter,
  DialogHeader,
  DialogLayout,
} from "../../ui/dialog-layout";
import { toastApiSignal } from "../../ui/toast-signal";
import { Checkbox } from "../../utils/checkbox";
import { commandMenuOpenSignal } from "../../utils/command-menu-state";
import { useCommandHandler } from "../../utils/keyboard-shortcuts-runtime";
import type { ExternalAgentImportItem } from "../general-appearance-runtime/types";
import {
  detectExternalAgentImportItems,
  importExternalAgentItems,
  isExternalAgentImportRunning,
  sortExternalAgentImportItems,
} from "./extended-model";
import { formatExternalAgentImportItemLabel } from "./index";

const IMPORT_COMMAND_TOAST_ID = "external-agent-import-command";

type SelectableImportItem = ExternalAgentImportItem & {
  id?: string;
  providerId?: string;
};

function importItemKey(item: SelectableImportItem, index: number) {
  return item.id ?? `${item.itemType}:${item.cwd ?? "home"}:${index}`;
}

function ExternalAgentImportReviewDialog({
  items,
  onClose,
}: {
  items: readonly SelectableImportItem[];
  onClose(): void;
}) {
  const intl = useIntl();
  const store = useAppScopeStore();
  const sortedItems = sortExternalAgentImportItems(items);
  const [selected, setSelected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(sortedItems.map((item, index) => [importItemKey(item, index), true])),
  );
  const [isPending, setIsPending] = useState(false);
  const selectedItems = sortedItems.filter(
    (item, index) => selected[importItemKey(item, index)] ?? false,
  );

  const confirm = async () => {
    if (selectedItems.length === 0 || isPending) return;
    setIsPending(true);
    try {
      await importExternalAgentItems({ hostId: "local", items: selectedItems });
      store.get(toastApiSignal).success(
        intl.formatMessage({
          id: "codex.command.importExternalAgent.success",
          defaultMessage: "Import complete",
          description: "Toast shown when external agent data is imported",
        }),
        { id: IMPORT_COMMAND_TOAST_ID },
      );
      onClose();
    } catch {
      store.get(toastApiSignal).danger(
        intl.formatMessage({
          id: "codex.command.importExternalAgent.importError",
          defaultMessage: "Couldn’t import selected settings",
          description: "Toast shown when importing external agent data fails",
        }),
        { id: IMPORT_COMMAND_TOAST_ID },
      );
    } finally {
      setIsPending(false);
    }
  };

  return (
    <DialogLayout
      open
      onOpenChange={(open) => {
        if (!open && !isPending) onClose();
      }}
      size="default"
      shouldIgnoreClickOutside={isPending}
    >
      <DialogHeader
        title={
          <FormattedMessage
            id="externalAgentConfig.projectImport.title"
            defaultMessage="Select settings to import"
            description="Dialog title for repo-scoped external agent config import"
          />
        }
        subtitle={
          <FormattedMessage
            id="externalAgentConfig.projectImport.subtitle.appName"
            defaultMessage="{appName} found useful settings from another agent app"
            description="Dialog subtitle for repo-scoped external agent config import in the current app"
            values={{ appName: "Codex" }}
          />
        }
      />
      <DialogBody className="vertical-scroll-fade-mask min-h-0 overflow-y-auto">
        <div className="flex flex-col gap-2">
          {sortedItems.map((item, index) => {
            const key = importItemKey(item, index);
            return (
              <label key={key} className="flex items-start gap-3 py-1">
                <Checkbox
                  className="h-4 w-4 rounded-[3px]"
                  checked={selected[key] ?? false}
                  disabled={isPending}
                  onCheckedChange={(checked) =>
                    setSelected((current) => ({ ...current, [key]: checked }))
                  }
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium">
                    {formatExternalAgentImportItemLabel(intl, item)}
                  </span>
                  <span className="block text-sm text-token-description-foreground">
                    {item.description}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </DialogBody>
      <DialogFooter>
        <Button color="ghost" disabled={isPending} onClick={onClose}>
          <FormattedMessage
            id="externalAgentConfig.projectImport.cancel"
            defaultMessage="Not now"
            description="Cancel button label for repo-scoped external agent config import dialog"
          />
        </Button>
        <Button
          color="primary"
          loading={isPending}
          disabled={selectedItems.length === 0}
          onClick={() => void confirm()}
        >
          <FormattedMessage
            id="externalAgentConfig.projectImport.confirm"
            defaultMessage="Continue"
            description="Confirm button label for repo-scoped external agent config import dialog"
          />
        </Button>
      </DialogFooter>
    </DialogLayout>
  );
}

export function ExternalAgentImportCommand() {
  const store = useAppScopeStore();
  const intl = useIntl();
  const runningRef = useRef(false);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const [items, setItems] = useState<SelectableImportItem[] | null>(null);

  const runDetection = async () => {
    store.set(commandMenuOpenSignal, false);
    const toast = store.get(toastApiSignal);
    const restoreFocus = () => restoreFocusRef.current?.focus();
    if (runningRef.current || isExternalAgentImportRunning()) {
      toast.info(
        intl.formatMessage({
          id: "codex.command.importExternalAgent.alreadyRunning",
          defaultMessage: "Import is already running",
          description: "Toast shown when an external agent import is already running",
        }),
        { id: IMPORT_COMMAND_TOAST_ID },
      );
      window.requestAnimationFrame(restoreFocus);
      return;
    }
    runningRef.current = true;
    const loadingToast = toast.info(
      intl.formatMessage({
        id: "codex.command.importExternalAgent.loading",
        defaultMessage: "Checking for imports",
        description: "Toast shown while checking for external agent data to import",
      }),
      { duration: 0, hasCloseButton: false, id: IMPORT_COMMAND_TOAST_ID },
    );
    try {
      const result = await detectExternalAgentImportItems({
        hostId: "local",
        includeHome: true,
      });
      if (isExternalAgentImportRunning()) {
        toast.info(
          intl.formatMessage({
            id: "codex.command.importExternalAgent.alreadyRunning",
            defaultMessage: "Import is already running",
            description: "Toast shown when an external agent import is already running",
          }),
          { id: IMPORT_COMMAND_TOAST_ID },
        );
        return;
      }
      if (result.items.length === 0) {
        toast.info(
          intl.formatMessage({
            id: "codex.command.importExternalAgent.noCompatibleImports",
            defaultMessage: "No compatible imports found",
            description: "Toast shown when no compatible external agent data is available to import",
          }),
          {
            description: intl.formatMessage(
              {
                id: "codex.command.importExternalAgent.noCompatibleImportsDescription",
                defaultMessage:
                  "{appName} couldn’t find compatible Claude Code or Claude Cowork data",
                description:
                  "Description shown when no compatible external agent data is available to import",
              },
              { appName: "Codex" },
            ),
            id: IMPORT_COMMAND_TOAST_ID,
          },
        );
        window.requestAnimationFrame(restoreFocus);
        return;
      }
      setItems([...result.items]);
    } catch {
      toast.danger(
        intl.formatMessage({
          id: "codex.command.importExternalAgent.error",
          defaultMessage: "Couldn’t check for imports",
          description: "Toast shown when detecting external agent data fails",
        }),
        {
          duration: 0,
          description: (
            <Button color="secondary" onClick={() => void runDetection()}>
              <FormattedMessage
                id="codex.command.importExternalAgent.retry"
                defaultMessage="Try again"
                description="Button label to retry detecting external agent data"
              />
            </Button>
          ),
          id: IMPORT_COMMAND_TOAST_ID,
        },
      );
      window.requestAnimationFrame(restoreFocus);
    } finally {
      runningRef.current = false;
      loadingToast.close();
    }
  };

  useCommandHandler("importExternalAgent", () => {
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    void runDetection();
  });

  return items == null ? null : (
    <ExternalAgentImportReviewDialog
      items={items}
      onClose={() => {
        setItems(null);
        window.requestAnimationFrame(() => restoreFocusRef.current?.focus());
      }}
    />
  );
}
