import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
var m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  ee,
  te,
  ne;
function re() {
  return (re = e(() => {
    (s(),
      (m = i()),
      n(),
      f(),
      c(),
      (h = a()),
      (g = { min: 0, max: 2, step: 1, defaultValue: 2 }),
      (_ = { min: 1, max: 3, step: 1, defaultValue: 2 }),
      (v = [0, 1, 2]),
      (y = [1, 2, 3]),
      (b = [
        { key: `none`, branchFraction: 0 },
        { key: `limited`, branchFraction: 0.5 },
        { key: `ample`, branchFraction: 1 },
      ]),
      (x = [
        { key: `low`, glucoseUnits: 1 },
        { key: `medium`, glucoseUnits: 2 },
        { key: `high`, glucoseUnits: 3 },
      ]),
      (S = `18 16 284 194`),
      (C = `22 36 278 170`),
      (w = 58),
      (T = 186),
      (E = 204),
      (D = 14),
      (O = 2.4),
      (k = 4.3),
      (A = [
        { x: 36, y: 108 },
        { x: 49, y: 108 },
        { x: 62, y: 108 },
      ]),
      (j = 2),
      (M = 32),
      (N = 30),
      (P = x[x.length - 1].glucoseUnits * M),
      (F = `#64748b`),
      (I = (e, t, n) => Math.min(Math.max(e, t), n)),
      (L = (e, t, n) => I(Math.round(Number.isFinite(e) ? e : t), t, n)),
      (R = (e) => ({
        oxygenAvailability: L(e.oxygenAvailability, g.min, g.max),
        glucoseInput: L(e.glucoseInput, _.min, _.max),
      })),
      (z = (e) => b[L(e, 0, b.length - 1)]),
      (B = (e) => x[L(e - 1, 0, x.length - 1)]),
      (V = (e) => {
        let t = R(e),
          n = z(t.oxygenAvailability),
          r = B(t.glucoseInput),
          i = r.glucoseUnits,
          a = n.branchFraction,
          o = 1 - a,
          s = i * j,
          c = i * N * a,
          l = s + c;
        return {
          safeValues: t,
          oxygenState: n,
          glucoseState: r,
          glucoseUnits: i,
          aerobicFraction: a,
          fermentationFraction: o,
          glycolysisAtp: s,
          oxygenAtp: c,
          totalAtp: l,
          atpPerGlucose: l / i,
        };
      }),
      (H = (e, t) => {
        switch (t.key) {
          case `none`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.none`,
              defaultMessage: `None`,
            });
          case `limited`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.limited`,
              defaultMessage: `Limited`,
            });
          case `ample`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.ample`,
              defaultMessage: `Ample`,
            });
        }
      }),
      (U = (e, t) => {
        switch (t.key) {
          case `none`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.noOxygen`,
              defaultMessage: `no oxygen`,
            });
          case `limited`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.limitedOxygen`,
              defaultMessage: `limited oxygen`,
            });
          case `ample`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.ampleOxygen`,
              defaultMessage: `ample oxygen`,
            });
        }
      }),
      (W = (e, t) => {
        switch (t.key) {
          case `low`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.low`,
              defaultMessage: `Low`,
            });
          case `medium`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.medium`,
              defaultMessage: `Medium`,
            });
          case `high`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.high`,
              defaultMessage: `High`,
            });
        }
      }),
      (G = (e, t) => {
        switch (t.key) {
          case `low`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.lowGlucoseSentenceLabel`,
              defaultMessage: `low`,
            });
          case `medium`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.mediumGlucoseSentenceLabel`,
              defaultMessage: `medium`,
            });
          case `high`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.highGlucoseSentenceLabel`,
              defaultMessage: `high`,
            });
        }
      }),
      (K = (e, t) => {
        switch (t.key) {
          case `none`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.fermentation`,
              defaultMessage: `fermentation`,
            });
          case `limited`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.mixedPathways`,
              defaultMessage: `mixed pathways`,
            });
          case `ample`:
            return e.formatMessage({
              id: `learningBlock.cellularRespiration.aerobicRespiration`,
              defaultMessage: `aerobic respiration`,
            });
        }
      }),
      (q = (e, t) => {
        switch (e.key) {
          case `none`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.cellularRespiration.noOxygen2`,
                  defaultMessage: `No oxygen`,
                })
              : `No oxygen`;
          case `limited`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.cellularRespiration.limitedOxygen2`,
                  defaultMessage: `Limited oxygen`,
                })
              : `Limited oxygen`;
          case `ample`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.cellularRespiration.ampleOxygen2`,
                  defaultMessage: `Ample oxygen`,
                })
              : `Ample oxygen`;
        }
      }),
      (J = (e, t) => {
        switch (e.key) {
          case `none`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.cellularRespiration.fermentation2`,
                  defaultMessage: `fermentation`,
                })
              : `fermentation`;
          case `limited`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.cellularRespiration.mixedPathways2`,
                  defaultMessage: `mixed pathways`,
                })
              : `mixed pathways`;
          case `ample`:
            return t
              ? t.formatMessage({
                  id: `learningBlock.cellularRespiration.aerobicRespiration2`,
                  defaultMessage: `aerobic respiration`,
                })
              : `aerobic respiration`;
        }
      }),
      (Y = (e, t) => {
        let n = V(e);
        return `${q(n.oxygenState, t)} -> ${J(n.oxygenState, t)}`;
      }),
      (X = ({ values: e }) => {
        let t = r();
        return (0, h.jsx)(d, { children: (0, h.jsx)(l, { content: Y(e, t) }) });
      }),
      (Z = (e, t) => {
        switch (t.key) {
          case `low`:
            return e.formatMessage({ id: `IndnQ7`, defaultMessage: `1x` });
          case `medium`:
            return e.formatMessage({ id: `tMuZKb`, defaultMessage: `2x` });
          case `high`:
            return e.formatMessage({ id: `q2lolJ`, defaultMessage: `3x` });
        }
      }),
      (Q = (e, t, n, r, i, a) =>
        `M ${e} ${t} C ${n} ${r}, ${i - 24} ${a}, ${i} ${a}`),
      ($ = (e, t, n) => {
        let r = I(n * 2.1, 8, 19),
          i = I(n * 1.05, 5, 10),
          a = e - r;
        return {
          baseX: a,
          path: `M ${a} ${t - i} L ${e} ${t} L ${a} ${t + i} Z`,
        };
      }),
      (ee = (e, t, n) =>
        Array.from({ length: 6 }, (r, i) => {
          let a = (Math.PI / 3) * i + Math.PI / 6,
            o = e + Math.cos(a) * n,
            s = t + Math.sin(a) * n;
          return `${o.toFixed(2)},${s.toFixed(2)}`;
        }).join(` `)),
      (te = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = (0, m.useMemo)(
            () => V(e),
            [e.oxygenAvailability, e.glucoseInput],
          ),
          s = (e) => H(i, z(e)),
          c = (e) => W(i, B(e));
        return (0, h.jsx)(u, {
          screenReaderContent: (0, h.jsx)(h.Fragment, {
            children: (0, h.jsx)(t, {
              id: `learningBlock.cellularRespiration.chooseOxygenAvailabilityAndGlucoseInputOxygen`,
              defaultMessage: `Choose oxygen availability and glucose input. Oxygen changes whether glucose follows fermentation, a mixed model, or aerobic respiration. Glucose input scales total ATP output.`,
            }),
          }),
          children: (0, h.jsx)(p, {
            inputs: [
              {
                variable: `Oxygen`,
                variableFormat: `text`,
                min: v[0],
                max: v[v.length - 1],
                step: 1,
                value: a.safeValues.oxygenAvailability,
                options: v.map((e) => ({ value: e, label: s(e) })),
                onChange: (e) => {
                  (0, m.startTransition)(() => {
                    n(
                      (t) => R({ ...t, oxygenAvailability: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
              {
                variable: `Glucose`,
                min: y[0],
                max: y[y.length - 1],
                step: 1,
                value: a.safeValues.glucoseInput,
                options: y.map((e) => ({ value: e, label: c(e) })),
                onChange: (e) => {
                  (0, m.startTransition)(() => {
                    n(
                      (t) => R({ ...t, glucoseInput: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (ne = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (t ?? `standard`) === `thumbnail`,
          a = (0, m.useDeferredValue)(e),
          o = `${(0, m.useId)().replace(/:/g, ``)}-mitochondrion`,
          s = (0, m.useMemo)(
            () => V(a),
            [a.oxygenAvailability, a.glucoseInput],
          ),
          c = U(n, s.oxygenState),
          l = G(n, s.glucoseState),
          u = K(n, s.oxygenState),
          d = Z(n, s.glucoseState),
          f = n.formatMessage(
            {
              id: `learningBlock.cellularRespiration.cellularRespirationDiagramWithOxygenAndGlucose`,
              defaultMessage: `Cellular respiration diagram with {oxygen} and {glucose} glucose input. Pathway is {pathway}; ATP output is scaled by {glucoseScale} glucose input in this simple model.`,
            },
            { oxygen: c, glucose: l, pathway: u, glucoseScale: d },
          ),
          p = s.aerobicFraction > 0,
          g = s.fermentationFraction > 0,
          _ = p ? 5.5 : 1.4,
          v = g ? 5.5 : 1.4,
          y = p ? 0.62 : 0.025,
          b = g ? 0.58 : 0.025,
          x = p ? 1 : 0.06,
          j = g ? 1 : 0.06,
          M = (s.glycolysisAtp / P) * E,
          N = (s.oxygenAtp / P) * E,
          I =
            s.oxygenState.key === `none`
              ? 0
              : s.oxygenState.key === `limited`
                ? 2
                : 3,
          L = !i,
          R = i ? C : S,
          z = $(84, 122, O),
          B = `M 34 122 H ${z.baseX + 0.5}`,
          H = $(212, 66, v),
          W = Q(148, 103, 166, 76, H.baseX, 66),
          q = $(214, 148, _),
          J = Q(148, 117, 166, 144, q.baseX, 148);
        return (0, h.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-1` : `p-2`}`,
          children: (0, h.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: R,
            role: `img`,
            "aria-label": f,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[280px] max-w-[420px]`,
            children: [
              (0, h.jsx)(`defs`, {
                children: (0, h.jsxs)(`linearGradient`, {
                  id: o,
                  x1: `0%`,
                  x2: `100%`,
                  y1: `0%`,
                  y2: `100%`,
                  children: [
                    (0, h.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--icon-accent)`,
                      stopOpacity: 0.2,
                    }),
                    (0, h.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--icon-accent)`,
                      stopOpacity: 0.06,
                    }),
                  ],
                }),
              }),
              A.map((e, t) => {
                let n = t < s.glucoseUnits;
                return (0, h.jsx)(
                  `polygon`,
                  {
                    points: ee(e.x, e.y, k),
                    fill: n ? `var(--icon-accent)` : `var(--border-heavy)`,
                    fillOpacity: n ? 0.2 : 0.04,
                    stroke: n ? `var(--icon-accent)` : `var(--border-heavy)`,
                    strokeOpacity: n ? 0.58 : 0.18,
                    strokeWidth: 1.1,
                  },
                  `glucose-unit-${t}`,
                );
              }),
              (0, h.jsxs)(`g`, {
                opacity: 0.58,
                children: [
                  (0, h.jsx)(`path`, {
                    d: B,
                    fill: `none`,
                    stroke: `var(--icon-accent)`,
                    strokeWidth: O,
                    strokeLinecap: `butt`,
                  }),
                  (0, h.jsx)(`path`, { d: z.path, fill: `var(--icon-accent)` }),
                ],
              }),
              g
                ? (0, h.jsxs)(`g`, {
                    opacity: b,
                    children: [
                      (0, h.jsx)(`path`, {
                        d: W,
                        fill: `none`,
                        stroke: F,
                        strokeWidth: v,
                        strokeLinecap: `butt`,
                      }),
                      (0, h.jsx)(`path`, { d: H.path, fill: F }),
                    ],
                  })
                : null,
              p
                ? (0, h.jsxs)(`g`, {
                    opacity: y,
                    children: [
                      (0, h.jsx)(`path`, {
                        d: J,
                        fill: `none`,
                        stroke: `var(--icon-accent)`,
                        strokeWidth: _,
                        strokeLinecap: `butt`,
                      }),
                      (0, h.jsx)(`path`, {
                        d: q.path,
                        fill: `var(--icon-accent)`,
                      }),
                    ],
                  })
                : null,
              (0, h.jsx)(`rect`, {
                x: 88,
                y: 92,
                width: 54,
                height: 36,
                rx: 10,
                fill: `var(--text-primary)`,
                fillOpacity: 0.82,
                stroke: `var(--text-primary)`,
                strokeOpacity: 0.18,
              }),
              L
                ? (0, h.jsx)(`text`, {
                    x: 115,
                    y: 113,
                    textAnchor: `middle`,
                    fill: `var(--bg-primary)`,
                    fillOpacity: 0.95,
                    fontSize: 9.5,
                    fontWeight: 600,
                    children: n.formatMessage({
                      id: `learningBlock.cellularRespiration.glycolysis`,
                      defaultMessage: `Glycolysis`,
                    }),
                  })
                : null,
              g
                ? (0, h.jsxs)(h.Fragment, {
                    children: [
                      (0, h.jsx)(`rect`, {
                        x: 214,
                        y: 48,
                        width: 72,
                        height: 34,
                        rx: 17,
                        fill: F,
                        fillOpacity: 0.1 + s.fermentationFraction * 0.12,
                        stroke: F,
                        strokeOpacity: 0.26 + s.fermentationFraction * 0.34,
                        opacity: j,
                      }),
                      L
                        ? (0, h.jsx)(`text`, {
                            x: 250,
                            y: 69,
                            textAnchor: `middle`,
                            fill: `var(--text-primary)`,
                            fillOpacity: j,
                            fontSize: 8.5,
                            fontWeight: 600,
                            children: n.formatMessage({
                              id: `learningBlock.cellularRespiration.fermentation3`,
                              defaultMessage: `Fermentation`,
                            }),
                          })
                        : null,
                    ],
                  })
                : null,
              p
                ? (0, h.jsxs)(`g`, {
                    opacity: x,
                    children: [
                      (0, h.jsx)(`ellipse`, {
                        cx: 248,
                        cy: 148,
                        rx: 32,
                        ry: 20,
                        fill: `url(#${o})`,
                        stroke: `var(--icon-accent)`,
                        strokeWidth: 1.5,
                        strokeOpacity: 0.28 + s.aerobicFraction * 0.48,
                      }),
                      L
                        ? (0, h.jsx)(`text`, {
                            x: 248,
                            y: 154,
                            textAnchor: `middle`,
                            fill: `var(--text-primary)`,
                            fontSize: 9.5,
                            fontWeight: 600,
                            children: n.formatMessage({
                              id: `learningBlock.cellularRespiration.aerobic`,
                              defaultMessage: `Aerobic`,
                            }),
                          })
                        : null,
                    ],
                  })
                : null,
              L
                ? (0, h.jsx)(`text`, {
                    x: 34,
                    y: 99,
                    textAnchor: `start`,
                    fill: `var(--text-primary)`,
                    fontSize: 10,
                    fontWeight: 600,
                    children: n.formatMessage({
                      id: `learningBlock.cellularRespiration.glucose`,
                      defaultMessage: `Glucose`,
                    }),
                  })
                : null,
              [0, 1, 2, 3].slice(0, I).map((e) =>
                (0, h.jsx)(
                  `g`,
                  {
                    children: (0, h.jsx)(`circle`, {
                      cx: 216 + e * 14,
                      cy: 118 - (e % 2) * 8,
                      r: 4,
                      fill: `var(--icon-accent)`,
                      fillOpacity: 0.16 + s.aerobicFraction * 0.24,
                      stroke: `var(--icon-accent)`,
                      strokeOpacity: 0.34 + s.aerobicFraction * 0.32,
                    }),
                  },
                  `oxygen-${e}`,
                ),
              ),
              I > 0 && L
                ? (0, h.jsx)(`text`, {
                    x: 214,
                    y: 108,
                    textAnchor: `middle`,
                    fill: `var(--text-primary)`,
                    fontSize: 9.5,
                    fontWeight: 600,
                    children: n.formatMessage({
                      id: `EdZbWd`,
                      defaultMessage: `O2`,
                    }),
                  })
                : null,
              (0, h.jsx)(`rect`, {
                x: w,
                y: T,
                width: E,
                height: D,
                rx: 7,
                fill: `var(--border-heavy)`,
                fillOpacity: 0.12,
              }),
              (0, h.jsx)(`rect`, {
                x: w,
                y: T,
                width: M,
                height: D,
                rx: 7,
                fill: F,
                fillOpacity: 0.44,
              }),
              (0, h.jsx)(`rect`, {
                x: w + M,
                y: T,
                width: N,
                height: D,
                rx: N > 6 ? 7 : 0,
                fill: `var(--icon-accent)`,
                fillOpacity: 0.28 + s.aerobicFraction * 0.42,
              }),
              (0, h.jsx)(`rect`, {
                x: w,
                y: T,
                width: E,
                height: D,
                rx: 7,
                fill: `none`,
                stroke: `var(--text-primary)`,
                strokeOpacity: 0.14,
              }),
              L
                ? (0, h.jsx)(h.Fragment, {
                    children: (0, h.jsx)(`text`, {
                      x: w,
                      y: 179,
                      fill: `var(--text-primary)`,
                      fontSize: 10,
                      fontWeight: 600,
                      children: n.formatMessage({
                        id: `learningBlock.cellularRespiration.atpOutput`,
                        defaultMessage: `ATP output`,
                      }),
                    }),
                  })
                : null,
            ],
          }),
        });
      }));
  }))();
}
re();
export {
  X as CellularRespirationCaption,
  te as CellularRespirationControls,
  ne as CellularRespirationVisualization,
};
//# sourceMappingURL=visualization-53fb8466897a.js.map
