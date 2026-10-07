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
  G,
  K,
  q,
  J,
  Y,
  X;
function Z() {
  return (Z = e(() => {
    (o(),
      n(),
      d(),
      s(),
      (p = i()),
      (m = `AUGGCUACCUAA`.split(``)),
      (h = { AUG: `Met`, GCU: `Ala`, ACC: `Thr`, UAA: `Stop` }),
      (g = { min: 1, step: 1, defaultValue: 2 }),
      (_ = 340),
      (v = 220),
      (y = 18),
      (b = 22),
      (x = 3),
      (S = 64),
      (C = 76),
      (w = 154),
      (T = 15),
      (E = 48),
      (D = 100),
      (O = 20),
      (k = 32),
      (A = 16),
      (j = 50),
      (M = 72),
      (N = `var(--red-500)`),
      (P = (e, t, n) => (Number.isFinite(e) ? Math.min(Math.max(e, t), n) : t)),
      (F = (e, t, n) => P(Math.round(e), t, n)),
      (I = (e) => String(Math.round(e))),
      (L = (e) => S + e * 21),
      (R = (() => {
        let e = [];
        for (let t = 0; t + 2 < m.length; t += 3) {
          let n = m.slice(t, t + 3).join(``),
            r = h[n] ?? `?`;
          e.push({
            codon: n,
            aminoAcid: r,
            startIndex: t,
            isStop: r === `Stop`,
          });
        }
        return e;
      })()),
      (z = (e) => ({
        codonPosition: F(e.codonPosition ?? g.defaultValue, g.min, R.length),
      })),
      (B = (e) => {
        let t = z(e),
          n = t.codonPosition - 1,
          r = R[n],
          i = R.slice(0, t.codonPosition).filter((e) => !e.isStop);
        return {
          safeValues: t,
          codonGroups: R,
          activeCodonIndex: n,
          activeCodon: r,
          proteinGroups: i,
        };
      }),
      (V = (e) =>
        e
          ? e.formatMessage({
              id: `learningBlock.mrnaTranslation.stop`,
              defaultMessage: `Stop`,
            })
          : `Stop`),
      (H = (e, t) => `${e.codon} → ${e.isStop ? V(t) : e.aminoAcid}`),
      (U = (e, t) => H(B(e).activeCodon, t)),
      (W = ({ values: e }) => {
        let t = r();
        return (0, p.jsx)(u, { children: (0, p.jsx)(c, { content: U(e, t) }) });
      }),
      (G = (e) => ({
        x: L(e.startIndex) - 4,
        y: C - b / 2 - 8,
        width: 68,
        height: 38,
      })),
      (K = (e) => L(e.startIndex) + y * 1.5 + x),
      (q = (e) => O + e * 19),
      (J = ({ index: e, active: t = !1, grouped: n = !1 }) => {
        let r = L(e);
        return (0, p.jsxs)(`g`, {
          children: [
            (0, p.jsx)(`rect`, {
              x: r,
              y: C - b / 2,
              width: y,
              height: b,
              rx: 5,
              fill: t ? `var(--icon-accent)` : `var(--bg-elevated-primary)`,
              fillOpacity: t ? 0.18 : n ? 0.72 : 0.28,
              stroke: t ? `var(--icon-accent)` : `var(--border-heavy)`,
              strokeOpacity: t ? 0.9 : n ? 0.58 : 0.28,
              strokeWidth: t ? 1.4 : 1,
            }),
            (0, p.jsx)(`text`, {
              x: r + y / 2,
              y: 80,
              textAnchor: `middle`,
              fill: `var(--text-primary)`,
              fillOpacity: n || t ? 1 : 0.46,
              fontSize: 11,
              fontWeight: t ? 650 : 500,
              children: m[e],
            }),
          ],
        });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = B(e),
          s = o.codonGroups.length;
        return (0, p.jsx)(l, {
          screenReaderContent: (0, p.jsx)(p.Fragment, {
            children: (0, p.jsx)(t, {
              id: `learningBlock.mrnaTranslation.theCodonPositionSliderChoosesWhichThree`,
              defaultMessage: `The codon-position slider chooses which three-base codon is active as mRNA is translated from AUG to the stop codon.`,
            }),
          }),
          children: (0, p.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.mrnaTranslation.codonControlLabel`,
                  defaultMessage: `Codon`,
                }),
                variableFormat: `text`,
                min: g.min,
                max: s,
                step: g.step,
                value: o.safeValues.codonPosition,
                formatValueForInput: I,
                onChange: (e) => {
                  n(
                    z({ ...o.safeValues, codonPosition: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (X = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = n === `thumbnail`,
          o = B(e),
          s = G(o.activeCodon),
          c = new Set([0, 1, 2].map((e) => o.activeCodon.startIndex + e)),
          l = new Set(
            o.codonGroups.flatMap((e) =>
              [0, 1, 2].map((t) => e.startIndex + t),
            ),
          ),
          u = K(o.activeCodon),
          d = o.proteinGroups,
          f = u,
          h = i.formatMessage(
            {
              id: `learningBlock.mrnaTranslation.mrnaTranslationAtCodonPositionCodonMaps`,
              defaultMessage: `mRNA translation at codon {position}: {codon} maps to {aminoAcid}.`,
            },
            {
              position: o.safeValues.codonPosition,
              codon: o.activeCodon.codon,
              aminoAcid: o.activeCodon.isStop ? V(i) : o.activeCodon.aminoAcid,
            },
          );
        return a
          ? (0, p.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, p.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${D} ${D}`,
                role: `img`,
                "aria-label": h,
                className: `h-full max-h-none w-full max-w-none`,
                children: [
                  (0, p.jsx)(`line`, {
                    x1: 16,
                    y1: k,
                    x2: 84,
                    y2: k,
                    stroke: `var(--border-heavy)`,
                    strokeOpacity: 0.26,
                    strokeWidth: 1.2,
                  }),
                  (0, p.jsx)(`rect`, {
                    x: 16,
                    y: k - A / 2 - 6,
                    width: 62,
                    height: 28,
                    rx: 9,
                    fill: `var(--icon-accent)`,
                    fillOpacity: 0.07,
                    stroke: `var(--icon-accent)`,
                    strokeOpacity: 0.38,
                    strokeWidth: 1.2,
                  }),
                  o.activeCodon.codon.split(``).map((e, t) =>
                    (0, p.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, p.jsx)(`rect`, {
                            x: q(t),
                            y: k - A / 2,
                            width: A,
                            height: A,
                            rx: 4,
                            fill: `var(--icon-accent)`,
                            fillOpacity: 0.16,
                            stroke: `var(--icon-accent)`,
                            strokeOpacity: 0.72,
                            strokeWidth: 1,
                          }),
                          (0, p.jsx)(`text`, {
                            x: q(t) + A / 2,
                            y: 36,
                            textAnchor: `middle`,
                            fill: `var(--text-primary)`,
                            fontSize: 10,
                            fontWeight: 650,
                            children: e,
                          }),
                        ],
                      },
                      `thumbnail-base-${t}`,
                    ),
                  ),
                  (0, p.jsx)(`line`, {
                    x1: j,
                    y1: 47,
                    x2: j,
                    y2: 61,
                    stroke: `var(--icon-accent)`,
                    strokeOpacity: 0.56,
                    strokeWidth: 1.5,
                    strokeLinecap: `round`,
                    strokeDasharray: `3 3`,
                  }),
                  o.activeCodon.isStop
                    ? (0, p.jsxs)(`g`, {
                        stroke: N,
                        strokeOpacity: 0.82,
                        strokeLinecap: `round`,
                        children: [
                          (0, p.jsx)(`line`, {
                            x1: j,
                            y1: 59,
                            x2: j,
                            y2: 85,
                            strokeWidth: 2.8,
                          }),
                          (0, p.jsx)(`line`, {
                            x1: 42,
                            y1: M,
                            x2: 58,
                            y2: M,
                            strokeWidth: 2.2,
                          }),
                        ],
                      })
                    : (0, p.jsxs)(p.Fragment, {
                        children: [
                          (0, p.jsx)(`circle`, {
                            cx: j,
                            cy: M,
                            r: T,
                            fill: `var(--icon-accent)`,
                            fillOpacity: 0.16,
                            stroke: `var(--icon-accent)`,
                            strokeOpacity: 0.76,
                            strokeWidth: 1.4,
                          }),
                          (0, p.jsx)(`text`, {
                            x: j,
                            y: 76,
                            textAnchor: `middle`,
                            fill: `var(--text-primary)`,
                            fontSize: 9,
                            fontWeight: 650,
                            children: o.activeCodon.aminoAcid,
                          }),
                        ],
                      }),
                ],
              }),
            })
          : (0, p.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-4`,
              children: (0, p.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${_} ${v}`,
                role: `img`,
                "aria-label": h,
                className: `max-h-[240px] max-w-[360px]`,
                children: [
                  (0, p.jsx)(`text`, {
                    x: _ / 2,
                    y: E,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 10,
                    fontWeight: 500,
                    children: (0, p.jsx)(t, {
                      id: `learningBlock.mrnaTranslation.mrnaLabel`,
                      defaultMessage: `mRNA`,
                    }),
                  }),
                  (0, p.jsx)(`text`, {
                    x: _ / 2,
                    y: 188,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 10,
                    fontWeight: 500,
                    children: i.formatMessage({
                      id: `learningBlock.mrnaTranslation.protein`,
                      defaultMessage: `protein`,
                    }),
                  }),
                  (0, p.jsx)(`line`, {
                    x1: 56,
                    y1: C,
                    x2: L(m.length - 1) + y + 8,
                    y2: C,
                    stroke: `var(--border-heavy)`,
                    strokeOpacity: 0.2,
                    strokeWidth: 1,
                  }),
                  (0, p.jsx)(`text`, {
                    x: 54,
                    y: E,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 9,
                    children: `5'`,
                  }),
                  (0, p.jsx)(`text`, {
                    x: L(m.length - 1) + y + 10,
                    y: E,
                    textAnchor: `middle`,
                    fill: `var(--text-secondary)`,
                    fontSize: 9,
                    children: `3'`,
                  }),
                  o.codonGroups.map((e, t) => {
                    let n = G(e),
                      r = t === o.activeCodonIndex;
                    return (0, p.jsx)(
                      `rect`,
                      {
                        x: n.x,
                        y: n.y,
                        width: n.width,
                        height: n.height,
                        rx: 10,
                        fill: r ? `var(--icon-accent)` : `transparent`,
                        fillOpacity: r ? 0.07 : 0,
                        stroke: r
                          ? `var(--icon-accent)`
                          : `var(--border-heavy)`,
                        strokeOpacity: r ? 0.68 : 0.2,
                        strokeWidth: r ? 1.4 : 1,
                      },
                      `codon-${e.startIndex}`,
                    );
                  }),
                  m.map((e, t) =>
                    (0, p.jsx)(
                      J,
                      { index: t, active: c.has(t), grouped: l.has(t) },
                      `base-${t}`,
                    ),
                  ),
                  (0, p.jsx)(`line`, {
                    x1: u,
                    y1: s.y + s.height + 8,
                    x2: u,
                    y2: 129,
                    stroke: `var(--icon-accent)`,
                    strokeOpacity: 0.44,
                    strokeWidth: 1.2,
                    strokeLinecap: `round`,
                    strokeDasharray: `3 3`,
                  }),
                  (0, p.jsx)(`line`, {
                    x1: K(o.codonGroups[0]) - T - 12,
                    y1: w,
                    x2: K(o.codonGroups[o.codonGroups.length - 1]) + T + 10,
                    y2: w,
                    stroke: `var(--border-heavy)`,
                    strokeOpacity: 0.18,
                    strokeWidth: 1,
                  }),
                  d.map((e, t) => {
                    let n = K(e),
                      r = d[t - 1],
                      i = t === d.length - 1 && !o.activeCodon.isStop;
                    return (0, p.jsxs)(
                      `g`,
                      {
                        children: [
                          t > 0
                            ? (0, p.jsx)(`line`, {
                                x1: K(r) + T,
                                y1: w,
                                x2: n - T,
                                y2: w,
                                stroke: `var(--icon-accent)`,
                                strokeOpacity: 0.42,
                                strokeWidth: 2,
                                strokeLinecap: `round`,
                              })
                            : null,
                          (0, p.jsx)(`circle`, {
                            cx: n,
                            cy: w,
                            r: T,
                            fill: `var(--icon-accent)`,
                            fillOpacity: i ? 0.18 : 0.1,
                            stroke: `var(--icon-accent)`,
                            strokeOpacity: i ? 0.9 : 0.5,
                            strokeWidth: i ? 1.6 : 1.1,
                          }),
                          (0, p.jsx)(`text`, {
                            x: n,
                            y: 158,
                            textAnchor: `middle`,
                            fill: `var(--text-primary)`,
                            fontSize: 10,
                            fontWeight: i ? 650 : 500,
                            children: e.aminoAcid,
                          }),
                        ],
                      },
                      `amino-${e.startIndex}`,
                    );
                  }),
                  o.activeCodon.isStop
                    ? (0, p.jsxs)(`g`, {
                        children: [
                          (0, p.jsx)(`line`, {
                            x1: f,
                            y1: 139,
                            x2: f,
                            y2: 169,
                            stroke: N,
                            strokeOpacity: 0.82,
                            strokeWidth: 2.2,
                            strokeLinecap: `round`,
                          }),
                          a
                            ? null
                            : (0, p.jsx)(`text`, {
                                x: f,
                                y: 185,
                                textAnchor: `middle`,
                                fill: N,
                                fontSize: 10,
                                fontWeight: 600,
                                children: V(i),
                              }),
                        ],
                      })
                    : null,
                ],
              }),
            });
      }));
  }))();
}
Z();
export {
  W as MrnaTranslationCaption,
  Y as MrnaTranslationControls,
  X as MrnaTranslationVisualization,
};
//# sourceMappingURL=visualization-9c3fa8f91f3c.js.map
