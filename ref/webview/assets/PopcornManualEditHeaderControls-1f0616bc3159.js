import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
function a({ as: e = `div`, className: n, style: r, ...i }) {
  return (0, o.createElement)(e, {
    "data-popcorn-header-surface": ``,
    ...i,
    className: t(
      `inline-flex h-8 shrink-0 items-center rounded-xl border-0 bg-surface-elevated-secondary/90 font-sans text-sm leading-5 text-default shadow-lg ring-[0.5px] ring-border backdrop-blur-sm select-none`,
      e === `button` &&
        `cursor-interaction outline-hidden hover:bg-primary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset active:bg-primary-ghost-active`,
      n,
    ),
    style: r,
  });
}
var o;
function s() {
  return (s = e(() => {
    (n(), (o = r()));
  }))();
}
function c() {
  return (0, f.jsx)(`span`, {
    "aria-hidden": `true`,
    "data-popcorn-header-divider": ``,
    className: `h-5 w-px shrink-0 bg-border`,
  });
}
function l({ title: e, trailingContent: t }) {
  return (0, f.jsxs)(a, {
    className: `max-w-full gap-2 px-2`,
    children: [
      (0, f.jsx)(`span`, {
        className: `block max-w-52 min-w-0 truncate px-1 py-1`,
        children: e,
      }),
      t == null
        ? null
        : (0, f.jsxs)(f.Fragment, { children: [(0, f.jsx)(c, {}), t] }),
    ],
  });
}
function u({ ariaLabel: e, children: t, trailingContent: n }) {
  return (0, f.jsx)(a, {
    "aria-label": e,
    className: `max-w-full px-2`,
    role: `toolbar`,
    children: (0, f.jsxs)(`div`, {
      className: `flex items-center gap-2 [&_button_svg]:size-4`,
      children: [
        t,
        n == null
          ? null
          : (0, f.jsxs)(f.Fragment, { children: [(0, f.jsx)(c, {}), n] }),
      ],
    }),
  });
}
function d({
  children: e,
  className: n,
  disabled: r = !1,
  expanded: i,
  label: a,
  onClick: o,
  pressed: s,
  responsiveLabel: c = !1,
  showActiveBackground: l = !0,
  size: u = `compact`,
  testId: d,
  tone: p = `default`,
  variant: m = `default`,
  ...h
}) {
  let g = a != null;
  return (0, f.jsx)(`button`, {
    type: `button`,
    "data-popcorn-header-action": ``,
    "data-has-label": g || void 0,
    "aria-label": a,
    "aria-expanded": i,
    "aria-pressed": s,
    "data-testid": d,
    disabled: r,
    onClick: o,
    className: t(
      `inline-flex cursor-interaction items-center overflow-hidden select-none focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:cursor-default disabled:opacity-40`,
      u === `compact` ? `h-6 min-w-6 rounded-md` : `h-7 min-w-7 rounded-full`,
      g
        ? t(`justify-start`, c ? `max-w-full px-3` : `max-w-40 px-0`)
        : t(u === `compact` ? `w-6` : `w-7`, `justify-center`),
      g && c && `@max-3xl:aspect-square @max-3xl:justify-center @max-3xl:px-0`,
      l && (i || s)
        ? t(
            `bg-text-info/10 text-info enabled:hover:bg-text-info/15`,
            m === `annotation` && `dark:text-info-ghost`,
          )
        : t(
            p === `muted`
              ? `text-tertiary`
              : u === `compact`
                ? `text-token-text-secondary`
                : `text-default`,
            `enabled:hover:bg-primary-ghost-hover enabled:active:bg-primary-ghost-active enabled:hover:text-default`,
          ),
      n,
    ),
    ...h,
    children: (0, f.jsxs)(`span`, {
      className: t(
        `flex min-w-0 items-center`,
        g ? `h-full justify-start` : `w-full justify-center`,
      ),
      children: [
        (0, f.jsx)(`span`, {
          className: t(
            `flex shrink-0 items-center`,
            g &&
              (c
                ? `-translate-x-0.5 rtl:translate-x-0.5`
                : `aspect-square h-full justify-center`),
            g &&
              c &&
              `@max-3xl:aspect-square @max-3xl:h-full @max-3xl:translate-x-0 @max-3xl:justify-center @max-3xl:rtl:translate-x-0`,
          ),
          children: e,
        }),
        g
          ? (0, f.jsx)(`span`, {
              className: t(
                `ms-1 min-w-0 text-sm`,
                !c && (m === `annotation` && u === "default" ? `me-3` : `me-2`),
                c ? `truncate` : `max-w-32 overflow-hidden whitespace-nowrap`,
                c && `@max-3xl:hidden`,
              ),
              "data-viewer-header-collapsible": !0,
              "data-popcorn-header-action-label": ``,
              "data-tooltip-visibility-target": !0,
              children: a,
            })
          : null,
      ],
    }),
  });
}
var f;
function p() {
  return (p = e(() => {
    (n(), s(), (f = i()));
  }))();
}
export { p as a, l as i, u as n, a as o, c as r, s, d as t };
//# sourceMappingURL=PopcornManualEditHeaderControls-1f0616bc3159.js.map
