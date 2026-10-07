import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Hcn as t, Ucn as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, t as a } from "./proxy-c521b200fc0e.js";
import { n as o, t as s } from "./use-reduced-motion-dfb22ebb9e17.js";
var c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      s(),
      (c = r()),
      (l = 168),
      (u = (e, t) => (t > 0 ? (Math.max(0, e) / t) * l : 0)),
      (d = (e, t) => {
        switch (e) {
          case `candidate`:
            return `var(--learning-block-accent-surface)`;
          case `comparison`:
            return `var(--learning-block-color-primary)`;
          case `sorted`:
            return t === `primary`
              ? `var(--learning-block-color-primary)`
              : `var(--learning-block-color-companion)`;
          case `remaining`:
            return `var(--text-tertiary)`;
        }
      }),
      (f = (e, t) => {
        switch (e) {
          case `candidate`:
            return `border-2 border-[var(--learning-block-color-primary)] bg-[var(--learning-block-accent-surface)]`;
          case `comparison`:
            return `border-2 border-[var(--learning-block-color-primary)]`;
          case `sorted`:
            return t === `primary`
              ? `border-[var(--learning-block-color-primary)]`
              : `border-[var(--learning-block-color-companion)]`;
          case `remaining`:
            return `border-token-border-heavy`;
        }
      }),
      (p = ({
        ariaLabel: e,
        details: n,
        heading: r,
        headerMinHeightPx: a,
        items: s,
        maxValue: l,
        presentationMode: p = `standard`,
        sortedColor: m = `companion`,
      }) => {
        "use forget";
        let h = o();
        return p === `thumbnail`
          ? (0, c.jsx)(`div`, {
              "aria-label": e,
              className: `flex h-full w-full items-end justify-center gap-2 overflow-hidden p-6`,
              "data-sort-bar-thumbnail": !0,
              role: `img`,
              children: s.map((e) =>
                (0, c.jsx)(
                  i.div,
                  {
                    className: `flex h-full min-w-0 flex-1 items-end justify-center`,
                    layout: !h && `position`,
                    transition: { duration: h ? 0 : 0.3 },
                    children: (0, c.jsx)(`div`, {
                      className: t(
                        `w-full max-w-3 rounded-t-sm border border-transparent transition-[height,background-color,border-color] duration-300 motion-reduce:transition-none`,
                        e.role === `candidate` &&
                          `border-[var(--learning-block-color-primary)]`,
                      ),
                      "data-sort-bar-id": e.id,
                      "data-sort-bar-role": e.role,
                      style: {
                        backgroundColor: d(e.role, m),
                        height: `${l > 0 ? (Math.max(0, e.value) / l) * 100 : 0}%`,
                      },
                    }),
                  },
                  e.id,
                ),
              ),
            })
          : (0, c.jsx)(`div`, {
              className: `h-full w-full overflow-y-auto`,
              children: (0, c.jsx)(`div`, {
                className: `learning-block-wide-safe-spacing flex min-h-full items-center justify-center p-6`,
                children: (0, c.jsxs)(`div`, {
                  "aria-label": e,
                  className: `w-full max-w-[560px]`,
                  "data-sort-bar-visualization": !0,
                  role: `img`,
                  children: [
                    (0, c.jsxs)(`div`, {
                      className: `flex min-h-20 w-full min-w-0 flex-col items-center px-10 text-center`,
                      "data-sort-bar-header": ``,
                      style: a === void 0 ? void 0 : { minHeight: a },
                      children: [
                        (0, c.jsx)(`div`, {
                          className: `text-token-text-primary max-w-full min-w-0 self-stretch text-xs leading-5 font-semibold [overflow-wrap:anywhere] hyphens-auto`,
                          children: r,
                        }),
                        n
                          ? (0, c.jsx)(`div`, {
                              className: `text-token-text-secondary mt-2 max-w-full min-w-0 self-stretch text-xs leading-4 [overflow-wrap:anywhere] hyphens-auto`,
                              children: n,
                            })
                          : null,
                      ],
                    }),
                    (0, c.jsxs)(`div`, {
                      className: `px-4 pt-4`,
                      dir: `ltr`,
                      children: [
                        (0, c.jsx)(`div`, {
                          className: `border-token-border-heavy grid h-48 items-end gap-2 border-b sm:gap-4`,
                          style: {
                            gridTemplateColumns: `repeat(${s.length}, minmax(0, 1fr))`,
                          },
                          children: s.map((e) =>
                            (0, c.jsx)(
                              i.div,
                              {
                                className: `relative flex h-full min-w-0 items-end justify-center`,
                                layout: !h && `position`,
                                transition: { duration: h ? 0 : 0.3 },
                                children: (0, c.jsx)(`div`, {
                                  className: t(
                                    `text-token-text-primary relative z-10 flex w-full max-w-12 items-start justify-center rounded-t-md border pt-1 text-xs font-semibold transition-[height,background-color,border-color] duration-300 motion-reduce:transition-none`,
                                    f(e.role, m),
                                  ),
                                  "data-sort-bar-id": e.id,
                                  "data-sort-bar-role": e.role,
                                  "data-sort-bar-value": e.value,
                                  style: { height: `${u(e.value, l)}px` },
                                  children: e.label,
                                }),
                              },
                              e.id,
                            ),
                          ),
                        }),
                        (0, c.jsx)(`div`, {
                          className: `mt-2 grid gap-2 sm:gap-4`,
                          style: {
                            gridTemplateColumns: `repeat(${s.length}, minmax(0, 1fr))`,
                          },
                          children: s.map((e) =>
                            (0, c.jsx)(
                              `div`,
                              {
                                className: `text-token-text-tertiary text-center text-xs`,
                                "data-sort-bar-position": !0,
                                children: e.positionLabel,
                              },
                              `position-${e.id}`,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            });
      }));
  }))();
}
export { m as n, p as t };
//# sourceMappingURL=sort-bar-visualization-b28df80c0a0c.js.map
