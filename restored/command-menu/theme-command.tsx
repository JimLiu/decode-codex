// Restored from ref/webview/assets/app-initial~app-main~page-hSvsQcNf.js (QGe/$Ge).
// Command-menu theme entry and its exclusive theme-picker subpage.
import { FormattedMessage, useIntl } from "../vendor/react-intl";
import {
  appScopeO as useAppScopeStore,
  useAppScopeValue,
} from "../boundaries/app-scope";
import {
  CommandMenuGroup,
  CommandMenuItem,
  MoonIcon,
  SettingKeys,
  toThemeVariant,
  useCommandMenuRegistration,
  useThemePreference,
  writeScopedSetting,
} from "../boundaries/onboarding-commons-externals.facade";
import { ChevronRightIcon } from "../icons/chevron-right-icon";
import { SunIcon } from "../icons/sun-icon";
import {
  commandMenuNavigationStackSignal,
  type CommandMenuNavigationFrame,
} from "../runtime/command-menu-runtime";
import { ThemePresetPreviewRows } from "./theme-preview";
import { useCodeThemes } from "./theme-preview-runtime";

type ThemeVariant = "dark" | "light";

export const THEMES_COMMAND_MENU_PAGE_ID = "themes";

function ThemePickerRows({
  close,
  variant,
}: {
  close: () => void;
  variant: ThemeVariant;
}) {
  const store = useAppScopeStore();
  const intl = useIntl();
  const targetVariant: ThemeVariant = variant === "dark" ? "light" : "dark";
  const switchLabel =
    targetVariant === "dark"
      ? intl.formatMessage({
          id: "codex.command.switchTheme.dark",
          defaultMessage: "Switch to dark theme",
          description: "Command menu item to switch the app to dark theme",
        })
      : intl.formatMessage({
          id: "codex.command.switchTheme.light",
          defaultMessage: "Switch to light theme",
          description: "Command menu item to switch the app to light theme",
        });
  const presetDescription =
    variant === "dark"
      ? intl.formatMessage({
          id: "codex.command.switchTheme.darkPresetDescription",
          defaultMessage: "Dark color theme",
          description: "Command menu description for a dark theme preset row",
        })
      : intl.formatMessage({
          id: "codex.command.switchTheme.lightPresetDescription",
          defaultMessage: "Light color theme",
          description: "Command menu description for a light theme preset row",
        });

  return (
    <>
      <CommandMenuItem
        value={`theme ${switchLabel}`}
        keywords={["toggle switch appearance dark light night"]}
        title={switchLabel}
        LeftIcon={targetVariant === "dark" ? MoonIcon : SunIcon}
        onSelect={() => {
          writeScopedSetting(store, SettingKeys.theme, targetVariant, {
            optimistic: false,
          });
          close();
        }}
      />
      <CommandMenuGroup
        heading={
          <span className="block px-2 pt-2 text-sm text-token-description-foreground">
            <FormattedMessage
              id="codex.commandMenu.colorThemesGroup"
              defaultMessage="Color themes"
              description="Command group label for color themes in the command menu"
            />
          </span>
        }
        className="flex flex-col"
        style={{ gap: "var(--spacing)" }}
      >
        <ThemePresetPreviewRows
          close={close}
          themePresetDescription={presetDescription}
          variant={variant}
        />
      </CommandMenuGroup>
    </>
  );
}

export function ThemeCommand() {
  const store = useAppScopeStore();
  const intl = useIntl();
  const variant = toThemeVariant(useThemePreference()) as ThemeVariant;
  const { selectedCodeTheme } = useCodeThemes(variant);
  const navigationStack = useAppScopeValue<CommandMenuNavigationFrame[]>(
    commandMenuNavigationStackSignal,
  );
  const isThemePage =
    navigationStack.at(-1)?.id === THEMES_COMMAND_MENU_PAGE_ID;
  const title = intl.formatMessage({
    id: "codex.command.theme",
    defaultMessage: "Theme",
    description: "Command menu item that opens the theme picker",
  });
  const searchPlaceholder = intl.formatMessage({
    id: "codex.commandMenu.searchThemesPlaceholder",
    defaultMessage: "Search themes",
    description: "Placeholder shown while searching themes in the command menu",
  });

  useCommandMenuRegistration({
    id: "theme",
    exclusive: isThemePage,
    groupKey: "configure",
    dependencies: [
      isThemePage,
      variant,
      searchPlaceholder,
      selectedCodeTheme.id,
      selectedCodeTheme.label,
      title,
    ],
    order: 0,
    render: (close, clearSearch) =>
      isThemePage ? (
        <ThemePickerRows
          key="theme-command-menu"
          close={close}
          variant={variant}
        />
      ) : (
        <CommandMenuItem
          key="theme"
          value={`theme appearance ${selectedCodeTheme.label}`}
          keywords={["color theme preset dark light night"]}
          title={title}
          description={selectedCodeTheme.label}
          LeftIcon={variant === "dark" ? MoonIcon : SunIcon}
          RightIcon={ChevronRightIcon}
          onSelect={() => {
            clearSearch();
            store.set(commandMenuNavigationStackSignal, [
              ...navigationStack,
              {
                id: THEMES_COMMAND_MENU_PAGE_ID,
                searchPlaceholder,
                title,
              },
            ]);
          }}
        />
      ),
  });

  return null;
}
