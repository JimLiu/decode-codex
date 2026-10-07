import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, o as f } from "./format-number-input-b026fe0339b2.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
var C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((C = [
      {
        order: [`A`, `B`, `C`],
        parentalEach: 455,
        leftEach: 20,
        rightEach: 22,
        doubleEach: 3,
      },
      {
        order: [`A`, `C`, `B`],
        parentalEach: 380,
        leftEach: 10,
        rightEach: 105,
        doubleEach: 5,
      },
      {
        order: [`C`, `A`, `B`],
        parentalEach: 340,
        leftEach: 60,
        rightEach: 80,
        doubleEach: 20,
      },
    ]),
      (w = (e, t) =>
        typeof e != `number` || !Number.isFinite(e)
          ? 0
          : Math.max(0, Math.min(t, Math.round(e)))),
      (T = (e, t) => [
        e.map((e, n) => (t[n] ? e : e.toLowerCase())).join(``),
        e.map((e, n) => (t[n] ? e.toLowerCase() : e)).join(``),
      ]),
      (E = (e) => {
        let t = w(e.example, C.length - 1),
          n = w(e.pair, 2),
          r = C[t],
          i = [
            {
              kind: `parental`,
              gametes: T(r.order, [!0, !0, !0]),
              each: r.parentalEach,
              total: r.parentalEach * 2,
            },
            {
              kind: `left`,
              gametes: T(r.order, [!0, !1, !1]),
              each: r.leftEach,
              total: r.leftEach * 2,
            },
            {
              kind: `right`,
              gametes: T(r.order, [!0, !0, !1]),
              each: r.rightEach,
              total: r.rightEach * 2,
            },
            {
              kind: `double`,
              gametes: T(r.order, [!0, !1, !0]),
              each: r.doubleEach,
              total: r.doubleEach * 2,
            },
          ],
          a = i.reduce((e, t) => e + t.total, 0),
          o = i[3].total,
          s = i[1].total + o,
          c = i[2].total + o,
          l = i[1].total + i[2].total,
          u = (s * 100) / a,
          d = (c * 100) / a,
          f = (o * 100) / a,
          p = n === 0 ? s : n === 1 ? c : l;
        return {
          exampleIndex: t,
          pair: n,
          order: r.order,
          rows: i,
          total: a,
          leftDistance: u,
          rightDistance: d,
          mapDistance: u + d,
          outsideFrequency: (l * 100) / a,
          selectedRecombinants: p,
          selectedFrequency: (p * 100) / a,
          selectedSingles: n === 0 ? i[1].total : n === 1 ? i[2].total : l,
          doubleTotal: o,
          doubleFrequency: f,
          outsideCorrection: f * 2,
        };
      }),
      (D = (e, t) =>
        t === 0
          ? e === `left` || e === `double`
          : t === 1
            ? e === `right` || e === `double`
            : e === `left` || e === `right`));
  }))();
}
var k, A;
function j() {
  return (j = e(() => {
    ((k = `_classRow_1bzqx_1`), (A = { classRow: k }));
  }))();
}
var M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (d(),
      o(),
      n(),
      s(),
      p(),
      h(),
      x(),
      y(),
      _(),
      O(),
      j(),
      (M = i()),
      (N = 40),
      (P = 400),
      (F = (e, t) => e.formatNumber(t, { maximumFractionDigits: 1 })),
      (I = (e, t) => S(F(e, t))),
      (L = (e) => {
        switch (e) {
          case `parental`:
            return (0, M.jsx)(t, {
              id: `learningBlock.linkageAndRecombinationMap.parental`,
              defaultMessage: `Parental`,
            });
          case `left`:
            return (0, M.jsx)(t, {
              id: `learningBlock.linkageAndRecombinationMap.leftSCO`,
              defaultMessage: `SCO left`,
            });
          case `right`:
            return (0, M.jsx)(t, {
              id: `learningBlock.linkageAndRecombinationMap.rightSCO`,
              defaultMessage: `SCO right`,
            });
          case `double`:
            return (0, M.jsx)(t, {
              id: `learningBlock.linkageAndRecombinationMap.double`,
              defaultMessage: `Double CO`,
            });
        }
      }),
      (R = ({ value: e, emphasizeMiddle: t }) =>
        (0, M.jsx)(`span`, {
          className: `text-token-text-primary text-xs font-semibold`,
          children: e.split(``).map((n, r) =>
            (0, M.jsx)(
              `span`,
              {
                style:
                  t && r === 1
                    ? { color: `var(--learning-block-accent)` }
                    : void 0,
                children: n,
              },
              `${e}-${r}`,
            ),
          ),
        })),
      (z = ({ presentationMode: e = `standard`, values: n }) => {
        "use forget";
        let i = r(),
          a = E(n),
          o = e === `thumbnail`,
          s = a.order[0],
          c = a.order[1],
          l = a.order[2],
          u =
            a.pair === 0
              ? `${s}–${c}`
              : a.pair === 1
                ? `${c}–${l}`
                : `${s}–${l}`,
          d = i.formatMessage(
            {
              id: `learningBlock.linkageAndRecombinationMap.visualAria`,
              defaultMessage: `Three-point testcross map in the order {left}, {middle}, {right}. The adjacent distances are {leftDistanceCount, plural, one {{leftDistance} centimorgan} other {{leftDistance} centimorgans}} and {rightDistanceCount, plural, one {{rightDistance} centimorgan} other {{rightDistance} centimorgans}}. The selected pair {pair} has {recombinantsCount, plural, one {{recombinants} recombinant offspring} other {{recombinants} recombinant progeny}} out of {totalCount, plural, one {{total} offspring} other {{total} offspring}}, or {frequencyCount, plural, one {{frequency} percent} other {{frequency} percent}}.`,
            },
            {
              leftDistanceCount: f(a.leftDistance, {
                maximumFractionDigits: 1,
              }),
              rightDistanceCount: f(a.rightDistance, {
                maximumFractionDigits: 1,
              }),
              recombinantsCount: f(a.selectedRecombinants, {
                maximumFractionDigits: 1,
              }),
              totalCount: f(a.total, { maximumFractionDigits: 1 }),
              frequencyCount: f(a.selectedFrequency, {
                maximumFractionDigits: 1,
              }),
              left: s,
              middle: c,
              right: l,
              leftDistance: F(i, a.leftDistance),
              rightDistance: F(i, a.rightDistance),
              pair: u,
              recombinants: F(i, a.selectedRecombinants),
              total: F(i, a.total),
              frequency: F(i, a.selectedFrequency),
            },
          );
        if (o) {
          let e = 12 + (a.leftDistance / a.mapDistance) * 56,
            t = (12 + e) / 2,
            n = (e + 68) / 2,
            r = a.pair === 0 ? t : n,
            i =
              a.pair === 2
                ? [
                    { x: 12, y: 48 },
                    { x: t - 3, y: 48 },
                    { x: t + 3, y: 60 },
                    { x: n - 3, y: 60 },
                    { x: n + 3, y: 48 },
                    { x: 68, y: 48 },
                  ]
                : [
                    { x: 12, y: 48 },
                    { x: r - 3, y: 48 },
                    { x: r + 3, y: 60 },
                    { x: 68, y: 60 },
                  ],
            o = i.map(({ x: e, y: t }) => ({ x: e, y: t === 48 ? 60 : 48 }));
          return (0, M.jsx)(`div`, {
            "aria-label": d,
            className: `text-token-text-primary relative h-full w-full`,
            role: `img`,
            children: (0, M.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 80 80`,
              children: [
                (0, M.jsx)(v, {
                  from: { x: 12, y: 24 },
                  to: { x: e, y: 24 },
                  variant: a.pair === 1 ? `solidNeutral` : `solidAccent`,
                  strokeWidth: 2.5,
                }),
                (0, M.jsx)(v, {
                  from: { x: e, y: 24 },
                  to: { x: 68, y: 24 },
                  variant: a.pair === 0 ? `solidNeutral` : `solidAccent`,
                  strokeWidth: 2.5,
                }),
                [12, e, 68].map((e) =>
                  (0, M.jsx)(
                    v,
                    {
                      from: { x: e, y: 15 },
                      to: { x: e, y: 33 },
                      variant: `solidNeutral`,
                      strokeWidth: 2,
                    },
                    e,
                  ),
                ),
                (0, M.jsx)(b, {
                  points: i,
                  variant: `solidAccent`,
                  strokeWidth: 2.5,
                }),
                (0, M.jsx)(b, {
                  points: o,
                  color: `var(--learning-block-color-secondary)`,
                  strokeWidth: 2.5,
                }),
              ],
            }),
          });
        }
        let p = ((N - a.mapDistance) / 80) * P,
          m = p + (a.leftDistance / N) * P,
          h = p + (a.mapDistance / N) * P,
          g = (e) => `${(e / P) * 100}%`,
          _ = a.pair === 0 || a.pair === 2,
          y = a.pair === 1 || a.pair === 2,
          x = a.mapDistance < 12;
        return (0, M.jsxs)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary mx-auto flex w-full max-w-[680px] flex-col px-6 pb-6`,
          children: [
            (0, M.jsxs)(`div`, {
              "aria-label": d,
              className: `relative mx-auto h-[96px] w-full max-w-[600px]`,
              role: `img`,
              children: [
                (0, M.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-0 h-full w-full`,
                  preserveAspectRatio: `none`,
                  viewBox: `0 0 ${P} 96`,
                  children: [
                    (0, M.jsx)(v, {
                      from: { x: p, y: 35 },
                      to: { x: m, y: 35 },
                      variant: _ ? `solidAccent` : `solidNeutral`,
                      strokeWidth: _ ? 3 : 2,
                    }),
                    (0, M.jsx)(v, {
                      from: { x: m, y: 35 },
                      to: { x: h, y: 35 },
                      variant: y ? `solidAccent` : `solidNeutral`,
                      strokeWidth: y ? 3 : 2,
                    }),
                    [p, m, h].map((e) =>
                      (0, M.jsx)(
                        v,
                        {
                          from: { x: e, y: 24 },
                          to: { x: e, y: 46 },
                          variant: `solidNeutral`,
                          strokeWidth: 3,
                        },
                        e,
                      ),
                    ),
                    (0, M.jsx)(v, {
                      from: { x: p, y: 86 },
                      to: { x: h, y: 86 },
                      variant: `guideDashed`,
                    }),
                  ],
                }),
                (0, M.jsx)(`span`, {
                  className: `absolute -translate-x-1/2 text-xs font-semibold whitespace-nowrap`,
                  style: {
                    color: _
                      ? `var(--learning-block-accent)`
                      : `var(--text-secondary)`,
                    left: g((p + m) / 2),
                    top: x ? 14 : 0,
                  },
                  children: (0, M.jsx)(t, {
                    id: `learningBlock.linkageAndRecombinationMap.distance`,
                    defaultMessage: `{distance} cM`,
                    values: { distance: F(i, a.leftDistance) },
                  }),
                }),
                (0, M.jsx)(`span`, {
                  className: `absolute -translate-x-1/2 text-xs font-semibold whitespace-nowrap`,
                  style: {
                    color: y
                      ? `var(--learning-block-accent)`
                      : `var(--text-secondary)`,
                    left: g((m + h) / 2),
                    top: 0,
                  },
                  children: (0, M.jsx)(t, {
                    id: `learningBlock.linkageAndRecombinationMap.distance`,
                    defaultMessage: `{distance} cM`,
                    values: { distance: F(i, a.rightDistance) },
                  }),
                }),
                [
                  { gene: s, position: p },
                  { gene: c, position: m },
                  { gene: l, position: h },
                ].map(({ gene: e, position: t }) =>
                  (0, M.jsx)(
                    `span`,
                    {
                      className: `absolute -translate-x-1/2 text-lg font-semibold`,
                      style: { left: g(t), top: 49 },
                      children: e,
                    },
                    e,
                  ),
                ),
                (0, M.jsx)(`span`, {
                  className: `bg-token-bg-primary text-token-text-secondary absolute left-1/2 -translate-x-1/2 px-2 text-xs whitespace-nowrap`,
                  style: { top: 77 },
                  children: (0, M.jsx)(t, {
                    id: `learningBlock.linkageAndRecombinationMap.outerMap`,
                    defaultMessage: `{distance} cM across`,
                    values: { distance: F(i, a.mapDistance) },
                  }),
                }),
              ],
            }),
            (0, M.jsxs)(`div`, {
              className: `mx-auto mt-2 w-full max-w-[600px]`,
              children: [
                (0, M.jsxs)(`div`, {
                  className: `text-token-text-secondary mb-1 flex items-center justify-between gap-2 text-xs`,
                  children: [
                    (0, M.jsx)(`span`, {
                      children: (0, M.jsx)(t, {
                        id: `learningBlock.linkageAndRecombinationMap.testcrossClasses`,
                        defaultMessage: `Testcross classes`,
                      }),
                    }),
                    (0, M.jsx)(`span`, {
                      className: `shrink-0`,
                      children: (0, M.jsx)(t, {
                        id: `learningBlock.linkageAndRecombinationMap.progenyTotal`,
                        defaultMessage: `n = {total}`,
                        values: { total: F(i, a.total) },
                      }),
                    }),
                  ],
                }),
                (0, M.jsx)(`div`, {
                  "aria-label": i.formatMessage({
                    id: `learningBlock.linkageAndRecombinationMap.classTableAria`,
                    defaultMessage: `Reciprocal parental and crossover progeny classes`,
                  }),
                  className: `flex flex-col gap-1`,
                  role: `table`,
                  children: a.rows.map((e) => {
                    let n = D(e.kind, a.pair);
                    return (0, M.jsxs)(
                      `div`,
                      {
                        className: `${A.classRow} grid min-h-6 items-center gap-x-2 rounded-md px-2 py-0.5`,
                        role: `row`,
                        style: {
                          background: n
                            ? `var(--learning-block-accent-surface)`
                            : void 0,
                        },
                        children: [
                          (0, M.jsx)(`span`, {
                            className: `text-xs font-semibold`,
                            role: `cell`,
                            style: {
                              color: n
                                ? `var(--learning-block-accent)`
                                : `var(--text-secondary)`,
                            },
                            children: L(e.kind),
                          }),
                          (0, M.jsxs)(`span`, {
                            className: `text-token-text-secondary flex items-center gap-1 whitespace-nowrap`,
                            role: `cell`,
                            children: [
                              (0, M.jsx)(R, {
                                emphasizeMiddle: e.kind === `double`,
                                value: e.gametes[0],
                              }),
                              (0, M.jsx)(`span`, {
                                className: `text-token-text-tertiary text-xs`,
                                children: `·`,
                              }),
                              (0, M.jsx)(R, {
                                emphasizeMiddle: e.kind === `double`,
                                value: e.gametes[1],
                              }),
                            ],
                          }),
                          (0, M.jsx)(`span`, {
                            className: `text-token-text-primary text-right text-xs whitespace-nowrap`,
                            role: `cell`,
                            children: (0, M.jsx)(t, {
                              id: `learningBlock.linkageAndRecombinationMap.reciprocalCount`,
                              defaultMessage: `2 × {each}`,
                              values: { each: F(i, e.each) },
                            }),
                          }),
                        ],
                      },
                      e.kind,
                    );
                  }),
                }),
                (0, M.jsx)(`div`, {
                  className: `text-token-text-secondary mt-2 text-center text-xs`,
                  children: (0, M.jsx)(t, {
                    id: `learningBlock.linkageAndRecombinationMap.middleEvidence`,
                    defaultMessage: `Parental ↔ double CO: {middle} switches`,
                    values: { middle: c },
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (B = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = E(n),
          s = m([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.linkageAndRecombinationMap.tight`,
                defaultMessage: `Tight`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.linkageAndRecombinationMap.uneven`,
                defaultMessage: `Uneven`,
              }),
            },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.linkageAndRecombinationMap.wider`,
                defaultMessage: `Wider + DCO`,
              }),
            },
          ]),
          c = m([
            {
              value: 0,
              label: i.formatMessage({
                id: `learningBlock.linkageAndRecombinationMap.leftMiddle`,
                defaultMessage: `Left–middle`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `learningBlock.linkageAndRecombinationMap.middleRight`,
                defaultMessage: `Middle–right`,
              }),
            },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.linkageAndRecombinationMap.outside`,
                defaultMessage: `Outer`,
              }),
            },
          ]);
        return (0, M.jsx)(l, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.linkageAndRecombinationMap.controlsDescription`,
            defaultMessage: `Choose a testcross example and a locus pair to show which progeny classes contribute to its recombination frequency.`,
          }),
          children: (0, M.jsx)(g, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.linkageAndRecombinationMap.exampleAria`,
                  defaultMessage: `Testcross example`,
                }),
                min: 0,
                max: 2,
                step: 1,
                options: s,
                value: o.exampleIndex,
                variable: i.formatMessage({
                  id: `learningBlock.linkageAndRecombinationMap.exampleLabel`,
                  defaultMessage: `Example`,
                }),
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, example: t }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.linkageAndRecombinationMap.pairAria`,
                  defaultMessage: `Locus pair`,
                }),
                min: 0,
                max: 2,
                step: 1,
                options: c,
                value: o.pair,
                variable: i.formatMessage({
                  id: `learningBlock.linkageAndRecombinationMap.pairLabel`,
                  defaultMessage: `Pair`,
                }),
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, pair: t }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (V = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = E(e),
          a = `\\mathrm{${i.pair === 1 ? i.order[1] : i.order[0]}}\\!-\\!\\mathrm{${i.pair === 0 ? i.order[1] : i.order[2]}}`,
          o = I(n, i.total),
          s = I(n, i.selectedFrequency),
          l =
            i.pair === 2
              ? `${a}:\\quad\\frac{${I(n, i.selectedSingles)}}{${o}}\\times100=${s}\\%`
              : `${a}:\\quad\\frac{${I(n, i.selectedSingles)}+${I(n, i.doubleTotal)}}{${o}}\\times100=${s}\\,\\mathrm{cM}`;
        return (0, M.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, M.jsx)(c, { content: l, format: `katex` }),
            i.pair === 2
              ? (0, M.jsx)(c, {
                  children: (0, M.jsx)(t, {
                    id: `learningBlock.linkageAndRecombinationMap.outsideCaption`,
                    defaultMessage: `{doubles} DCO counted twice: +{correction} cM → {distance} cM across`,
                    values: {
                      doubles: F(n, i.doubleTotal),
                      correction: F(n, i.outsideCorrection),
                      distance: F(n, i.mapDistance),
                    },
                  }),
                })
              : null,
          ],
        });
      }));
  }))();
}
H();
export { V as Caption, B as Controls, z as Visualization };
//# sourceMappingURL=visualization-e9d0c668d5c3.js.map
