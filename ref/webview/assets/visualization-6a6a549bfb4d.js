import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, n as l, t as u } from "./control-panel-8a714d48e044.js";
import { i as d, r as f } from "./learning-block-stroke-9948196f3e51.js";
import { n as p, t as m } from "./use-learning-block-drag-fe2770a378b9.js";
var h,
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
  q;
function J() {
  return (J = e(() => {
    (s(),
      (h = i()),
      n(),
      c(),
      m(),
      d(),
      (g = a()),
      (_ = 560),
      (v = 52),
      (y = 170),
      (b = 96),
      (x = 180),
      (S = 42),
      (C = 526),
      (w = 104),
      (T = 456),
      (E = `var(--learning-block-color-yellow)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-color-purple)`),
      (k = `var(--learning-block-accent)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-color-orange)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = Array.from({ length: 20 }, (e, t) => 42 + t * 25)),
      (P = [
        { x: 156, top: !0 },
        { x: 224, top: !1 },
        { x: 394, top: !0 },
        { x: 522, top: !1 },
      ]),
      (F = t({
        extracellular: {
          id: `learningBlock.fluidMosaicMembrane.extracellular`,
          defaultMessage: `Extracellular fluid`,
        },
        instruction: {
          id: `learningBlock.fluidMosaicMembrane.instruction`,
          defaultMessage: `Drag lipid or channel`,
        },
        cytoplasm: {
          id: `learningBlock.fluidMosaicMembrane.cytoplasm`,
          defaultMessage: `Cytoplasm`,
        },
        headsAndCore: {
          id: `learningBlock.fluidMosaicMembrane.headsAndCore`,
          defaultMessage: `Hydrophilic heads · hydrophobic core`,
        },
        channel: {
          id: `learningBlock.fluidMosaicMembrane.channel`,
          defaultMessage: `Channel · transport`,
        },
        glyco: {
          id: `learningBlock.fluidMosaicMembrane.glyco`,
          defaultMessage: `Glycoprotein/lipid`,
        },
        cholesterol: {
          id: `learningBlock.fluidMosaicMembrane.cholesterol`,
          defaultMessage: `Cholesterol · fluidity`,
        },
        peripheral: {
          id: `learningBlock.fluidMosaicMembrane.peripheral`,
          defaultMessage: `Peripheral · support`,
        },
        channelAria: {
          id: `learningBlock.fluidMosaicMembrane.channelAria`,
          defaultMessage: `Channel protein lateral position`,
        },
        lipidAria: {
          id: `learningBlock.fluidMosaicMembrane.lipidAria`,
          defaultMessage: `Phospholipid lateral position`,
        },
      })),
      (I = (e, t, n) => Math.min(n, Math.max(t, Number.isFinite(e) ? e : t))),
      (L = (e, t, n) => {
        let r = n - t;
        return ((((e - t) % r) + r) % r) + t;
      }),
      (R = (e) => L(e + 174, 58, 512)),
      (z = (e) => L(e + 88, S, C)),
      (B = (e, t) => {
        let n = I(e, S, C),
          r = [
            { x: t, clearance: 52 },
            { x: R(t), clearance: 42 },
            { x: z(t), clearance: 18 },
          ],
          i = [n, ...r.flatMap(({ x: e, clearance: t }) => [e - t, e + t])]
            .map((e) => I(e, S, C))
            .filter((e) =>
              r.every(({ x: t, clearance: n }) => Math.abs(e - t) >= n),
            );
        return i.reduce(
          (e, t) => (Math.abs(t - n) < Math.abs(e - n) ? t : e),
          i[0] ?? n,
        );
      }),
      (V = (e) => {
        let t = I(e.proteinX, w, T);
        return { lipidX: B(e.lipidX, t), proteinX: t };
      }),
      (H = (e, t) =>
        t < _ / 3
          ? e.formatMessage({
              id: `learningBlock.fluidMosaicMembrane.left`,
              defaultMessage: `left`,
            })
          : t > (_ * 2) / 3
            ? e.formatMessage({
                id: `learningBlock.fluidMosaicMembrane.right`,
                defaultMessage: `right`,
              })
            : e.formatMessage({
                id: `learningBlock.fluidMosaicMembrane.center`,
                defaultMessage: `center`,
              })),
      (U = ({ x: e, top: t, highlighted: n = !1 }) => {
        let r = t ? b : x,
          i = t ? 103 : 173,
          a = t ? 136 : 140,
          o = n ? k : D;
        return (0, g.jsxs)(`g`, {
          children: [
            (0, g.jsx)(f, {
              from: { x: e - 4, y: i },
              to: { x: e - 5, y: a },
              variant: `solidAccent`,
              color: o,
              strokeWidth: n ? 3.2 : 2.8,
            }),
            (0, g.jsx)(f, {
              from: { x: e + 4, y: i },
              to: { x: e + 5, y: a },
              variant: `solidAccent`,
              color: o,
              strokeWidth: n ? 3.2 : 2.8,
            }),
            (0, g.jsx)(`circle`, {
              cx: e,
              cy: r,
              r: n ? 9.5 : 8.5,
              fill: n ? k : E,
              stroke: n ? M : `none`,
              strokeWidth: n ? 1.5 : 0,
            }),
          ],
        });
      }),
      (W = ({ x: e, baseY: t, side: n = 1 }) =>
        (0, g.jsxs)(`g`, {
          children: [
            (0, g.jsx)(f, {
              from: { x: e, y: t },
              to: { x: e + n * 8, y: t - 17 },
              variant: `solidAccent`,
              color: A,
              strokeWidth: 2.4,
            }),
            (0, g.jsx)(f, {
              from: { x: e + n * 8, y: t - 17 },
              to: { x: e - n * 5, y: t - 29 },
              variant: `solidAccent`,
              color: A,
              strokeWidth: 2.4,
            }),
            (0, g.jsx)(f, {
              from: { x: e + n * 8, y: t - 17 },
              to: { x: e + n * 20, y: t - 24 },
              variant: `solidAccent`,
              color: A,
              strokeWidth: 2.4,
            }),
            [
              { cx: e, cy: t },
              { cx: e + n * 8, cy: t - 17 },
              { cx: e - n * 5, cy: t - 29 },
              { cx: e + n * 20, cy: t - 24 },
            ].map(({ cx: e, cy: t }) =>
              (0, g.jsx)(
                `circle`,
                { cx: e, cy: t, r: 4.6, fill: A },
                `${e}-${t}`,
              ),
            ),
          ],
        })),
      (G = ({ color: e, label: t }) =>
        (0, g.jsxs)(`span`, {
          className: `inline-flex min-w-0 items-center justify-center gap-1.5 text-center`,
          children: [
            (0, g.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `size-2 shrink-0 rounded-full`,
              style: { backgroundColor: e },
            }),
            (0, g.jsx)(`span`, { children: t }),
          ],
        })),
      (K = ({ values: e, setValues: t, presentationMode: n = `standard` }) => {
        let i = r(),
          a = V(e),
          s = n === `thumbnail`,
          c = R(a.proteinX),
          l = z(a.proteinX),
          u = (e) => Math.abs(e - a.proteinX) < 48 || Math.abs(e - c) < 38,
          d = (0, h.useRef)(null),
          m = p({
            elementRef: d,
            disabled: s,
            onDrag: ({ target: e, clientX: n, bounds: r }) => {
              let i = ((n - r.left) / r.width) * _;
              t(
                (t) =>
                  V({
                    ...t,
                    [e === `lipid` ? `lipidX` : `proteinX`]: I(
                      i,
                      e === `lipid` ? S : w,
                      e === `lipid` ? C : T,
                    ),
                  }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              );
            },
          }),
          x = (e, n) => {
            let r =
              n.key === `ArrowLeft` ? -20 : n.key === `ArrowRight` ? 20 : 0;
            if (r === 0 && n.key !== `Home` && n.key !== `End`) return;
            n.preventDefault();
            let i = e === `lipid` ? S : w,
              s = e === `lipid` ? C : T,
              c = e === `lipid` ? a.lipidX : a.proteinX,
              l = n.key === `Home` ? i : n.key === `End` ? s : c + r;
            t(
              (t) =>
                V({
                  ...t,
                  [e === `lipid` ? `lipidX` : `proteinX`]: I(l, i, s),
                }),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            );
          },
          L = i.formatMessage(
            {
              id: `learningBlock.fluidMosaicMembrane.visualAria`,
              defaultMessage: `Animal plasma membrane cutaway. Hydrophilic phospholipid heads face extracellular fluid and cytoplasm, while hydrophobic tails meet in the core. Cholesterol lies among the tails, channel and integral proteins span the bilayer, a peripheral protein sits on the cytoplasmic surface, and carbohydrate chains face outward. The highlighted phospholipid is at the {lipid} and the channel protein is at the {protein}; both can move laterally without crossing the membrane.`,
            },
            { lipid: H(i, a.lipidX), protein: H(i, a.proteinX) },
          );
        if (s) {
          let e = 22 + ((a.proteinX - w) / 352) * 56,
            t = 9 + ((a.lipidX - S) / 484) * 82,
            n = Array.from({ length: 8 }, (e, t) => 9 + t * 12);
          return (0, g.jsx)(`div`, {
            className: `text-token-text-primary flex h-[76px] w-[76px] items-center justify-center`,
            role: `img`,
            "aria-label": i.formatMessage(
              {
                id: `learningBlock.fluidMosaicMembrane.thumbnailAria`,
                defaultMessage: `Animal plasma membrane thumbnail with two opposing phospholipid layers and a spanning channel. The highlighted phospholipid is at the {lipid} and the channel is at the {protein}.`,
              },
              { lipid: H(i, a.lipidX), protein: H(i, a.proteinX) },
            ),
            children: (0, g.jsxs)(`svg`, {
              viewBox: `0 0 100 100`,
              className: `h-full w-full`,
              "aria-hidden": `true`,
              children: [
                (0, g.jsx)(`rect`, {
                  x: 4,
                  y: 29,
                  width: 92,
                  height: 42,
                  rx: 14,
                  fill: `var(--learning-block-accent-surface)`,
                  opacity: 0.66,
                }),
                n
                  .filter((t) => Math.abs(t - e) > 14)
                  .map((e) =>
                    (0, g.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, g.jsx)(f, {
                            from: { x: e - 2.2, y: 35 },
                            to: { x: e - 2.8, y: 49 },
                            variant: `solidAccent`,
                            color: D,
                            strokeWidth: 2.7,
                          }),
                          (0, g.jsx)(f, {
                            from: { x: e + 2.2, y: 35 },
                            to: { x: e + 2.8, y: 49 },
                            variant: `solidAccent`,
                            color: D,
                            strokeWidth: 2.7,
                          }),
                          (0, g.jsx)(f, {
                            from: { x: e - 2.2, y: 65 },
                            to: { x: e - 2.8, y: 51 },
                            variant: `solidAccent`,
                            color: D,
                            strokeWidth: 2.7,
                          }),
                          (0, g.jsx)(f, {
                            from: { x: e + 2.2, y: 65 },
                            to: { x: e + 2.8, y: 51 },
                            variant: `solidAccent`,
                            color: D,
                            strokeWidth: 2.7,
                          }),
                          (0, g.jsx)(`circle`, {
                            cx: e,
                            cy: 30,
                            r: 4.8,
                            fill: E,
                          }),
                          (0, g.jsx)(`circle`, {
                            cx: e,
                            cy: 70,
                            r: 4.8,
                            fill: E,
                          }),
                        ],
                      },
                      e,
                    ),
                  ),
                (0, g.jsx)(`path`, {
                  d: `M ${e - 9} 24 C ${e - 16} 31 ${e - 14} 67 ${e - 9} 76 L ${e - 3} 70 L ${e - 3} 30 Z`,
                  fill: O,
                  stroke: k,
                  strokeWidth: 1.2,
                }),
                (0, g.jsx)(`path`, {
                  d: `M ${e + 9} 24 C ${e + 16} 31 ${e + 14} 67 ${e + 9} 76 L ${e + 3} 70 L ${e + 3} 30 Z`,
                  fill: O,
                  stroke: k,
                  strokeWidth: 1.2,
                }),
                (0, g.jsx)(`circle`, {
                  cx: t,
                  cy: 30,
                  r: 5.8,
                  fill: k,
                  stroke: M,
                  strokeWidth: 1.3,
                }),
              ],
            }),
          });
        }
        return (0, g.jsxs)(`div`, {
          className: `text-token-text-primary flex w-full min-w-0 flex-col px-6 pb-6`,
          "data-learning-block-wide-width": `46rem`,
          "data-fluid-mosaic-membrane-visualization": !0,
          role: `group`,
          "aria-label": L,
          children: [
            (0, g.jsxs)(`div`, {
              className: `text-token-text-secondary flex min-h-7 items-start justify-between gap-4 text-xs`,
              children: [
                (0, g.jsx)(`span`, {
                  className: `font-semibold`,
                  children: i.formatMessage(F.extracellular),
                }),
                (0, g.jsx)(`span`, {
                  className: `text-right font-semibold text-[var(--learning-block-accent)]`,
                  children: i.formatMessage(F.instruction),
                }),
              ],
            }),
            (0, g.jsxs)(`svg`, {
              ref: d,
              viewBox: `0 ${v} ${_} ${y}`,
              className: `block h-auto w-full touch-none`,
              "aria-hidden": `false`,
              onPointerMove: m.handlePointerMove,
              onPointerUp: m.handlePointerEnd,
              onPointerCancel: m.handlePointerEnd,
              children: [
                (0, g.jsx)(`path`, {
                  d: `M 20 97 Q 280 92 540 97 L 540 179 Q 280 184 20 179 Z`,
                  fill: `var(--learning-block-accent-surface)`,
                  opacity: 0.5,
                }),
                N.filter((e) => !u(e)).map((e) =>
                  (0, g.jsxs)(
                    `g`,
                    {
                      children: [
                        Math.abs(e - a.lipidX) > 12 && Math.abs(e - l) > 12
                          ? (0, g.jsx)(U, { x: e, top: !0 })
                          : null,
                        (0, g.jsx)(U, { x: e, top: !1 }),
                      ],
                    },
                    e,
                  ),
                ),
                P.filter(({ x: e }) => !u(e)).map(({ x: e, top: t }) =>
                  (0, g.jsxs)(
                    `g`,
                    {
                      transform: `translate(${e} ${t ? 121 : 155}) rotate(${t ? -12 : 12}) scale(1 ${t ? 1 : -1})`,
                      children: [
                        (0, g.jsx)(`rect`, {
                          x: -4,
                          y: -14,
                          width: 8,
                          height: 28,
                          rx: 4,
                          fill: j,
                        }),
                        (0, g.jsx)(`circle`, {
                          cx: 0,
                          cy: -18,
                          r: 4.5,
                          fill: j,
                        }),
                      ],
                    },
                    e,
                  ),
                ),
                (0, g.jsx)(`path`, {
                  d: `M ${c + 4} 91 C ${c - 24} 82 ${c - 33} 110 ${c - 27} 142 C ${c - 34} 174 ${c - 23} 194 ${c + 2} 188 C ${c + 19} 181 ${c + 19} 160 ${c + 14} 143 C ${c + 19} 119 ${c + 18} 101 ${c + 4} 91 Z`,
                  fill: O,
                  opacity: 0.84,
                }),
                (0, g.jsx)(W, { x: c - 1, baseY: 87, side: -1 }),
                (0, g.jsx)(U, { x: l, top: !0 }),
                (0, g.jsx)(W, { x: l, baseY: 88, side: -1 }),
                (0, g.jsx)(`ellipse`, {
                  cx: 238,
                  cy: 205,
                  rx: 36,
                  ry: 14,
                  fill: O,
                  opacity: 0.88,
                }),
                (0, g.jsxs)(`g`, {
                  role: `slider`,
                  tabIndex: 0,
                  "aria-label": i.formatMessage(F.channelAria),
                  "aria-valuemin": w,
                  "aria-valuemax": T,
                  "aria-valuenow": Math.round(a.proteinX),
                  "aria-valuetext": H(i, a.proteinX),
                  className: `cursor-grab focus-visible:outline-none [&:focus-visible_path]:stroke-[var(--learning-block-color-primary)] [&:focus-visible_path]:stroke-[3px]`,
                  onPointerDown: (e) => m.startDrag(`protein`, e),
                  onKeyDown: (e) => x(`protein`, e),
                  children: [
                    (0, g.jsx)(`path`, {
                      d: `M ${a.proteinX - 31} 86 C ${a.proteinX - 47} 107 ${a.proteinX - 39} 167 ${a.proteinX - 28} 194 L ${a.proteinX - 10} 183 C ${a.proteinX - 16} 163 ${a.proteinX - 16} 117 ${a.proteinX - 10} 97 Z`,
                      fill: O,
                      stroke: k,
                      strokeWidth: 1.8,
                    }),
                    (0, g.jsx)(`path`, {
                      d: `M ${a.proteinX + 31} 86 C ${a.proteinX + 47} 107 ${a.proteinX + 39} 167 ${a.proteinX + 28} 194 L ${a.proteinX + 10} 183 C ${a.proteinX + 16} 163 ${a.proteinX + 16} 117 ${a.proteinX + 10} 97 Z`,
                      fill: O,
                      stroke: k,
                      strokeWidth: 1.8,
                    }),
                    (0, g.jsx)(`rect`, {
                      x: a.proteinX - 7,
                      y: 94,
                      width: 14,
                      height: 90,
                      rx: 7,
                      fill: M,
                    }),
                  ],
                }),
                (0, g.jsxs)(`g`, {
                  role: `slider`,
                  tabIndex: 0,
                  "aria-label": i.formatMessage(F.lipidAria),
                  "aria-valuemin": S,
                  "aria-valuemax": C,
                  "aria-valuenow": Math.round(a.lipidX),
                  "aria-valuetext": H(i, a.lipidX),
                  className: `cursor-grab focus-visible:outline-none [&:focus-visible_circle]:stroke-[var(--text-primary)] [&:focus-visible_circle]:stroke-[2px]`,
                  onPointerDown: (e) => m.startDrag(`lipid`, e),
                  onKeyDown: (e) => x(`lipid`, e),
                  children: [
                    (0, g.jsx)(U, { x: a.lipidX, top: !0, highlighted: !0 }),
                    (0, g.jsx)(`circle`, {
                      cx: a.lipidX,
                      cy: b,
                      r: 18,
                      fill: `transparent`,
                    }),
                  ],
                }),
              ],
            }),
            (0, g.jsxs)(`div`, {
              className: `text-token-text-secondary flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs`,
              children: [
                (0, g.jsx)(`span`, {
                  className: `font-semibold`,
                  children: i.formatMessage(F.cytoplasm),
                }),
                (0, g.jsx)(`span`, {
                  className: `text-right`,
                  children: i.formatMessage(F.headsAndCore),
                }),
              ],
            }),
            (0, g.jsxs)(`div`, {
              className: `text-token-text-secondary mt-3 grid grid-cols-2 items-start justify-items-center gap-x-4 gap-y-1 text-xs sm:flex sm:flex-wrap sm:justify-center sm:gap-x-5`,
              children: [
                (0, g.jsx)(G, { color: O, label: i.formatMessage(F.channel) }),
                (0, g.jsx)(G, { color: A, label: i.formatMessage(F.glyco) }),
                (0, g.jsx)(G, {
                  color: j,
                  label: i.formatMessage(F.cholesterol),
                }),
                (0, g.jsx)(G, {
                  color: O,
                  label: i.formatMessage(F.peripheral),
                }),
              ],
            }),
          ],
        });
      }),
      (q = ({ values: e }) => {
        let t = r(),
          n = V(e);
        return (0, g.jsx)(u, {
          children: (0, g.jsx)(l, {
            children: t.formatMessage(
              {
                id: `learningBlock.fluidMosaicMembrane.caption`,
                defaultMessage: `Lipid: {lipid} · channel: {protein} — the mosaic shifts sideways while the bilayer stays intact`,
              },
              { lipid: H(t, n.lipidX), protein: H(t, n.proteinX) },
            ),
          }),
        });
      }));
  }))();
}
J();
export { q as Caption, K as Visualization };
//# sourceMappingURL=visualization-6a6a549bfb4d.js.map
