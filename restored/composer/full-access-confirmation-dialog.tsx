// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js
import type { FormEvent, MouseEvent, ReactNode } from "react";
import { FormattedMessage } from "../vendor/react-intl";
import { openInBrowserFromEvent } from "../runtime/resource-open-runtime";
import { WarningIcon } from "../icons/warning-icon";
import { Button } from "../ui/button";
import {
  DialogBody,
  DialogFooter,
  DialogHeader,
  DialogLayout,
  DialogSection,
  DialogTitle,
} from "../ui/dialog-layout";

const PERMISSIONS_DOCUMENTATION_URL =
  "https://developers.openai.com/codex/concepts/sandboxing#how-you-control-it";

export interface FullAccessConfirmationDialogProps {
  onClose: () => void;
  onConfirm: () => void;
  productName?: "ChatGPT" | "Codex";
}

function PermissionsDocumentationLink({ children }: { children: ReactNode }) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    openInBrowserFromEvent({
      event,
      href: PERMISSIONS_DOCUMENTATION_URL,
      initiator: "open_in_browser_bridge",
    });
  };
  return (
    <button
      type="button"
      className="cursor-interaction underline underline-offset-2 hover:text-token-description-foreground"
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

export function FullAccessConfirmationDialog({
  onClose,
  onConfirm,
  productName = "ChatGPT",
}: FullAccessConfirmationDialogProps) {
  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onConfirm();
    onClose();
  };
  const description =
    productName === "Codex" ? (
      <FormattedMessage
        id="composer.mode.agentMode.fullAccessConfirm.warningDescription"
        defaultMessage="Full access lets Codex access the internet and edit any file on your computer without asking for your approval. This comes with risks like data loss and prompt injection. <link>Learn more.</link>"
        description="Body text in the Codex extension confirmation dialog shown before enabling full-access permissions mode. The link opens documentation about Codex permissions and sandboxing."
        values={{
          link: (children) => (
            <PermissionsDocumentationLink>
              {children}
            </PermissionsDocumentationLink>
          ),
        }}
      />
    ) : (
      <FormattedMessage
        id="composer.mode.agentMode.fullAccessConfirm.warningDescription.chatgptDesktop"
        defaultMessage="Full access lets ChatGPT access the internet and edit any file on your computer without asking for your approval. This comes with risks like data loss and prompt injection. <link>Learn more.</link>"
        description="Body text in the ChatGPT desktop app shown before enabling full-access permissions mode. The link opens documentation about Codex permissions and sandboxing."
        values={{
          link: (children) => (
            <PermissionsDocumentationLink>
              {children}
            </PermissionsDocumentationLink>
          ),
        }}
      />
    );

  return (
    <DialogLayout
      open
      contentClassName="!w-[450px]"
      onOpenChange={handleOpenChange}
    >
      <form onSubmit={handleSubmit}>
        <DialogBody>
          <DialogTitle className="sr-only">
            <FormattedMessage
              id="composer.mode.agentMode.fullAccessConfirm.warningTitle"
              defaultMessage="Are you sure?"
              description="Title for confirmation dialog when switching to full-access permissions mode"
            />
          </DialogTitle>
          <DialogSection>
            <DialogHeader
              title={
                <FormattedMessage
                  id="composer.mode.agentMode.fullAccessConfirm.warningTitle"
                  defaultMessage="Are you sure?"
                  description="Title for confirmation dialog when switching to full-access permissions mode"
                />
              }
            />
            <p className="mt-3 text-pretty text-sm text-token-description-foreground">
              {description}
            </p>
          </DialogSection>
          <DialogSection>
            <DialogFooter>
              <Button color="secondary" size="large" onClick={onClose}>
                <FormattedMessage
                  id="composer.mode.agentMode.fullAccessConfirm.goBack"
                  defaultMessage="Cancel"
                  description="Button to cancel enabling full-access"
                />
              </Button>
              <Button color="danger" size="large" type="submit">
                <WarningIcon className="icon-xs shrink-0" />
                <FormattedMessage
                  id="composer.mode.agentMode.fullAccessConfirm.turnOnButton"
                  defaultMessage="Turn on full access"
                  description="Primary button in the confirmation dialog that enables full-access permissions mode"
                />
              </Button>
            </DialogFooter>
          </DialogSection>
        </DialogBody>
      </form>
    </DialogLayout>
  );
}
