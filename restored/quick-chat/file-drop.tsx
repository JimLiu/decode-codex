// Restored from ref/webview/assets/app-initial~app-main~quick-chat-window-page-BcSWfURC.js
// Quick Chat file drag/drop extraction, global target listeners, and overlay.
import { useEffect, useEffectEvent, useState } from "react";
import { FormattedMessage } from "../vendor/react-intl";

const FILE_DRAG_TYPE = "Files";
const FILE_DRAG_EVENTS = [
  "dragenter",
  "dragover",
  "dragleave",
  "drop",
] as const;

export function dataTransferContainsFiles(
  dataTransfer: DataTransfer | null | undefined,
) {
  if (dataTransfer == null) return false;
  if (Array.from(dataTransfer.items ?? []).some((item) => item.kind === "file")) {
    return true;
  }
  for (let index = 0; index < dataTransfer.types.length; index += 1) {
    if (dataTransfer.types[index] === FILE_DRAG_TYPE) return true;
  }
  return false;
}

export function extractQuickChatDroppedFiles(
  dataTransfer: DataTransfer | null | undefined,
) {
  if (dataTransfer == null) return [];
  const fileItems = Array.from(dataTransfer.items ?? []).filter(
    (item) => item.kind === "file",
  );
  if (dataTransfer.files.length > 0) {
    return Array.from(dataTransfer.files).filter(
      (_file, index) =>
        fileItems[index]?.webkitGetAsEntry?.()?.isDirectory !== true,
    );
  }
  return fileItems.flatMap((item) => {
    if (item.webkitGetAsEntry?.()?.isDirectory === true) return [];
    const file = item.getAsFile();
    return file == null ? [] : [file];
  });
}

function updateFileDropEvent(event: DragEvent, disabled: boolean) {
  if (event.dataTransfer == null) return;
  event.preventDefault();
  event.stopPropagation();
  event.dataTransfer.dropEffect = disabled ? "none" : "copy";
}

export function isQuickChatFileDropDisabled({
  composerDropDisabled,
  hasNestedView,
  pendingRequest,
  pendingRequestResolved,
}: {
  composerDropDisabled: boolean;
  hasNestedView: boolean;
  pendingRequest: unknown;
  pendingRequestResolved: boolean;
}) {
  return (
    composerDropDisabled ||
    (pendingRequest != null && !pendingRequestResolved) ||
    hasNestedView
  );
}

export function useQuickChatFileDrop({
  disabled,
  dropTarget = null,
  onFilesDropped,
}: {
  disabled: boolean;
  dropTarget?: Window | HTMLElement | null;
  onFilesDropped(files: File[]): void;
}) {
  const [isDragActive, setIsDragActive] = useState(false);
  const onDragEnterOrOver = (event: DragEvent) => {
    if (!dataTransferContainsFiles(event.dataTransfer)) return;
    updateFileDropEvent(event, disabled);
    setIsDragActive(!disabled);
  };
  const onDragLeave = (event: DragEvent) => {
    const relatedTarget = event.relatedTarget;
    if (
      relatedTarget instanceof Node &&
      ((event.currentTarget instanceof Node &&
        event.currentTarget.contains(relatedTarget)) ||
        (event.currentTarget === window &&
          document.documentElement.contains(relatedTarget)))
    ) {
      return;
    }
    setIsDragActive(false);
  };
  const onDrop = (event: DragEvent) => {
    if (!dataTransferContainsFiles(event.dataTransfer)) return;
    updateFileDropEvent(event, disabled);
    setIsDragActive(false);
    if (disabled) return;
    const files = extractQuickChatDroppedFiles(event.dataTransfer);
    if (files.length > 0) onFilesDropped(files);
  };
  const handleEvent = useEffectEvent((event: Event) => {
    const dragEvent = event as DragEvent;
    if (dragEvent.type === "dragleave") onDragLeave(dragEvent);
    else if (dragEvent.type === "drop") onDrop(dragEvent);
    else onDragEnterOrOver(dragEvent);
  });

  useEffect(() => {
    if (dropTarget == null) return;
    for (const eventName of FILE_DRAG_EVENTS) {
      dropTarget.addEventListener(eventName, handleEvent, true);
    }
    return () => {
      for (const eventName of FILE_DRAG_EVENTS) {
        dropTarget.removeEventListener(eventName, handleEvent, true);
      }
    };
  }, [dropTarget]);

  return {
    isDragActive,
    onDragEnter: onDragEnterOrOver,
    onDragLeave,
    onDragOver: onDragEnterOrOver,
    onDrop,
  };
}

export function QuickChatFileDropOverlay() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-token-editor-group-drop-background/60"
      data-chatgpt-file-drop-overlay
    >
      <div className="inline-flex items-center rounded-md border border-token-border/50 bg-token-editor-group-drop-into-prompt-background px-3 py-1 text-sm text-token-editor-group-drop-into-prompt-foreground shadow">
        <FormattedMessage
          id="chatgptConversations.fileDropTarget.dropToAttach"
          defaultMessage="Drop files to attach"
          description="Overlay shown while dragging files over a ChatGPT conversation in Codex Desktop"
        />
      </div>
    </div>
  );
}
