// Restored from ref/webview/assets/local-conversation-page-BU8CFfWN.js
import React from "react";

import { FormattedMessage } from "../../vendor/react-intl";

export type RemoteConnectionUnavailableProps = {
  onOpenConnectionSettings(): void;
};

export function RemoteConnectionUnavailable({
  onOpenConnectionSettings,
}: RemoteConnectionUnavailableProps): React.ReactElement {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
      <h1 className="text-lg font-medium">
        <FormattedMessage
          id="localConversation.remoteConnectionUnavailable.title"
          defaultMessage="Remote connection unavailable"
        />
      </h1>
      <p className="max-w-md text-sm text-token-text-secondary">
        <FormattedMessage
          id="localConversation.remoteConnectionUnavailable.description"
          defaultMessage="This task's remote connection is no longer configured. Add it again in Settings to continue"
        />
      </p>
      <button
        className="rounded-md bg-token-bg-secondary px-3 py-1.5 text-sm hover:bg-token-bg-tertiary"
        onClick={onOpenConnectionSettings}
        type="button"
      >
        <FormattedMessage
          id="localConversation.remoteConnectionUnavailable.action"
          defaultMessage="Open connection settings"
        />
      </button>
    </div>
  );
}

export default RemoteConnectionUnavailable;
