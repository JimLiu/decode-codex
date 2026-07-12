// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (IGe).
import { useIntl } from "../vendor/react-intl";
import {
  CommandMenuItem,
  SettingKeys,
  useCommandMenuRegistration,
  useFeatureGate,
  useSettingValue,
  useStore,
  writeScopedSetting,
} from "../boundaries/onboarding-commons-externals.facade";
import { currentRouteSignal } from "../conversations/current-route-signal";

const GIT_REVIEW_MODE_GATE = "2333235660";

export function GitReviewModeCommand() {
  const store = useStore(currentRouteSignal);
  const intl = useIntl();
  const enabled = useFeatureGate(GIT_REVIEW_MODE_GATE);
  const isFullReview = useSettingValue(SettingKeys.reviewMode) === "full";
  const title = isFullReview
    ? intl.formatMessage({
        id: "codex.command.gitReview.lastTurnOnly",
        defaultMessage: "Disable Git-Based Review",
        description:
          "Command menu item that limits Git Review to Last Turn changes",
      })
    : intl.formatMessage({
        id: "codex.command.gitReview.full",
        defaultMessage: "Enable Git-Based Review",
        description:
          "Command menu item that enables every Git Review source",
      });
  const description = isFullReview
    ? intl.formatMessage({
        id: "codex.command.gitReview.lastTurnOnlyDescription",
        defaultMessage: "Only show Last Turn in the Review panel",
        description:
          "Description for the command that limits Git Review to Last Turn",
      })
    : intl.formatMessage({
        id: "codex.command.gitReview.fullDescription",
        defaultMessage: "Restore Git-Based Review sources",
        description:
          "Description for the command that enables Full Git Review",
      });

  useCommandMenuRegistration({
    id: "git-review-mode",
    enabled,
    groupKey: "configure",
    dependencies: [description, enabled, isFullReview, title],
    order: 1,
    render: (close) => (
      <CommandMenuItem
        key="git-review-mode"
        value={`git review ${title}`}
        keywords={["git based review sources last turn"]}
        title={title}
        description={description}
        onSelect={() => {
          writeScopedSetting(
            store,
            SettingKeys.reviewMode,
            isFullReview ? "last-turn-only" : "full",
          );
          close();
        }}
      />
    ),
  });

  return null;
}
