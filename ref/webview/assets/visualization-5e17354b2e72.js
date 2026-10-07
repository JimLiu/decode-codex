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
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { o as g, u as _ } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
var b, x;
function S() {
  return (S = e(() => {
    ((b = { min: 0, max: 3, step: 1, defaultValue: 0 }),
      (x = (e) => {
        let t = e.stage,
          n = Number.isFinite(t)
            ? Math.round(t ?? b.defaultValue)
            : b.defaultValue;
        return { stage: Math.min(b.max, Math.max(b.min, n)) };
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (s(),
      (C = i()),
      n(),
      c(),
      f(),
      _(),
      v(),
      m(),
      S(),
      (w = a()),
      (T = {
        electron: `var(--learning-block-color-primary)`,
        proton: `var(--learning-block-color-companion)`,
        light: `var(--learning-block-accent)`,
        membrane: `var(--learning-block-color-secondary)`,
        text: `var(--text-primary)`,
        secondaryText: `var(--text-secondary)`,
        surface: `var(--learning-block-visualization-surface, var(--bg-primary))`,
      }),
      (E = 0.62),
      (D = (e) => (e ? 1 : E)),
      (O = ({
        children: e,
        color: t = T.text,
        emphasis: n = !1,
        width: r,
        x: i,
        y: a,
      }) =>
        (0, w.jsx)(`div`, {
          className: `absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center ${n ? `text-xs font-semibold` : `text-xs`}`,
          style: { color: t, left: i, top: a, width: r },
          children: e,
        })),
      (k = ({ children: e, color: t, x: n, y: r }) =>
        (0, w.jsx)(g, {
          "aria-hidden": !0,
          bodyHeight: 20,
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2`,
          contentClassName: `text-xs font-semibold`,
          contentStyle: { color: t },
          fill: T.surface,
          paddingX: 5,
          pointerHeight: 0,
          pointerSide: `bottom`,
          style: { left: n, top: r },
          children: e,
        })),
      (A = ({ width: e, y: t }) => {
        let n = e > 400 ? 22 : 13,
          r = (e - 18) / (n - 1);
        return (0, w.jsxs)(`g`, {
          children: [
            (0, w.jsx)(`rect`, {
              x: 1,
              y: t - 14,
              width: e - 2,
              height: 28,
              rx: 14,
              fill: T.membrane,
              fillOpacity: 0.16,
            }),
            (0, w.jsx)(h, {
              from: { x: 10, y: t - 10 },
              to: { x: e - 10, y: t - 10 },
              variant: `solidNeutral`,
              color: T.membrane,
              strokeWidth: 1.4,
              opacity: 0.72,
            }),
            (0, w.jsx)(h, {
              from: { x: 10, y: t + 10 },
              to: { x: e - 10, y: t + 10 },
              variant: `solidNeutral`,
              color: T.membrane,
              strokeWidth: 1.4,
              opacity: 0.72,
            }),
            Array.from({ length: n }, (e, n) => {
              let i = 9 + n * r;
              return (0, w.jsxs)(
                `g`,
                {
                  opacity: 0.78,
                  children: [
                    (0, w.jsx)(`circle`, {
                      cx: i,
                      cy: t - 10,
                      r: 2.4,
                      fill: T.membrane,
                    }),
                    (0, w.jsx)(`circle`, {
                      cx: i,
                      cy: t + 10,
                      r: 2.4,
                      fill: T.membrane,
                    }),
                  ],
                },
                n,
              );
            }),
          ],
        });
      }),
      (j = ({ active: e, color: t, width: n, x: r, y: i }) =>
        (0, w.jsxs)(`g`, {
          opacity: D(e),
          children: [
            (0, w.jsx)(`rect`, {
              x: r - n / 2,
              y: i - 20,
              width: n,
              height: 40,
              rx: 12,
              fill: t,
              fillOpacity: e ? 0.24 : 0.14,
              stroke: t,
              strokeWidth: e ? 2.7 : 1.8,
            }),
            (0, w.jsx)(`circle`, { cx: r - n / 7, cy: i, r: 2.7, fill: t }),
            (0, w.jsx)(`circle`, { cx: r + n / 7, cy: i, r: 2.7, fill: t }),
          ],
        })),
      (M = ({ active: e, x: t, y: n }) =>
        (0, w.jsxs)(`g`, {
          opacity: D(e),
          children: [
            (0, w.jsx)(`circle`, {
              cx: t,
              cy: n,
              r: 9,
              fill: T.light,
              fillOpacity: e ? 0.25 : 0.15,
              stroke: T.light,
              strokeWidth: e ? 1.8 : 1.2,
            }),
            (0, w.jsx)(`path`, {
              d: `M${t} ${n + 11} l-4 7 7 0 -4 8`,
              fill: `none`,
              stroke: T.light,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: e ? 2.5 : 1.7,
            }),
          ],
        })),
      (N = (e) => ({
        stroma: e.formatMessage({
          id: `learningBlock.lightReactions.diagram.stroma`,
          defaultMessage: `Stroma`,
        }),
        lumen: e.formatMessage(
          {
            id: `learningBlock.lightReactions.diagram.lumen`,
            defaultMessage: `Lumen · high {proton}`,
          },
          { proton: `H⁺` },
        ),
        membrane: e.formatMessage({
          id: `learningBlock.lightReactions.diagram.membrane`,
          defaultMessage: `Thylakoid membrane`,
        }),
        psii: e.formatMessage(
          {
            id: `learningBlock.lightReactions.diagram.psii`,
            defaultMessage: `{photosystem}`,
          },
          { photosystem: `PSII` },
        ),
        transport: e.formatMessage(
          {
            id: `learningBlock.lightReactions.diagram.transport`,
            defaultMessage: `{electron} transport`,
          },
          { electron: `e⁻` },
        ),
        psi: e.formatMessage(
          {
            id: `learningBlock.lightReactions.diagram.psi`,
            defaultMessage: `{photosystem}`,
          },
          { photosystem: `PSI` },
        ),
        reductase: e.formatMessage(
          {
            id: `learningBlock.lightReactions.diagram.reductase`,
            defaultMessage: `{acceptor} reductase`,
          },
          { acceptor: `NADP⁺` },
        ),
        synthase: e.formatMessage({
          id: `learningBlock.lightReactions.diagram.synthase`,
          defaultMessage: `ATP synthase`,
        }),
        light: e.formatMessage({
          id: `learningBlock.lightReactions.diagram.light`,
          defaultMessage: `Light`,
        }),
        water: e.formatMessage(
          {
            id: `learningBlock.lightReactions.diagram.water`,
            defaultMessage: `{reaction}`,
          },
          { reaction: `2H₂O → O₂ + 4H⁺ + 4e⁻` },
        ),
        protonIn: e.formatMessage(
          {
            id: `learningBlock.lightReactions.diagram.protonIn`,
            defaultMessage: `{proton} enters lumen`,
          },
          { proton: `H⁺` },
        ),
        nadph: e.formatMessage(
          {
            id: `learningBlock.lightReactions.diagram.nadph`,
            defaultMessage: `{oxidized} → {reduced}`,
          },
          { oxidized: `NADP⁺`, reduced: `NADPH` },
        ),
        atp: e.formatMessage(
          {
            id: `learningBlock.lightReactions.diagram.atp`,
            defaultMessage: `{substrates} → {product}`,
          },
          { substrates: `ADP + Pᵢ`, product: `ATP` },
        ),
      })),
      (P = ({ ariaLabel: e, stage: t, wide: n }) => {
        let i = r(),
          a = N(i),
          o = n ? 700 : 330,
          s = n ? 190 : 236,
          c = n ? 78 : 102,
          l = n ? 151 : 198,
          u = n ? 80 : 45,
          d = n ? 252 : 133,
          f = n ? 439 : 224,
          p = n ? 616 : 297,
          m = n ? 481 : 251,
          h = t === 0,
          g = t === 1,
          _ = t === 2,
          v = t === 3,
          b = n ? 44 : 38;
        return (0, w.jsxs)(`div`, {
          role: `img`,
          "aria-label": e,
          className: `text-token-text-primary relative h-full w-full`,
          children: [
            (0, w.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 ${o} ${s}`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, w.jsx)(A, { width: o, y: c }),
                (0, w.jsx)(A, { width: o, y: l }),
                (0, w.jsx)(M, { active: h, x: u - 12, y: 18 }),
                (0, w.jsx)(M, { active: _, x: f - 13, y: 18 }),
                (0, w.jsx)(j, {
                  active: h,
                  color: T.light,
                  width: b,
                  x: u,
                  y: c,
                }),
                (0, w.jsx)(j, {
                  active: g,
                  color: T.membrane,
                  width: n ? 60 : 48,
                  x: d,
                  y: c,
                }),
                (0, w.jsx)(j, {
                  active: _,
                  color: T.light,
                  width: b,
                  x: f,
                  y: c,
                }),
                (0, w.jsxs)(`g`, {
                  opacity: D(_),
                  children: [
                    (0, w.jsx)(`ellipse`, {
                      cx: p,
                      cy: c - 29,
                      rx: n ? 22 : 18,
                      ry: 14,
                      fill: T.electron,
                      fillOpacity: _ ? 0.24 : 0.14,
                      stroke: T.electron,
                      strokeWidth: _ ? 2.5 : 1.7,
                    }),
                    (0, w.jsx)(`circle`, {
                      cx: p - 5,
                      cy: c - 29,
                      r: 2.4,
                      fill: T.electron,
                    }),
                    (0, w.jsx)(`circle`, {
                      cx: p + 5,
                      cy: c - 29,
                      r: 2.4,
                      fill: T.electron,
                    }),
                  ],
                }),
                (0, w.jsx)(y, {
                  path: `M${u - (n ? 48 : 34)} ${c + (n ? 48 : 59)} Q${u - 18} ${c + 34} ${u - 6} ${c + 23}`,
                  endTangent: {
                    from: { x: u - 16, y: c + 33 },
                    to: { x: u - 6, y: c + 23 },
                  },
                  variant: `roundedArrowAccent`,
                  color: T.electron,
                  strokeWidth: h ? 3.4 : 2.2,
                  opacity: D(h),
                }),
                (0, w.jsx)(y, {
                  path: `M${u + b / 2 + 3} ${c} L${d - (n ? 36 : 29)} ${c}`,
                  endTangent: {
                    from: { x: d - (n ? 51 : 42), y: c },
                    to: { x: d - (n ? 36 : 29), y: c },
                  },
                  variant: `roundedArrowAccent`,
                  color: T.electron,
                  strokeWidth: h || g ? 3 : 2.2,
                  opacity: D(h || g),
                }),
                (0, w.jsx)(y, {
                  path: `M${d + (n ? 36 : 29)} ${c} L${f - b / 2 - 3} ${c}`,
                  endTangent: {
                    from: { x: f - b / 2 - 18, y: c },
                    to: { x: f - b / 2 - 3, y: c },
                  },
                  variant: `roundedArrowAccent`,
                  color: T.electron,
                  strokeWidth: g ? 3.4 : 2.2,
                  opacity: D(g),
                }),
                (0, w.jsx)(y, {
                  path: `M${f + b / 2 + 3} ${c} Q${p - (n ? 53 : 32)} ${c} ${p - (n ? 23 : 18)} ${c - 26}`,
                  endTangent: {
                    from: { x: p - (n ? 36 : 28), y: c - 15 },
                    to: { x: p - (n ? 23 : 18), y: c - 26 },
                  },
                  variant: `roundedArrowAccent`,
                  color: T.electron,
                  strokeWidth: _ ? 3.4 : 2.2,
                  opacity: D(_),
                }),
                (0, w.jsx)(y, {
                  path: `M${p + (n ? 23 : 18)} ${c - 29} L${o - 6} ${c - 29}`,
                  endTangent: {
                    from: { x: o - 21, y: c - 29 },
                    to: { x: o - 6, y: c - 29 },
                  },
                  variant: `roundedArrowAccent`,
                  color: T.electron,
                  strokeWidth: _ ? 3.4 : 2.2,
                  opacity: D(_),
                }),
                (0, w.jsx)(y, {
                  path: `M${d} ${c + 23} L${d} ${c + (n ? 43 : 56)}`,
                  endTangent: {
                    from: { x: d, y: c + (n ? 31 : 42) },
                    to: { x: d, y: c + (n ? 43 : 56) },
                  },
                  variant: `roundedArrowAccent`,
                  color: T.proton,
                  strokeWidth: g ? 3.5 : 2.1,
                  opacity: D(g),
                }),
                (0, w.jsx)(y, {
                  path: `M${m - (n ? 129 : 85)} ${l - (n ? 28 : 35)} Q${m - 30} ${l - (n ? 28 : 35)} ${m} ${l - 19} L${m} ${l + 28}`,
                  endTangent: {
                    from: { x: m, y: l + 13 },
                    to: { x: m, y: l + 28 },
                  },
                  variant: `roundedArrowAccent`,
                  color: T.proton,
                  strokeWidth: v ? 3.5 : 2.1,
                  opacity: D(v),
                }),
                (0, w.jsxs)(`g`, {
                  opacity: D(v),
                  children: [
                    (0, w.jsx)(`ellipse`, {
                      cx: m,
                      cy: l - 7,
                      rx: n ? 25 : 20,
                      ry: 16,
                      fill: T.proton,
                      fillOpacity: v ? 0.24 : 0.14,
                      stroke: T.proton,
                      strokeWidth: v ? 2.7 : 1.7,
                    }),
                    (0, w.jsx)(`rect`, {
                      x: m - 7,
                      y: l - 20,
                      width: 14,
                      height: 42,
                      rx: 7,
                      fill: T.surface,
                      stroke: T.proton,
                      strokeWidth: v ? 2.4 : 1.7,
                    }),
                  ],
                }),
                Array.from({ length: n ? 9 : 7 }, (e, t) =>
                  (0, w.jsx)(
                    `circle`,
                    {
                      cx: (n ? 139 : 48) + t * (n ? 51 : 31),
                      cy: l - (t % 2 == 0 ? 34 : 22),
                      r: g || v ? 3.4 : 2.7,
                      fill: T.proton,
                      opacity: g || v ? 0.95 : 0.7,
                    },
                    t,
                  ),
                ),
              ],
            }),
            (0, w.jsxs)(`div`, {
              "aria-hidden": !0,
              className: `pointer-events-none absolute inset-0`,
              children: [
                (0, w.jsx)(O, {
                  x: n ? `9%` : `15%`,
                  y: `4%`,
                  width: n ? `15%` : `19%`,
                  color: T.secondaryText,
                  children: a.stroma,
                }),
                (0, w.jsx)(O, {
                  x: `${((u - 12) / o) * 100}%`,
                  y: `18%`,
                  width: n ? `13%` : `18%`,
                  color: T.light,
                  emphasis: h,
                  children: a.light,
                }),
                (0, w.jsx)(O, {
                  x: `${((f - 13) / o) * 100}%`,
                  y: `18%`,
                  width: n ? `13%` : `18%`,
                  color: T.light,
                  emphasis: _,
                  children: a.light,
                }),
                (0, w.jsx)(O, {
                  x: `${(u / o) * 100}%`,
                  y: `31%`,
                  width: n ? `13%` : `20%`,
                  emphasis: !0,
                  children: a.psii,
                }),
                (0, w.jsx)(O, {
                  x: `${(d / o) * 100}%`,
                  y: `31%`,
                  width: n ? `21%` : `32%`,
                  emphasis: !0,
                  children: a.transport,
                }),
                (0, w.jsx)(O, {
                  x: `${(f / o) * 100}%`,
                  y: `31%`,
                  width: n ? `13%` : `19%`,
                  emphasis: !0,
                  children: a.psi,
                }),
                (0, w.jsx)(O, {
                  x: `${(p / o) * 100}%`,
                  y: `12%`,
                  width: n ? `22%` : `31%`,
                  emphasis: !0,
                  children: a.reductase,
                }),
                (0, w.jsx)(k, {
                  x: `70%`,
                  y: n ? `63%` : `57%`,
                  color: T.secondaryText,
                  children: a.lumen,
                }),
                (0, w.jsx)(k, {
                  x: n ? `83%` : `82%`,
                  y: n ? `84%` : `85%`,
                  color: T.proton,
                  children: a.synthase,
                }),
                (0, w.jsx)(O, {
                  x: n ? `15%` : `25%`,
                  y: `97%`,
                  width: n ? `28%` : `48%`,
                  color: T.secondaryText,
                  children: a.membrane,
                }),
                (0, w.jsx)(O, {
                  x: n ? `91%` : `87%`,
                  y: `97%`,
                  width: n ? `15%` : `20%`,
                  color: T.secondaryText,
                  children: a.stroma,
                }),
                h
                  ? (0, w.jsx)(k, {
                      x: n ? `23%` : `33%`,
                      y: n ? `67%` : `71%`,
                      color: T.electron,
                      children: a.water,
                    })
                  : null,
                g
                  ? (0, w.jsx)(k, {
                      x: `${(d / o) * 100}%`,
                      y: n ? `67%` : `68%`,
                      color: T.proton,
                      children: a.protonIn,
                    })
                  : null,
                _
                  ? (0, w.jsx)(k, {
                      x: n ? `91%` : `78%`,
                      y: `36%`,
                      color: T.electron,
                      children: a.nadph,
                    })
                  : null,
                v
                  ? (0, w.jsx)(k, {
                      x: n ? `63%` : `58%`,
                      y: n ? `97%` : `92%`,
                      color: T.proton,
                      children: a.atp,
                    })
                  : null,
              ],
            }),
          ],
        });
      }),
      (F = ({ ariaLabel: e, stage: t }) => {
        let n = t === 0,
          r = t === 1,
          i = t === 2,
          a = t === 3;
        return (0, w.jsxs)(`svg`, {
          role: `img`,
          "aria-label": e,
          className: `h-full w-full`,
          viewBox: `0 0 120 82`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, w.jsx)(`rect`, {
              x: 4,
              y: 27,
              width: 112,
              height: 13,
              rx: 6.5,
              fill: T.membrane,
              fillOpacity: 0.22,
              stroke: T.membrane,
              strokeOpacity: 0.82,
              strokeWidth: 1.3,
            }),
            (0, w.jsx)(`rect`, {
              x: 4,
              y: 65,
              width: 112,
              height: 12,
              rx: 6,
              fill: T.membrane,
              fillOpacity: 0.22,
              stroke: T.membrane,
              strokeOpacity: 0.82,
              strokeWidth: 1.3,
            }),
            (0, w.jsx)(M, { active: n, x: 16, y: 8 }),
            (0, w.jsx)(M, { active: i, x: 73, y: 8 }),
            (0, w.jsx)(j, {
              active: n,
              color: T.light,
              width: 17,
              x: 22,
              y: 33,
            }),
            (0, w.jsx)(j, {
              active: r,
              color: T.membrane,
              width: 20,
              x: 50,
              y: 33,
            }),
            (0, w.jsx)(j, {
              active: i,
              color: T.light,
              width: 17,
              x: 82,
              y: 33,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: 105,
              cy: 23,
              rx: 10,
              ry: 7,
              fill: T.electron,
              fillOpacity: i ? 0.3 : 0.2,
              stroke: T.electron,
              strokeWidth: i ? 2.4 : 1.6,
              opacity: D(i),
            }),
            (0, w.jsx)(y, {
              path: `M10 61 Q18 53 20 46`,
              endTangent: { from: { x: 15, y: 54 }, to: { x: 20, y: 46 } },
              variant: `roundedArrowAccent`,
              color: T.electron,
              strokeWidth: n ? 3 : 2,
              opacity: D(n),
            }),
            (0, w.jsx)(h, {
              from: { x: 33, y: 33 },
              to: { x: 39, y: 33 },
              variant: `roundedArrowAccent`,
              color: T.electron,
              strokeWidth: n || r ? 2.8 : 2,
              opacity: D(n || r),
            }),
            (0, w.jsx)(h, {
              from: { x: 62, y: 33 },
              to: { x: 72, y: 33 },
              variant: `roundedArrowAccent`,
              color: T.electron,
              strokeWidth: r ? 2.8 : 2,
              opacity: D(r),
            }),
            (0, w.jsx)(y, {
              path: `M92 33 Q98 32 98 25`,
              endTangent: { from: { x: 97, y: 31 }, to: { x: 98, y: 25 } },
              variant: `roundedArrowAccent`,
              color: T.electron,
              strokeWidth: i ? 2.8 : 2,
              opacity: D(i),
            }),
            (0, w.jsx)(h, {
              from: { x: 50, y: 54 },
              to: { x: 50, y: 62 },
              variant: `roundedArrowAccent`,
              color: T.proton,
              strokeWidth: r ? 3 : 2,
              opacity: D(r),
            }),
            (0, w.jsx)(y, {
              path: `M54 58 Q75 57 84 62 L84 80`,
              endTangent: { from: { x: 84, y: 72 }, to: { x: 84, y: 80 } },
              variant: `roundedArrowAccent`,
              color: T.proton,
              strokeWidth: a ? 3 : 2,
              opacity: D(a),
            }),
            (0, w.jsx)(`ellipse`, {
              cx: 84,
              cy: 69,
              rx: 11,
              ry: 9,
              fill: T.proton,
              fillOpacity: a ? 0.3 : 0.18,
              stroke: T.proton,
              strokeWidth: a ? 2.3 : 1.5,
              opacity: D(a),
            }),
            [0, 1, 2, 3].map((e) =>
              (0, w.jsx)(
                `circle`,
                {
                  cx: 34 + e * 13,
                  cy: 60 + (e % 2) * 5,
                  r: 2.2,
                  fill: T.proton,
                  opacity: r || a ? 0.95 : 0.75,
                },
                e,
              ),
            ),
          ],
        });
      }),
      (I = (e, t) => {
        switch (e) {
          case 0:
            return {
              title: t.formatMessage({
                id: `learningBlock.lightReactions.caption.psii.title`,
                defaultMessage: `PSII and water splitting`,
              }),
              sentence: t.formatMessage({
                id: `learningBlock.lightReactions.caption.psii.sentence`,
                defaultMessage: `Light excites PSII; water supplies electrons and releases O₂ and H⁺ into the lumen.`,
              }),
            };
          case 1:
            return {
              title: t.formatMessage({
                id: `learningBlock.lightReactions.caption.transport.title`,
                defaultMessage: `Electron transport and proton buildup`,
              }),
              sentence: t.formatMessage({
                id: `learningBlock.lightReactions.caption.transport.sentence`,
                defaultMessage: `Electrons move toward PSI while carriers move H⁺ into the lumen.`,
              }),
            };
          case 2:
            return {
              title: t.formatMessage({
                id: `learningBlock.lightReactions.caption.psi.title`,
                defaultMessage: `PSI and NADPH production`,
              }),
              sentence: t.formatMessage({
                id: `learningBlock.lightReactions.caption.psi.sentence`,
                defaultMessage: `Light re-energizes electrons at PSI so NADP⁺ is reduced to NADPH in the stroma.`,
              }),
            };
          case 3:
            return {
              title: t.formatMessage({
                id: `learningBlock.lightReactions.caption.atp.title`,
                defaultMessage: `ATP synthase and ATP production`,
              }),
              sentence: t.formatMessage({
                id: `learningBlock.lightReactions.caption.atp.sentence`,
                defaultMessage: `H⁺ returns to the stroma through ATP synthase, driving ATP formation.`,
              }),
            };
        }
      }),
      (L = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = (0, C.useRef)(null),
          { stage: s } = x(e),
          [c, l] = (0, C.useState)(!1),
          d = I(s, i),
          f = i.formatMessage(
            {
              id: `learningBlock.lightReactions.controlsValue`,
              defaultMessage: `Stage {stage} of {total}: {title}`,
            },
            {
              stage: i.formatNumber(s + 1, { useGrouping: !1 }),
              total: i.formatNumber(b.max + 1, { useGrouping: !1 }),
              title: d.title,
            },
          ),
          m = () => {
            let e = a.current,
              t = document.activeElement;
            l(
              !!(
                e &&
                t instanceof HTMLElement &&
                e.contains(t) &&
                t.matches(`:focus-visible`)
              ),
            );
          };
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.lightReactions.controlsDescription`,
            defaultMessage: `Move through the four light-reaction stages to trace electron and proton movement.`,
          }),
          children: (0, w.jsx)(`div`, {
            ref: a,
            className: `overflow-visible rounded-xl pb-1 ${c ? `outline-token-border-heavy outline outline-2 outline-offset-2` : ``}`,
            onBlurCapture: () => {
              requestAnimationFrame(m);
            },
            onFocusCapture: m,
            children: (0, w.jsx)(p, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.lightReactions.controlsLabel`,
                    defaultMessage: `Light-reaction stage`,
                  }),
                  ariaValueText: f,
                  min: b.min,
                  max: b.max,
                  step: b.step,
                  value: s,
                  sliderStyle: `stepped`,
                  onChange: (e) => {
                    (0, C.startTransition)(() => {
                      n(
                        x({ stage: Math.round(e) }),
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    });
                  },
                },
              ],
            }),
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          { stage: n } = x(e),
          i = I(n, t);
        return (0, w.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(l, { variant: `title`, children: i.title }),
            (0, w.jsx)(l, { children: i.sentence }),
          ],
        });
      }),
      (z = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { stage: i } = x(e),
          a = I(i, n),
          o = t === `thumbnail`,
          s = (0, C.useRef)(null),
          [c, l] = (0, C.useState)(!1);
        (0, C.useEffect)(() => {
          let e = s.current;
          if (o || e == null) {
            l(!1);
            return;
          }
          let t = () => l(e.clientWidth >= 500);
          if ((t(), typeof ResizeObserver > `u`)) return;
          let n = new ResizeObserver(t);
          return (n.observe(e), () => n.disconnect());
        }, [o]);
        let u = n.formatMessage(
          {
            id: `learningBlock.lightReactions.visualizationAriaLabel`,
            defaultMessage: `Thylakoid light reactions, {stage}. Electrons flow from water through PSII, electron transport, and PSI to stromal NADPH. H⁺ accumulates in the lumen and returns through ATP synthase to form ATP in the stroma.`,
          },
          { stage: a.title },
        );
        return o
          ? (0, w.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, w.jsx)(F, { ariaLabel: u, stage: i }),
            })
          : (0, w.jsx)(`div`, {
              ref: s,
              "data-learning-block-wide-width": `44rem`,
              className: `flex max-h-[380px] w-full items-center justify-center px-6 pb-6`,
              style: { height: c ? `238px` : `286px` },
              children: (0, w.jsx)(`div`, {
                className: `h-full min-h-0 w-full max-w-[720px]`,
                children: (0, w.jsx)(P, { ariaLabel: u, stage: i, wide: c }),
              }),
            });
      }));
  }))();
}
B();
export {
  R as LightReactionsCaption,
  L as LightReactionsControls,
  z as LightReactionsVisualization,
};
//# sourceMappingURL=visualization-5e17354b2e72.js.map
