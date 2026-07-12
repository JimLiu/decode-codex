// Restored from ref/webview/assets/composer-footer-DyRbFsKV.js
// Composer footer layout primitives shared by composer-adjacent controls.
import type { ComponentPropsWithoutRef, Ref } from "react";
import clsx from "clsx";
const composerFooterClasses = {
  footer: "_footer_uoylu_2",
  homeUtilityBar: "_homeUtilityBar_uoylu_2",
  utilityBarLabel: "_utilityBarLabel_uoylu_2",
  dropdownLabelCategory: "_dropdownLabelCategory_uoylu_2",
  dropdownLabelValue: "_dropdownLabelValue_uoylu_2",
  dropdownLabelValueContent: "_dropdownLabelValueContent_uoylu_2",
  dropdownLabelValueOverflowing: "_dropdownLabelValueOverflowing_uoylu_2",
  dropdownLabelText: "_dropdownLabelText_uoylu_2",
  dropdownLabelTextWithCategory: "_dropdownLabelTextWithCategory_uoylu_2",
  dropdownLabelChevron: "_dropdownLabelChevron_uoylu_2",
  defaultUtilityBarOnly: "_defaultUtilityBarOnly_uoylu_2",
  runLocationEnvironmentSuffix: "_runLocationEnvironmentSuffix_uoylu_2",
  homeUtilityBarOnly: "_homeUtilityBarOnly_uoylu_2",
  projectClearAvailable: "_projectClearAvailable_uoylu_2",
  projectClearButton: "_projectClearButton_uoylu_2",
  labelSm: "_labelSm_uoylu_2",
  labelXs: "_labelXs_uoylu_2",
  secondaryLabel: "_secondaryLabel_uoylu_2",
  secondaryChevron: "_secondaryChevron_uoylu_2",
};
type ComposerFooterRootProps = ComponentPropsWithoutRef<"div"> & {
  responsive?: boolean;
};
export type ComposerFooterLabelProps = ComponentPropsWithoutRef<"span"> & {
  collapse?: "sm" | "xs" | "secondary";
  ref?: Ref<HTMLSpanElement>;
};
function ComposerFooterLabel({
  className,
  collapse,
  ref,
  ...spanProps
}: ComposerFooterLabelProps) {
  let collapseClassName: string | undefined;
  switch (collapse) {
    case "sm":
      collapseClassName = composerFooterClasses.labelSm;
      break;
    case "xs":
      collapseClassName = composerFooterClasses.labelXs;
      break;
    case "secondary":
      collapseClassName = clsx(
        composerFooterClasses.labelSm,
        composerFooterClasses.secondaryLabel,
      );
      break;
  }
  return (
    <span
      ref={ref}
      className={clsx(collapseClassName, className)}
      {...spanProps}
    />
  );
}
function ComposerFooterSecondaryChevron({
  className,
  ...spanProps
}: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={clsx(
        composerFooterClasses.secondaryChevron,
        "inline-flex",
        className,
      )}
      {...spanProps}
    />
  );
}
function ComposerFooterRoot({
  className,
  responsive,
  ...divProps
}: ComposerFooterRootProps) {
  const responsiveClassName =
    (responsive === undefined ? true : responsive) &&
    composerFooterClasses.footer;
  return (
    <div
      className={clsx("select-none", responsiveClassName, className)}
      {...divProps}
    />
  );
}
export {
  composerFooterClasses,
  ComposerFooterLabel,
  ComposerFooterSecondaryChevron,
  ComposerFooterRoot,
};
