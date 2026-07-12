// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { FormattedMessage } from "../../vendor/react-intl";
import { classNames as cn } from "../../utils/class-names";
import { MIN_VISIBLE_ROWS } from "./process-manager-column-config";
import { rowBackgroundClass } from "./process-manager-row-style";

export function ProcessManagerEmptyState({ visible }: { visible: boolean }) {
  return visible ? (
    <div className="pointer-events-none absolute inset-x-0 top-9 bottom-0 z-[1] flex items-center justify-center px-6 text-sm text-token-description-foreground">
      <FormattedMessage
        id="codex.processManager.empty"
        defaultMessage="No running chat-started processes"
        description="Empty state in the process manager popover"
      />
    </div>
  ) : null;
}

export function ProcessManagerFillerRows({
  columnCount,
  rowCount,
}: {
  columnCount: number;
  rowCount: number;
}) {
  return (
    <>
      {Array.from(
        { length: Math.max(0, MIN_VISIBLE_ROWS - rowCount) },
        (_, offset) => rowCount + offset,
      ).map((index) => (
        <tr
          key={`empty-${index}`}
          aria-hidden={true}
          className={cn(
            "h-10 border-b border-token-border/20 last:border-b-0",
            rowBackgroundClass(index, false),
          )}
        >
          <td colSpan={columnCount} />
        </tr>
      ))}
    </>
  );
}
