// Restored from ref/webview/assets/app-initial~app-main~quick-chat-window-page-BcSWfURC.js
import { useState, type ComponentProps, type ReactNode } from "react";
import clsx from "clsx";
import { ChevronIcon } from "../icons/chevron-icon";
import { Spinner } from "../ui/spinner";
import { useResizeObserverRef } from "../utils/use-resize-observer";
import { ComposerFooterLabel, composerFooterClasses } from "./composer-footer";
import { Button } from "../ui/button";

export type ComposerFooterSelectedValueForeground =
  | "primary"
  | "tertiary"
  | "warning";

export type ComposerFooterSelectedValueIndicator =
  | "none"
  | "pending"
  | "chevron"
  | "collapsible-chevron";

export interface ComposerFooterSelectedValueProps {
  categoryLabel?: ReactNode;
  collapse?: "sm" | "xs" | "secondary" | "none";
  foreground: ComposerFooterSelectedValueForeground;
  icon?: ReactNode;
  indicator: ComposerFooterSelectedValueIndicator;
  selectedValue?: ReactNode;
  selectedValueClassName?: string;
}

export interface ComposerFooterSelectedButtonProps
  extends Omit<
    ComponentProps<typeof Button>,
    "children" | "color" | "size"
  > {
  categoryLabel?: ReactNode;
  collapse?: ComposerFooterSelectedValueProps["collapse"];
  icon?: ReactNode;
  indicator: ComposerFooterSelectedValueIndicator;
  value?: ReactNode;
  valueClassName?: string;
}

export interface ComposerFooterSelectedDisplayProps {
  categoryLabel?: ReactNode;
  className?: string;
  collapse?: ComposerFooterSelectedValueProps["collapse"];
  icon?: ReactNode;
  value?: ReactNode;
  valueClassName?: string;
}

function getForegroundClassName(
  foreground: ComposerFooterSelectedValueForeground,
): string {
  switch (foreground) {
    case "primary":
      return "text-token-text-primary";
    case "tertiary":
      return "text-token-text-tertiary";
    case "warning":
      return "text-token-editor-warning-foreground";
  }
}

export function ComposerFooterSelectedValue({
  categoryLabel,
  collapse,
  icon,
  indicator,
  selectedValue,
  selectedValueClassName,
  foreground,
}: ComposerFooterSelectedValueProps) {
  const foregroundClassName = getForegroundClassName(foreground);
  const iconForegroundClassName = clsx(
    foregroundClassName,
    "[&_svg]:size-4 [&_svg]:text-current",
  );
  const [valueContainerWidth, setValueContainerWidth] = useState<number | null>(
    null,
  );
  const [valueContentWidth, setValueContentWidth] = useState<number | null>(
    null,
  );
  const valueContainerRef = useResizeObserverRef<HTMLSpanElement>(
    (_entry, element) => setValueContainerWidth(element.clientWidth),
  );
  const valueContentRef = useResizeObserverRef<HTMLSpanElement>(
    (_entry, element) => setValueContentWidth(element.scrollWidth),
  );
  const valueOverflows =
    valueContainerWidth != null &&
    valueContentWidth != null &&
    valueContentWidth > valueContainerWidth;

  let indicatorElement: ReactNode;
  switch (indicator) {
    case "none":
      indicatorElement = null;
      break;
    case "pending":
      indicatorElement = (
        <Spinner className={clsx("icon-xs shrink-0", foregroundClassName)} />
      );
      break;
    case "chevron":
      indicatorElement = (
        <ChevronIcon
          className={clsx(
            composerFooterClasses.dropdownLabelChevron,
            "icon-xs shrink-0",
            foregroundClassName,
          )}
        />
      );
      break;
    case "collapsible-chevron":
      indicatorElement = (
        <span
          className={clsx(
            composerFooterClasses.secondaryChevron,
            composerFooterClasses.dropdownLabelChevron,
            "inline-flex size-4 items-center justify-center self-center",
          )}
        >
          <ChevronIcon
            className={clsx("icon-xs shrink-0", foregroundClassName)}
          />
        </span>
      );
      break;
  }

  const iconElement =
    icon == null ? null : (
      <span
        className={clsx(
          "flex size-4 shrink-0 items-center justify-center self-center leading-none [&_svg]:block",
          iconForegroundClassName,
        )}
      >
        {icon}
      </span>
    );
  const textElement =
    categoryLabel != null || selectedValue != null ? (
      <span
        className={clsx(
          composerFooterClasses.dropdownLabelText,
          categoryLabel != null &&
            composerFooterClasses.dropdownLabelTextWithCategory,
          "inline-flex min-w-0 -translate-y-px items-center gap-1 text-left",
        )}
      >
        {categoryLabel == null ? null : (
          <span
            className={clsx(
              composerFooterClasses.dropdownLabelCategory,
              "hidden shrink-0 font-normal text-token-text-primary",
            )}
          >
            {categoryLabel}
          </span>
        )}
        <ComposerFooterLabel
          ref={valueContainerRef}
          className={clsx(
            composerFooterClasses.dropdownLabelValue,
            "min-w-0 truncate font-normal whitespace-nowrap",
            iconForegroundClassName,
            selectedValueClassName,
          )}
          collapse={collapse === "none" ? undefined : collapse}
        >
          <span
            ref={valueContentRef}
            className={clsx(
              composerFooterClasses.dropdownLabelValueContent,
              "block max-w-full min-w-0 truncate",
              valueOverflows &&
                composerFooterClasses.dropdownLabelValueOverflowing,
            )}
            data-tooltip-overflow-target
          >
            {selectedValue}
          </span>
        </ComposerFooterLabel>
      </span>
    ) : null;

  return (
    <>
      {iconElement}
      {textElement}
      {indicatorElement}
    </>
  );
}

export function ComposerFooterSelectedButton({
  categoryLabel,
  className,
  collapse,
  icon,
  indicator,
  value,
  valueClassName,
  ...buttonProps
}: ComposerFooterSelectedButtonProps) {
  return (
    <Button
      className={clsx(
        composerFooterClasses.utilityBarLabel,
        "min-w-0 items-center",
        className,
      )}
      color="ghost"
      size="composerSm"
      {...buttonProps}
    >
      <ComposerFooterSelectedValue
        categoryLabel={categoryLabel}
        collapse={collapse}
        foreground="primary"
        icon={icon}
        indicator={indicator}
        selectedValue={value}
        selectedValueClassName={valueClassName}
      />
    </Button>
  );
}

export function ComposerFooterSelectedDisplay({
  categoryLabel,
  className,
  collapse,
  icon,
  value,
  valueClassName,
}: ComposerFooterSelectedDisplayProps) {
  return (
    <div
      className={clsx(
        composerFooterClasses.utilityBarLabel,
        "flex min-w-0 items-center gap-1",
        className,
      )}
    >
      <ComposerFooterSelectedValue
        categoryLabel={categoryLabel}
        collapse={collapse}
        foreground="primary"
        icon={icon}
        indicator="none"
        selectedValue={value}
        selectedValueClassName={valueClassName}
      />
    </div>
  );
}

export function initComposerFooterSelectedValueChunk(): void {}
