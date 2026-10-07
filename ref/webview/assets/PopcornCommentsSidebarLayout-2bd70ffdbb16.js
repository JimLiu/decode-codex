import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Hcn as t, Ucn as n, eln as r } from "./app-shared-122c56612a72.js";
import { I as i, L as a } from "./PopcornIcons-fca0954ea5ae.js";
function o({ adjacentToSelected: e }) {
  return (0, c.jsx)(`div`, {
    "aria-hidden": !0,
    className: t(`mx-2 my-3 h-px shrink-0 bg-border-subtle`, e && `invisible`),
  });
}
function s({
  children: e,
  labels: n,
  embedded: r = !1,
  controls: a,
  closeButton: o,
  header: s,
  onClose: l,
  testId: u,
}) {
  return (0, c.jsxs)(`aside`, {
    "aria-label": n.sidebar,
    className: t(
      `flex h-full min-h-0 max-w-full shrink-0 flex-col overflow-hidden text-default`,
      r
        ? `w-full`
        : `w-74 rounded-2xl bg-surface shadow-card ring-1 ring-border ring-inset`,
    ),
    "data-testid": u,
    children: [
      s ??
        (0, c.jsxs)(`header`, {
          className: `flex h-11 shrink-0 items-center justify-between gap-2 py-1 ps-4 pe-2`,
          children: [
            (0, c.jsx)(`h2`, {
              className: `text-base leading-5 font-medium text-secondary select-none`,
              children: n.heading,
            }),
            (0, c.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                a,
                o ??
                  (0, c.jsx)(`button`, {
                    type: `button`,
                    "aria-label": n.close,
                    className: `flex size-7 cursor-interaction items-center justify-center rounded-lg text-secondary hover:bg-primary-ghost-hover focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring`,
                    onClick: l,
                    children: (0, c.jsx)(i, {}),
                  }),
              ],
            }),
          ],
        }),
      e,
    ],
  });
}
var c;
function l() {
  return (l = e(() => {
    (n(), a(), (c = r()));
  }))();
}
export { s as n, l as r, o as t };
//# sourceMappingURL=PopcornCommentsSidebarLayout-2bd70ffdbb16.js.map
