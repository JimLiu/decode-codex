import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { i as c, o as l } from "./format-number-input-b026fe0339b2.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
var p, m;
function h() {
  return (h = e(() => {
    ((p = (e, t, n) => Math.min(n, Math.max(t, e))),
      (m = (e) => {
        let t = p(
            Number.isFinite(e.associationGap) ? e.associationGap : 20,
            0,
            45,
          ),
          n = p(Number.isFinite(e.groupAShare) ? e.groupAShare : 40, 20, 80),
          r = 100 - n,
          i = 40 + t,
          a = 100 - i;
        return {
          associationGap: t,
          groupAShare: n,
          groupBShare: r,
          yesA: 40,
          yesB: i,
          noA: 60,
          noB: a,
          yesJointA: (n * 40) / 100,
          yesJointB: (r * i) / 100,
          noJointA: (n * 60) / 100,
          noJointB: (r * a) / 100,
        };
      }));
  }))();
}
var g, _;
function v() {
  return (v = e(() => {
    ((g = `_visualization_txrpn_1`), (_ = { visualization: g }));
  }))();
}
var y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (c(),
      t(),
      i(),
      d(),
      h(),
      v(),
      (y = r()),
      (b = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (x = `var(--learning-block-color-secondary)`),
      (S = `var(--learning-block-color-third)`),
      (C = 192),
      (w = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: +!Number.isInteger(t),
          useGrouping: !1,
        })),
      (T = (e, t) =>
        e.formatNumber(t, {
          maximumFractionDigits: +!Number.isInteger(t),
          useGrouping: !1,
        })),
      (E = ({ conditional: e, fill: t, joint: n }) =>
        (0, y.jsx)(`div`, {
          className: `flex min-h-0 min-w-0 items-center justify-center overflow-hidden px-1 text-center text-xs`,
          style: { backgroundColor: t, color: `var(--gray-1000)` },
          children: (0, y.jsxs)(`div`, {
            className: `min-w-0 leading-tight`,
            children: [
              (0, y.jsx)(`div`, {
                className: `truncate font-semibold`,
                children: e,
              }),
              (0, y.jsx)(`div`, {
                className: `truncate opacity-80`,
                children: n,
              }),
            ],
          }),
        })),
      (D = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let r = n(),
          i = m(e),
          a = t === `thumbnail`,
          o = r.formatMessage({
            id: `learningBlock.mosaicPlot.yesLabel`,
            defaultMessage: `Yes`,
          }),
          s = r.formatMessage({
            id: `learningBlock.mosaicPlot.noLabel`,
            defaultMessage: `No`,
          }),
          c = r.formatMessage({
            id: `learningBlock.mosaicPlot.groupALabel`,
            defaultMessage: `Group A`,
          }),
          u = r.formatMessage({
            id: `learningBlock.mosaicPlot.groupBLabel`,
            defaultMessage: `Group B`,
          }),
          d = r.formatMessage(
            {
              id: `learningBlock.mosaicPlot.visualAriaLabelV2`,
              defaultMessage: `Mosaic plot. Group A is {groupA} of the data: {yesA} yes and {noA} no within the group, or {yesJointA} yes and {noJointA} no of all observations. Group B is {groupB}: {yesB} yes and {noB} no within the group, or {yesJointB} yes and {noJointB} no of all observations. The conditional difference is {gapCount, plural, one {{gap} percentage point} other {{gap} percentage points}}.`,
            },
            {
              gapCount: l(i.associationGap, { maximumFractionDigits: 1 }),
              groupA: w(r, i.groupAShare),
              groupB: w(r, i.groupBShare),
              yesA: w(r, i.yesA),
              yesB: w(r, i.yesB),
              noA: w(r, i.noA),
              noB: w(r, i.noB),
              yesJointA: w(r, i.yesJointA),
              yesJointB: w(r, i.yesJointB),
              noJointA: w(r, i.noJointA),
              noJointB: w(r, i.noJointB),
              gap: T(r, i.associationGap),
            },
          );
        return a
          ? (0, y.jsxs)(`div`, {
              "aria-label": d,
              className: `grid h-full min-h-0 w-full min-w-0 overflow-hidden`,
              role: `img`,
              style: {
                gridTemplateColumns: `${i.groupAShare}fr 1px ${i.groupBShare}fr`,
              },
              children: [
                (0, y.jsxs)(`div`, {
                  className: `grid min-h-0 min-w-0`,
                  style: { gridTemplateRows: `${i.noA}fr 1px ${i.yesA}fr` },
                  children: [
                    (0, y.jsx)(`span`, { style: { backgroundColor: S } }),
                    (0, y.jsx)(`span`, { style: { backgroundColor: b } }),
                    (0, y.jsx)(`span`, { style: { backgroundColor: x } }),
                  ],
                }),
                (0, y.jsx)(`span`, { style: { backgroundColor: b } }),
                (0, y.jsxs)(`div`, {
                  className: `grid min-h-0 min-w-0`,
                  style: { gridTemplateRows: `${i.noB}fr 1px ${i.yesB}fr` },
                  children: [
                    (0, y.jsx)(`span`, { style: { backgroundColor: S } }),
                    (0, y.jsx)(`span`, { style: { backgroundColor: b } }),
                    (0, y.jsx)(`span`, { style: { backgroundColor: x } }),
                  ],
                }),
              ],
            })
          : (0, y.jsxs)(`div`, {
              "aria-label": d,
              className: `text-token-text-primary flex flex-col px-6 py-6 ${_.visualization}`,
              role: `img`,
              children: [
                (0, y.jsxs)(`div`, {
                  className: `mb-2 flex min-w-0 items-start justify-between gap-3 text-xs`,
                  children: [
                    (0, y.jsx)(`span`, {
                      className: `text-token-text-secondary min-w-0 font-semibold`,
                      children: r.formatMessage({
                        id: `learningBlock.mosaicPlot.outcomeLabel`,
                        defaultMessage: `Within / all`,
                      }),
                    }),
                    (0, y.jsxs)(`span`, {
                      className: `text-token-text-secondary flex shrink-0 items-center gap-3`,
                      children: [
                        (0, y.jsxs)(`span`, {
                          className: `flex items-center gap-1`,
                          children: [
                            (0, y.jsx)(`span`, {
                              className: `h-2.5 w-2.5 rounded-sm`,
                              style: { backgroundColor: x },
                            }),
                            o,
                          ],
                        }),
                        (0, y.jsxs)(`span`, {
                          className: `flex items-center gap-1`,
                          children: [
                            (0, y.jsx)(`span`, {
                              className: `h-2.5 w-2.5 rounded-sm`,
                              style: { backgroundColor: S },
                            }),
                            s,
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, y.jsxs)(`div`, {
                  className: `flex min-w-0 items-stretch gap-2`,
                  children: [
                    (0, y.jsx)(`div`, {
                      "aria-hidden": !0,
                      className: `text-token-text-tertiary relative w-9 shrink-0 text-right text-xs`,
                      style: { height: C },
                      children: [100, 75, 50, 25, 0].map((e) =>
                        (0, y.jsx)(
                          `span`,
                          {
                            className: `absolute right-0 -translate-y-1/2`,
                            style: { top: `${100 - e}%` },
                            children: w(r, e),
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, y.jsxs)(`div`, {
                      className: `border-token-border-default grid min-w-0 flex-1 overflow-hidden border`,
                      style: {
                        gridTemplateColumns: `${i.groupAShare}fr 2px ${i.groupBShare}fr`,
                        height: C,
                      },
                      children: [
                        (0, y.jsxs)(`div`, {
                          className: `grid min-h-0 min-w-0`,
                          style: {
                            gridTemplateRows: `${i.noA}fr 2px ${i.yesA}fr`,
                          },
                          children: [
                            (0, y.jsx)(E, {
                              conditional: w(r, i.noA),
                              fill: S,
                              joint: w(r, i.noJointA),
                            }),
                            (0, y.jsx)(`span`, {
                              style: { backgroundColor: b },
                            }),
                            (0, y.jsx)(E, {
                              conditional: w(r, i.yesA),
                              fill: x,
                              joint: w(r, i.yesJointA),
                            }),
                          ],
                        }),
                        (0, y.jsx)(`span`, { style: { backgroundColor: b } }),
                        (0, y.jsxs)(`div`, {
                          className: `grid min-h-0 min-w-0`,
                          style: {
                            gridTemplateRows: `${i.noB}fr 2px ${i.yesB}fr`,
                          },
                          children: [
                            (0, y.jsx)(E, {
                              conditional: w(r, i.noB),
                              fill: S,
                              joint: w(r, i.noJointB),
                            }),
                            (0, y.jsx)(`span`, {
                              style: { backgroundColor: b },
                            }),
                            (0, y.jsx)(E, {
                              conditional: w(r, i.yesB),
                              fill: x,
                              joint: w(r, i.yesJointB),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, y.jsxs)(`div`, {
                  className: `mt-1.5 ml-11 flex min-w-0 text-center text-xs`,
                  children: [
                    (0, y.jsxs)(`div`, {
                      className: `min-w-0 px-1`,
                      style: { width: `${i.groupAShare}%` },
                      title: c,
                      children: [
                        (0, y.jsx)(`div`, {
                          className: `truncate font-semibold`,
                          children: i.groupAShare <= 25 ? `A` : c,
                        }),
                        (0, y.jsx)(`div`, {
                          className: `text-token-text-secondary truncate`,
                          children: w(r, i.groupAShare),
                        }),
                      ],
                    }),
                    (0, y.jsx)(`span`, { className: `w-[2px] shrink-0` }),
                    (0, y.jsxs)(`div`, {
                      className: `min-w-0 flex-1 px-1`,
                      style: { width: `${i.groupBShare}%` },
                      title: u,
                      children: [
                        (0, y.jsx)(`div`, {
                          className: `truncate font-semibold`,
                          children: i.groupBShare <= 25 ? `B` : u,
                        }),
                        (0, y.jsx)(`div`, {
                          className: `text-token-text-secondary truncate`,
                          children: w(r, i.groupBShare),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (O = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = m(e),
          a = r.formatMessage({
            id: `learningBlock.mosaicPlot.gapControlLabel`,
            defaultMessage: `Conditional gap`,
          }),
          s = r.formatMessage({
            id: `learningBlock.mosaicPlot.sizeControlLabel`,
            defaultMessage: `Group A share`,
          }),
          c = r.formatMessage({
            id: `learningBlock.mosaicPlot.percentagePointsUnit`,
            defaultMessage: `pp`,
          }),
          d = (e) =>
            r.formatNumber(e, { maximumFractionDigits: 1, useGrouping: !1 });
        return (0, y.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.mosaicPlot.controlsHelp`,
            defaultMessage: `Change the conditional gap to compare association patterns, or change Group A's share to resize the columns without changing their conditional distributions.`,
          }),
          children: (0, y.jsx)(f, {
            inputs: [
              u(
                `associationGap`,
                { min: 0, max: 45, step: 1, variable: a, unit: c },
                e,
                t,
                {
                  value: i.associationGap,
                  formatValueForInput: d,
                  ariaLabel: a,
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.mosaicPlot.gapAriaValue`,
                      defaultMessage: `{valueCount, plural, one {{value} percentage point} other {{value} percentage points}}`,
                    },
                    {
                      valueCount: l(i.associationGap, {
                        maximumFractionDigits: 1,
                      }),
                      value: T(r, i.associationGap),
                    },
                  ),
                },
              ),
              u(
                `groupAShare`,
                { min: 20, max: 80, step: 1, variable: s, unit: `%` },
                e,
                t,
                {
                  value: i.groupAShare,
                  formatValueForInput: d,
                  ariaLabel: s,
                  ariaValueText: r.formatMessage(
                    {
                      id: `learningBlock.mosaicPlot.sizeAriaValue`,
                      defaultMessage: `{value} of the data`,
                    },
                    { value: w(r, i.groupAShare) },
                  ),
                },
              ),
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = m(e),
          i =
            r.associationGap === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.mosaicPlot.independentCaptionV3`,
                    defaultMessage: `Both {yes} yes · widths do not imply association`,
                  },
                  { yes: w(t, r.yesA) },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.mosaicPlot.associatedCaptionV2`,
                    defaultMessage: `Yes: A {yesA} vs B {yesB} · gap: {gapCount, plural, one {{gap} percentage point} other {{gap} percentage points}}`,
                  },
                  {
                    yesA: w(t, r.yesA),
                    yesB: w(t, r.yesB),
                    gap: T(t, r.associationGap),
                    gapCount: l(r.associationGap, { maximumFractionDigits: 1 }),
                  },
                );
        return (0, y.jsx)(s, { children: (0, y.jsx)(a, { children: i }) });
      }));
  }))();
}
A();
export { k as Caption, O as Controls, D as Visualization };
//# sourceMappingURL=visualization-32a062dfea64.js.map
