import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
var a, o, s, c, l;
function u() {
  return (u = e(() => {
    (n(),
      (a = i()),
      (o = { key: `root`, expression: `sqrt(x)` }),
      (s = { key: `power`, expression: `x^(1/2)` }),
      (c = (e, t) => {
        switch (e.key) {
          case `root`:
            return {
              title: t.formatMessage({
                id: `learningBlock.rootPowerEquivalence.radicalFormTitle`,
                defaultMessage: `radical form`,
              }),
              detail: t.formatMessage({
                id: `learningBlock.rootPowerEquivalence.squareRootDetail`,
                defaultMessage: `square root`,
              }),
            };
          case `power`:
            return {
              title: t.formatMessage({
                id: `learningBlock.rootPowerEquivalence.powerFormTitle`,
                defaultMessage: `power form`,
              }),
              detail: t.formatMessage({
                id: `learningBlock.rootPowerEquivalence.halfPowerDetail`,
                defaultMessage: `half power`,
              }),
            };
        }
      }),
      (l = ({ content: e }) => {
        "use forget";
        let n = r(),
          i = e.replace(/\s+/g, ``),
          l = i.startsWith(`x^{1/2}`) || i.startsWith(`x^(1/2)`),
          u = l ? s : o,
          d = l ? o : s,
          f = n.formatMessage({
            id: `learningBlock.rootPowerEquivalence.rootPowerEquivalenceVisualizationShowingSquareRoot`,
            defaultMessage: `Root-power equivalence visualization showing square-root notation and one-half exponent notation as equivalent forms of the same quantity.`,
          });
        return (0, a.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, a.jsxs)(`div`, {
            role: `img`,
            "aria-label": f,
            className: `grid w-full max-w-[360px] gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--constant-background)] p-4`,
            children: [
              (0, a.jsx)(`div`, {
                className: `text-token-text-secondary text-center text-[11px] font-medium tracking-[0.08em] uppercase`,
                children: (0, a.jsx)(t, {
                  id: `learningBlock.rootPowerEquivalence.heading`,
                  defaultMessage: `same quantity, two notations`,
                }),
              }),
              (0, a.jsxs)(`div`, {
                className: `grid grid-cols-[1fr_auto_1fr] items-center gap-3`,
                children: [
                  [u, d].map((e, t) => {
                    let r = c(e, n);
                    return (0, a.jsxs)(
                      `div`,
                      {
                        className:
                          t === 0
                            ? `col-start-1 rounded-xl border border-[var(--border-subtle)] p-3`
                            : `col-start-3 rounded-xl border border-[var(--border-subtle)] p-3`,
                        children: [
                          (0, a.jsx)(`div`, {
                            className: `text-token-text-secondary text-center text-[10px] font-medium tracking-[0.08em] uppercase`,
                            children: r.title,
                          }),
                          (0, a.jsx)(`div`, {
                            className: `text-token-text-primary mt-2 text-center text-lg font-semibold`,
                            children: e.expression,
                          }),
                          (0, a.jsx)(`div`, {
                            className: `text-token-text-secondary mt-2 text-center text-[11px]`,
                            children: r.detail,
                          }),
                        ],
                      },
                      e.key,
                    );
                  }),
                  (0, a.jsx)(`div`, {
                    className: `text-token-text-primary col-start-2 text-center text-2xl font-semibold`,
                    children: `=`,
                  }),
                ],
              }),
              (0, a.jsxs)(`div`, {
                className: `text-token-text-secondary grid grid-cols-3 items-center gap-2 text-center text-[11px]`,
                children: [
                  (0, a.jsx)(`div`, {
                    className: `rounded-full border border-[var(--border-subtle)] px-2 py-1`,
                    children: (0, a.jsx)(t, {
                      id: `learningBlock.rootPowerEquivalence.undoSquareLabel`,
                      defaultMessage: `undo the square`,
                    }),
                  }),
                  (0, a.jsx)(`div`, {
                    className: `text-token-text-primary font-medium`,
                    children: (0, a.jsx)(t, {
                      id: `learningBlock.rootPowerEquivalence.sameValueLabel`,
                      defaultMessage: `same value`,
                    }),
                  }),
                  (0, a.jsx)(`div`, {
                    className: `rounded-full border border-[var(--border-subtle)] px-2 py-1`,
                    children: (0, a.jsx)(t, {
                      id: `learningBlock.rootPowerEquivalence.keepBaseLabel`,
                      defaultMessage: `keep the base`,
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
u();
export { l as RootPowerEquivalenceVisualization };
//# sourceMappingURL=visualization-7966c4283e5f.js.map
