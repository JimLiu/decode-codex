import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, t as g } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
import { n as y, t as b } from "./type-ec08a0c3755f.js";
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (b(),
      (x = [
        `singlet`,
        `doublet`,
        `triplet`,
        `quartet`,
        `quintet`,
        `sextet`,
        `septet`,
      ]),
      (S = 0.14),
      (C = (e) => {
        let { allowedValues: t, defaultValue: n } = y.parameters.neighbor_count,
          r = typeof e == `string` && t.includes(e) ? e : n;
        return Number(r);
      }),
      (w = (e) => {
        let t = 1;
        return Array.from(
          { length: e + 1 },
          (n, r) => (r > 0 && (t = (t * (e - r + 1)) / r), t),
        );
      }),
      (T = (e, t, n) => ({
        centerPpm: e,
        neighborCount: t,
        integration: n,
        ratio: w(t),
        name: x[t],
      })),
      (E = (e) => {
        let t = C(e.neighbor_count),
          n = t === 2 || t === 3;
        return {
          neighborCount: t,
          selected: T(
            t === 2 ? 1.7 : 3.4,
            t,
            t === 6 ? 1 : t === 3 || t === 4 ? 2 : 3,
          ),
          companion: n ? T(t === 2 ? 3.4 : 1.7, t === 2 ? 3 : 2, t) : void 0,
          isEthyl: n,
        };
      }),
      (D = (e) =>
        (Math.max(...e.ratio) * e.integration) /
        e.ratio.reduce((e, t) => e + t, 0)),
      (O = (e, t = D(e)) => {
        let n = e.ratio.reduce((e, t) => e + t, 0),
          r = 0.022,
          i = e.ratio.map(
            (t, n) => e.centerPpm + (n - (e.ratio.length - 1) / 2) * S,
          ),
          a = i[0] - r * 4,
          o = i[i.length - 1] + r * 4,
          s = Math.max(180, Math.ceil((o - a) / 0.004));
        return Array.from({ length: s + 1 }, (c, l) => {
          let u = a + ((o - a) * l) / s,
            d = i.reduce((i, a, o) => {
              let s = (u - a) / r;
              return (
                i +
                ((e.ratio[o] * e.integration) / n / t) * Math.exp(-0.5 * s ** 2)
              );
            }, 0);
          return { x: -u, y: d };
        });
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (a(),
      t(),
      o(),
      u(),
      p(),
      h(),
      _(),
      k(),
      (A = r()),
      (j = d([
        { value: 0, label: `0` },
        { value: 1, label: `1` },
        { value: 2, label: `2` },
        { value: 3, label: `3` },
        { value: 4, label: `4` },
        { value: 6, label: `6` },
      ])),
      (M = (e, t) => t.map((t) => e.formatNumber(t)).join(`:`)),
      (N = (e, t) => {
        switch (t) {
          case `singlet`:
            return e.formatMessage({
              id: `learningBlock.protonNmrSplitting.singlet`,
              defaultMessage: `singlet`,
            });
          case `doublet`:
            return e.formatMessage({
              id: `learningBlock.protonNmrSplitting.doublet`,
              defaultMessage: `doublet`,
            });
          case `triplet`:
            return e.formatMessage({
              id: `learningBlock.protonNmrSplitting.triplet`,
              defaultMessage: `triplet`,
            });
          case `quartet`:
            return e.formatMessage({
              id: `learningBlock.protonNmrSplitting.quartet`,
              defaultMessage: `quartet`,
            });
          case `quintet`:
            return e.formatMessage({
              id: `learningBlock.protonNmrSplitting.quintet`,
              defaultMessage: `quintet`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.protonNmrSplitting.septet`,
              defaultMessage: `septet`,
            });
        }
      }),
      (P = (e) => {
        switch (e) {
          case 0:
            return { before: ``, observed: `CH₃`, after: `—C(=O)` };
          case 1:
            return { before: ``, observed: `CH₃`, after: `—CH` };
          case 2:
            return { before: ``, observed: `CH₃`, after: `—CH₂Br` };
          case 3:
            return { before: ``, observed: `CH₂Br`, after: `—CH₃` };
          case 4:
            return { before: `ClCH₂—`, observed: `CH₂`, after: `—CH₂Cl` };
          default:
            return { before: ``, observed: `CH`, after: `—(CH₃)₂` };
        }
      }),
      (F = (e, t, n) =>
        e.formatMessage(
          {
            id: `learningBlock.protonNmrSplitting.traceLabel`,
            defaultMessage: `{fragment} · {count}H`,
          },
          { fragment: t, count: e.formatNumber(n) },
        )),
      (I = (e) => {
        let t = Math.max(0.22, ((e.ratio.length - 1) * S) / 2 + 0.12),
          n = -e.centerPpm - t,
          r = -e.centerPpm + t;
        return O(e).map((e) => ({
          x: 8 + ((e.x - n) / (r - n)) * 64,
          y: 70 - e.y * 54,
        }));
      }),
      (L = ({ values: e, setValues: t }) => {
        let r = n(),
          { neighborCount: a } = E(e);
        return (0, A.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.protonNmrSplitting.controlsHelp`,
            defaultMessage: `Choose the number of equivalent neighboring protons. The molecular fragment, line count, and intensity ratio update together.`,
          }),
          children: (0, A.jsx)(m, {
            inputs: [
              f(`neighbor_count`, { min: 0, max: 6, step: 1 }, e, t, {
                value: a,
                options: j,
                variable: r.formatMessage({
                  id: `learningBlock.protonNmrSplitting.neighbors`,
                  defaultMessage: `Neighbors`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.protonNmrSplitting.neighborsAria`,
                  defaultMessage: `Select the number of equivalent neighboring protons`,
                }),
                editType: i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                mapValue: (e) => String(Math.round(e)),
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = n(),
          { neighborCount: r, selected: i, companion: a } = E(e);
        return (0, A.jsx)(l, {
          reserveLines: 2,
          children: (0, A.jsx)(s, {
            content: t.formatMessage(
              {
                id: `learningBlock.protonNmrSplitting.caption`,
                defaultMessage: `{neighbors, plural, one {# neighbor} other {# neighbors}} → {lines, plural, one {# line} other {# lines}} · {name} · {ratio}{ethyl, select, yes {; ethyl pair: same J · 3H:2H} other {}}`,
              },
              {
                neighbors: r,
                lines: i.ratio.length,
                name: N(t, i.name),
                ratio: M(t, i.ratio),
                ethyl: a ? `yes` : `no`,
              },
            ),
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        let r = n(),
          { neighborCount: i, selected: a, companion: o, isEthyl: s } = E(e),
          c = t === `thumbnail`,
          l = P(i),
          u = `var(--learning-block-accent)`,
          d = `var(--learning-block-color-secondary)`,
          f = N(r, a.name),
          p = o ? N(r, o.name) : ``,
          m = r.formatMessage(
            {
              id: `learningBlock.protonNmrSplitting.visualAria`,
              defaultMessage: `Proton NMR trace with chemical shift decreasing from left to right. The observed environment has {neighbors, plural, one {# equivalent neighbor} other {# equivalent neighbors}} and gives a {name} at {shift} parts per million with {lines, plural, one {# line} other {# lines}} in a {ratio} intensity ratio, integrating to {integrationCount, plural, one {{integration} proton} other {{integration} protons}}.{ethyl, select, yes { The reciprocal ethyl signal is a {otherName} at {otherShift} parts per million with the same J spacing and integrates to {otherIntegrationCount, plural, one {{otherIntegration} proton} other {{otherIntegration} protons}}.} other {}}`,
            },
            {
              neighbors: i,
              name: f,
              shift: r.formatNumber(a.centerPpm, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              }),
              lines: a.ratio.length,
              ratio: M(r, a.ratio),
              integration: r.formatNumber(a.integration),
              integrationCount: a.integration,
              ethyl: s ? `yes` : `no`,
              otherName: p,
              otherShift: o
                ? r.formatNumber(o.centerPpm, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                  })
                : ``,
              otherIntegration: o ? r.formatNumber(o.integration) : ``,
              otherIntegrationCount: o?.integration ?? 0,
            },
          );
        if (c)
          return (0, A.jsxs)(`svg`, {
            className: `block h-[80px] w-full`,
            viewBox: `0 0 80 80`,
            preserveAspectRatio: `xMidYMid meet`,
            role: `img`,
            "aria-label": m,
            children: [
              (0, A.jsx)(v, {
                points: [
                  { x: 6, y: 70 },
                  { x: 74, y: 70 },
                ],
                color: `var(--border-heavy)`,
                strokeWidth: 1.2,
              }),
              (0, A.jsx)(v, { points: I(a), color: u, strokeWidth: 2 }),
            ],
          });
        let h = Math.max(D(a), o ? D(o) : 0),
          _ = D(a) / h,
          y = Math.floor((a.ratio.length - 1) / 2),
          b = a.centerPpm + (y - (a.ratio.length - 1) / 2) * S,
          x = b + S,
          C = Math.min(1.1, _ + 0.08),
          w = C - 0.04,
          T = a.ratio.length > 1;
        return (0, A.jsxs)(`div`, {
          "data-learning-block-time-loop": ``,
          className: `text-token-text-primary flex w-full min-w-0 flex-col`,
          children: [
            (0, A.jsxs)(`div`, {
              className: `flex min-h-[86px] w-full flex-col justify-center gap-1`,
              children: [
                (0, A.jsxs)(`div`, {
                  className: `flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-1`,
                  children: [
                    (0, A.jsxs)(`span`, {
                      className: `text-lg font-semibold whitespace-nowrap`,
                      children: [
                        (0, A.jsx)(`span`, {
                          style: { color: d },
                          children: l.before,
                        }),
                        (0, A.jsx)(`span`, {
                          style: { color: u },
                          children: l.observed,
                        }),
                        (0, A.jsx)(`span`, {
                          style: { color: d },
                          children: l.after,
                        }),
                      ],
                    }),
                    (0, A.jsxs)(`span`, {
                      className: `text-xs font-semibold whitespace-nowrap`,
                      children: [
                        (0, A.jsx)(`span`, {
                          style: { color: u },
                          children: r.formatMessage({
                            id: `learningBlock.protonNmrSplitting.observed`,
                            defaultMessage: `observed`,
                          }),
                        }),
                        ` · `,
                        (0, A.jsx)(`span`, {
                          style: { color: d },
                          children: r.formatMessage(
                            {
                              id: `learningBlock.protonNmrSplitting.counted`,
                              defaultMessage: `{count, plural, one {# neighbor} other {# neighbors}}`,
                            },
                            { count: i },
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, A.jsxs)(`div`, {
                  className: `flex w-full items-center justify-between gap-3 text-xs font-semibold`,
                  children: [
                    s
                      ? (0, A.jsxs)(A.Fragment, {
                          children: [
                            (0, A.jsx)(`span`, {
                              className: `whitespace-nowrap`,
                              style: { color: i === 3 ? u : d },
                              children: F(r, `CH₂Br`, 2),
                            }),
                            (0, A.jsx)(`span`, {
                              className: `whitespace-nowrap`,
                              style: { color: i === 2 ? u : d },
                              children: F(r, `CH₃`, 3),
                            }),
                          ],
                        })
                      : (0, A.jsx)(`span`, {
                          className: `whitespace-nowrap`,
                          style: { color: u },
                          children: F(r, l.observed, a.integration),
                        }),
                    (0, A.jsx)(`span`, {
                      className: `text-token-text-secondary whitespace-nowrap`,
                      children: T
                        ? r.formatMessage({
                            id: `learningBlock.protonNmrSplitting.jSpacing`,
                            defaultMessage: `J spacing`,
                          })
                        : r.formatMessage({
                            id: `learningBlock.protonNmrSplitting.unsplit`,
                            defaultMessage: `unsplit`,
                          }),
                    }),
                  ],
                }),
              ],
            }),
            (0, A.jsx)(g, {
              presentationMode: t,
              viewport: {
                mode: `bounds`,
                bounds: { xMin: -5, xMax: 0, yMin: 0, yMax: 1.16 },
                paddingUnits: 0,
                equalScale: !1,
              },
              series: [
                {
                  id: `selected-signal`,
                  kind: `polyline`,
                  points: O(a, h),
                  stroke: u,
                  strokeWidth: 2.25,
                },
                ...(o
                  ? [
                      {
                        id: `reciprocal-signal`,
                        kind: `polyline`,
                        points: O(o, h),
                        stroke: d,
                        strokeWidth: 2.25,
                      },
                    ]
                  : []),
                ...(T
                  ? [
                      {
                        id: `j-guide`,
                        kind: `line-segment`,
                        from: { x: -b, y: C },
                        to: { x: -x, y: C },
                        stroke: u,
                        strokeWidth: 1.5,
                      },
                      {
                        id: `j-guide-left`,
                        kind: `line-segment`,
                        from: { x: -b, y: w },
                        to: { x: -b, y: C },
                        stroke: u,
                        strokeWidth: 1.5,
                      },
                      {
                        id: `j-guide-right`,
                        kind: `line-segment`,
                        from: { x: -x, y: w },
                        to: { x: -x, y: C },
                        stroke: u,
                        strokeWidth: 1.5,
                      },
                    ]
                  : []),
              ],
              showAxisLabels: !1,
              showCoordinateTooltip: !1,
              ariaLabel: m,
            }),
            (0, A.jsxs)(`div`, {
              className: `flex w-full flex-col gap-1 text-xs`,
              children: [
                (0, A.jsx)(`div`, {
                  className: `text-token-text-tertiary flex w-full justify-between`,
                  children: [5, 4, 3, 2, 1, 0].map((e) =>
                    (0, A.jsx)(`span`, { children: r.formatNumber(e) }, e),
                  ),
                }),
                (0, A.jsxs)(`div`, {
                  className: `text-token-text-secondary flex w-full items-center justify-between gap-2 font-semibold`,
                  children: [
                    (0, A.jsx)(`span`, {
                      children: r.formatMessage({
                        id: `learningBlock.protonNmrSplitting.intensity`,
                        defaultMessage: `Intensity ↑`,
                      }),
                    }),
                    (0, A.jsx)(`span`, {
                      children: r.formatMessage({
                        id: `learningBlock.protonNmrSplitting.chemicalShift`,
                        defaultMessage: `Chemical shift (ppm) ←`,
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
B();
export { R as Caption, L as Controls, z as Visualization };
//# sourceMappingURL=visualization-f46f1ef94463.js.map
