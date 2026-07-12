// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import { Fragment, useLayoutEffect, type ReactNode } from "react";
import {
  useAppScopeValue,
  appScopeO as useAppScopeStore,
} from "../boundaries/app-scope";
import {
  createToastApi,
  removeToast,
  toastApiSignal,
  toastIdsSignal,
  toastRecordSignal,
} from "./toast-signal";
import { Toast } from "./toast";

export interface ToastViewportHostProps {
  children: ReactNode;
}

interface ToastRecord {
  content?: ReactNode;
  description?: ReactNode;
  duration?: number;
  hasCloseButton?: boolean;
  isShown?: boolean;
  level: "info" | "success" | "warning" | "danger";
  testId?: string;
  title?: ReactNode;
}

function ToastItem({ toastId }: { toastId: string }): React.ReactElement {
  const store = useAppScopeStore();
  const toast = useAppScopeValue<ToastRecord>(toastRecordSignal, toastId);
  return (
    <Toast
      content={toast.content}
      description={toast.description}
      duration={toast.duration}
      hasCloseButton={toast.hasCloseButton}
      isShown={toast.isShown}
      level={toast.level}
      onRemove={() => removeToast(store, toastId)}
      testId={toast.testId}
      title={toast.title}
    />
  );
}

/** AKe: installs the scoped toast API and renders the fixed toast viewport. */
export function ToastViewportHost({
  children,
}: ToastViewportHostProps): React.ReactElement {
  const store = useAppScopeStore();
  const toastIds = useAppScopeValue<string[]>(toastIdsSignal);

  useLayoutEffect(() => {
    store.set(toastApiSignal, createToastApi(store));
  }, [store]);

  return (
    <Fragment>
      {children}
      <span className="pointer-events-none fixed inset-0 z-[60] mx-auto my-2 flex max-w-(--composer-adjacent-max-width) flex-col items-center justify-start md:pb-5">
        {toastIds.map((toastId) => (
          <ToastItem key={toastId} toastId={toastId} />
        ))}
      </span>
    </Fragment>
  );
}
