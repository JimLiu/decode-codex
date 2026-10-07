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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
var p,
  m,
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
  G;
function K() {
  return (K = e(() => {
    (o(),
      n(),
      d(),
      s(),
      (p = i()),
      (m = [`T`, `A`, `C`, `G`, `T`, `T`, `A`, `G`, `C`]),
      (h = { A: `U`, T: `A`, C: `G`, G: `C` }),
      (g = { min: 1, max: m.length, step: 1, defaultValue: 5 }),
      (_ = 330),
      (v = 210),
      (y = 22),
      (b = 24),
      (x = 58),
      (S = 72),
      (C = 142),
      (w = 6),
      (T = 4),
      (E = 44),
      (D = 176),
      (O = 100),
      (k = 22),
      (A = 32),
      (j = 68),
      (M = (e, t, n) => (Number.isFinite(e) ? Math.min(Math.max(e, t), n) : t)),
      (N = (e, t, n) => M(Math.round(e), t, n)),
      (P = (e) => String(Math.round(e))),
      (F = (e) => h[e]),
      (I = (e) => x + e * 29),
      (L = (e) => ({
        basePosition: N(e.basePosition ?? g.defaultValue, g.min, g.max),
      })),
      (R = (e) => {
        let t = L(e),
          n = t.basePosition - 1,
          r = m[n];
        return {
          safeValues: t,
          activeIndex: n,
          activeDnaBase: r,
          activeRnaBase: F(r),
          rnaSequence: m.slice(0, t.basePosition).map(F),
        };
      }),
      (z = (e, t, n, r) =>
        r
          ? r.formatMessage(
              {
                id: `learningBlock.dnaTranscription.basePairCaption`,
                defaultMessage: `base {position}: template DNA {dnaBase} → mRNA {rnaBase}`,
              },
              { position: e, dnaBase: t, rnaBase: n },
            )
          : `base ${e}: template DNA ${t} → mRNA ${n}`),
      (B = (e, t) => {
        let n = R(e);
        return z(
          n.safeValues.basePosition,
          n.activeDnaBase,
          n.activeRnaBase,
          t,
        );
      }),
      (V = ({ values: e }) => {
        let t = r();
        return (0, p.jsx)(u, { children: (0, p.jsx)(c, { content: B(e, t) }) });
      }),
      (H = ({
        x: e,
        y: t,
        base: n,
        active: r = !1,
        muted: i = !1,
        empty: a = !1,
      }) =>
        (0, p.jsxs)(`g`, {
          children: [
            a
              ? null
              : (0, p.jsx)(`rect`, {
                  x: e,
                  y: t - b / 2,
                  width: y,
                  height: b,
                  rx: w,
                  fill: r ? `var(--icon-accent)` : `var(--bg-elevated-primary)`,
                  fillOpacity: r ? 0.18 : i ? 0.28 : 0.72,
                  stroke: r ? `var(--icon-accent)` : `var(--border-heavy)`,
                  strokeOpacity: r ? 0.9 : i ? 0.32 : 0.6,
                  strokeWidth: r ? 1.6 : 1,
                }),
            a
              ? null
              : (0, p.jsx)(`text`, {
                  x: e + y / 2,
                  y: t + 4,
                  textAnchor: `middle`,
                  fill: `var(--text-primary)`,
                  fontSize: 12,
                  fontWeight: r ? 650 : 500,
                  children: n,
                }),
          ],
        })),
      (U = ({ x: e, y: t, base: n }) =>
        (0, p.jsxs)(`g`, {
          children: [
            (0, p.jsx)(`rect`, {
              x: e - k / 2,
              y: t - k / 2,
              width: k,
              height: k,
              rx: 6,
              fill: `var(--icon-accent)`,
              fillOpacity: 0.18,
              stroke: `var(--icon-accent)`,
              strokeOpacity: 0.9,
              strokeWidth: 2,
            }),
            (0, p.jsx)(`text`, {
              x: e,
              y: t + 4,
              textAnchor: `middle`,
              fill: `var(--text-primary)`,
              fontSize: 12,
              fontWeight: 650,
              children: n,
            }),
          ],
        })),
      (W = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = R(e);
        return (0, p.jsx)(l, {
          screenReaderContent: (0, p.jsx)(p.Fragment, {
            children: (0, p.jsx)(t, {
              id: `learningBlock.dnaTranscription.theBasePositionSliderMovesAlongThe`,
              defaultMessage: `The base-position slider moves along the DNA template strand from 3 prime to 5 prime and shows the matching mRNA base built in the 5 prime to 3 prime direction.`,
            }),
          }),
          children: (0, p.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.dnaTranscription.baseControlLabel`,
                  defaultMessage: `Base`,
                }),
                variableFormat: `text`,
                min: g.min,
                max: g.max,
                step: g.step,
                value: o.safeValues.basePosition,
                formatValueForInput: P,
                onChange: (e) => {
                  n(
                    L({ ...o.safeValues, basePosition: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (G = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = n === `thumbnail`,
          o = R(e),
          s = I(o.activeIndex),
          c = s + y / 2,
          l = o.rnaSequence.join(``),
          u = i.formatMessage(
            {
              id: `learningBlock.dnaTranscription.dnaTranscriptionAtBasePositionTemplateDna`,
              defaultMessage: `DNA transcription at base {position}: template DNA {dnaBase} pairs with mRNA {rnaBase}, and the mRNA built so far is {rnaSequence}.`,
            },
            {
              position: o.safeValues.basePosition,
              dnaBase: o.activeDnaBase,
              rnaBase: o.activeRnaBase,
              rnaSequence: l,
            },
          );
        return a
          ? (0, p.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, p.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${O} ${O}`,
                role: `img`,
                "aria-label": u,
                className: `h-full max-h-none w-full max-w-none`,
                children: [
                  (0, p.jsx)(`line`, {
                    x1: 18,
                    y1: A,
                    x2: 82,
                    y2: A,
                    stroke: `var(--border-heavy)`,
                    strokeOpacity: 0.28,
                    strokeWidth: 1.2,
                  }),
                  (0, p.jsx)(`line`, {
                    x1: 18,
                    y1: j,
                    x2: 82,
                    y2: j,
                    stroke: `var(--border-heavy)`,
                    strokeOpacity: 0.2,
                    strokeWidth: 1.2,
                  }),
                  (0, p.jsx)(`rect`, {
                    x: 35,
                    y: 18,
                    width: 30,
                    height: 64,
                    rx: 15,
                    fill: `var(--icon-accent)`,
                    fillOpacity: 0.07,
                    stroke: `var(--icon-accent)`,
                    strokeOpacity: 0.26,
                    strokeWidth: 1,
                  }),
                  (0, p.jsx)(`line`, {
                    x1: 50,
                    y1: 47,
                    x2: 50,
                    y2: j - k / 2 - 4,
                    stroke: `var(--icon-accent)`,
                    strokeOpacity: 0.68,
                    strokeWidth: 1.6,
                    strokeLinecap: `round`,
                  }),
                  (0, p.jsx)(U, { x: 50, y: A, base: o.activeDnaBase }),
                  (0, p.jsx)(U, { x: 50, y: j, base: o.activeRnaBase }),
                ],
              }),
            })
          : (0, p.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center px-4 pt-4 pb-4`,
              children: (0, p.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${_} ${v}`,
                role: `img`,
                "aria-label": u,
                className: `max-h-[240px] max-w-[340px]`,
                children: [
                  (0, p.jsx)(`rect`, {
                    x: s - 4,
                    y: S - b / 2 - 10,
                    width: 30,
                    height: 114,
                    rx: 12,
                    fill: `var(--icon-accent)`,
                    fillOpacity: 0.07,
                    stroke: `var(--icon-accent)`,
                    strokeOpacity: 0.26,
                    strokeWidth: 1,
                  }),
                  (0, p.jsx)(`text`, {
                    x: _ / 2,
                    y: E,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 10,
                    fontWeight: 500,
                    children: i.formatMessage({
                      id: `learningBlock.dnaTranscription.template`,
                      defaultMessage: `template`,
                    }),
                  }),
                  (0, p.jsx)(`text`, {
                    x: _ / 2,
                    y: D,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 10,
                    fontWeight: 500,
                    children: (0, p.jsx)(t, {
                      id: `learningBlock.dnaTranscription.mrnaLabel`,
                      defaultMessage: `mRNA`,
                    }),
                  }),
                  (0, p.jsx)(`line`, {
                    x1: 50,
                    y1: S,
                    x2: I(m.length - 1) + y + 8,
                    y2: S,
                    stroke: `var(--border-heavy)`,
                    strokeOpacity: 0.28,
                    strokeWidth: 1,
                  }),
                  (0, p.jsx)(`text`, {
                    x: 54,
                    y: E,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 9,
                    children: `3'`,
                  }),
                  (0, p.jsx)(`text`, {
                    x: I(m.length - 1) + y + T,
                    y: E,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 9,
                    children: `5'`,
                  }),
                  (0, p.jsx)(`line`, {
                    x1: 50,
                    y1: C,
                    x2: I(m.length - 1) + y + 8,
                    y2: C,
                    stroke: `var(--border-heavy)`,
                    strokeOpacity: 0.18,
                    strokeWidth: 1,
                  }),
                  (0, p.jsx)(`text`, {
                    x: 54,
                    y: D,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 9,
                    children: `5'`,
                  }),
                  (0, p.jsx)(`text`, {
                    x: I(m.length - 1) + y + T,
                    y: D,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 9,
                    children: `3'`,
                  }),
                  (0, p.jsx)(`line`, {
                    x1: c,
                    y1: 90,
                    x2: c,
                    y2: C - b / 2 - 6,
                    stroke: `var(--icon-accent)`,
                    strokeOpacity: 0.68,
                    strokeWidth: 1.4,
                    strokeLinecap: `round`,
                  }),
                  m.map((e, t) =>
                    (0, p.jsx)(
                      H,
                      { x: I(t), y: S, base: e, active: t === o.activeIndex },
                      `dna-${t}`,
                    ),
                  ),
                  m.map((e, t) => {
                    let n = t < o.safeValues.basePosition;
                    return (0, p.jsx)(
                      H,
                      {
                        x: I(t),
                        y: C,
                        base: n ? F(e) : ``,
                        active: t === o.activeIndex,
                        muted: !n,
                        empty: !n,
                      },
                      `rna-${t}`,
                    );
                  }),
                ],
              }),
            });
      }));
  }))();
}
K();
export {
  V as DnaTranscriptionCaption,
  W as DnaTranscriptionControls,
  G as DnaTranscriptionVisualization,
};
//# sourceMappingURL=visualization-60e3556d7af3.js.map
