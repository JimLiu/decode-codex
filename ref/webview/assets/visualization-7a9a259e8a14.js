import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { o as g, u as _ } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
import {
  a as b,
  i as x,
  n as S,
  o as C,
  r as w,
  s as T,
  t as E,
} from "./model-e7c8cc43e8df.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      _(),
      v(),
      x(),
      (D = a()),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-accent)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--text-tertiary)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = p([
        { value: 0, label: `Gs` },
        { value: 1, label: `Gi` },
        { value: 2, label: `Gq` },
      ])),
      (F = (e, t) => {
        let n = [
          t.formatMessage({
            id: `learningBlock.gpcrSignaling.stage.resting`,
            defaultMessage: `Resting`,
          }),
          t.formatMessage({
            id: `learningBlock.gpcrSignaling.stage.exchange`,
            defaultMessage: `Ligand and exchange`,
          }),
          t.formatMessage({
            id: `learningBlock.gpcrSignaling.stage.effector`,
            defaultMessage: `Effector signaling`,
          }),
          t.formatMessage({
            id: `learningBlock.gpcrSignaling.stage.reset`,
            defaultMessage: `Reset`,
          }),
        ];
        return n[e] ?? n[S.defaultValue];
      }),
      (I = (e, t, n) =>
        t === 0
          ? n.formatMessage({
              id: `learningBlock.gpcrSignaling.caption.resting`,
              defaultMessage: `G-alpha-GDP and G-beta-gamma form an inactive heterotrimer below the unbound receptor.`,
            })
          : t === 1
            ? n.formatMessage({
                id: `learningBlock.gpcrSignaling.caption.exchange`,
                defaultMessage: `Ligand activates the receptor; GDP leaves G-alpha and cytosolic GTP binds.`,
              })
            : t === 3
              ? n.formatMessage({
                  id: `learningBlock.gpcrSignaling.caption.reset`,
                  defaultMessage: `G-alpha hydrolyzes GTP, returns to GDP, and rejoins G-beta-gamma; its transient signal ends.`,
                })
              : e === `Gq`
                ? n.formatMessage({
                    id: `learningBlock.gpcrSignaling.caption.gq`,
                    defaultMessage: `G-alpha-q activates PLC-beta; PIP2 splits into DAG and IP3, which releases stored calcium.`,
                  })
                : e === `Gi`
                  ? n.formatMessage({
                      id: `learningBlock.gpcrSignaling.caption.gi`,
                      defaultMessage: `G-alpha-i inhibits adenylyl cyclase, lowering the intracellular cAMP signal.`,
                    })
                  : n.formatMessage({
                      id: `learningBlock.gpcrSignaling.caption.gs`,
                      defaultMessage: `G-alpha-s stimulates adenylyl cyclase, raising the intracellular cAMP signal.`,
                    })),
      (L = (e, t) =>
        e.stage === 0
          ? t.formatMessage(
              {
                id: `learningBlock.gpcrSignaling.visual.aria.resting`,
                defaultMessage: `Resting {pathway} pathway. The extracellular ligand is unbound, the seven-pass GPCR spans the membrane, and inactive G-alpha-GDP is associated with G-beta-gamma below it.`,
              },
              { pathway: e.pathway },
            )
          : e.stage === 1
            ? t.formatMessage(
                {
                  id: `learningBlock.gpcrSignaling.visual.aria.exchange`,
                  defaultMessage: `Ligand and exchange, {pathway} pathway. Extracellular ligand activates the seven-pass GPCR; GDP leaves G-alpha and cytosolic GTP binds while G-beta-gamma remains associated.`,
                },
                { pathway: e.pathway },
              )
            : e.stage === 3
              ? t.formatMessage(
                  {
                    id: `learningBlock.gpcrSignaling.visual.aria.reset`,
                    defaultMessage: `Reset, {pathway} pathway. Ligand remains bound while G-alpha hydrolyzes GTP to GDP, stops effector signaling, and reassociates with G-beta-gamma.`,
                  },
                  { pathway: e.pathway },
                )
              : e.outcome === `ip3-and-dag`
                ? t.formatMessage({
                    id: `learningBlock.gpcrSignaling.visual.aria.gq`,
                    defaultMessage: `Effector signaling, Gq pathway. Ligand-bound GPCR produces G-alpha-GTP and separated G-beta-gamma. G-alpha-q activates cytoplasmic PLC-beta at the inner membrane; PIP2 splits into membrane DAG and IP3, and IP3 releases calcium from an intracellular store. G-beta-gamma can also signal.`,
                  })
                : e.outcome === `camp-decreases`
                  ? t.formatMessage({
                      id: `learningBlock.gpcrSignaling.visual.aria.gi`,
                      defaultMessage: `Effector signaling, Gi pathway. Ligand-bound GPCR produces G-alpha-GTP and separated G-beta-gamma. G-alpha-i inhibits membrane adenylyl cyclase, decreasing cAMP. G-beta-gamma can also signal.`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.gpcrSignaling.visual.aria.gs`,
                      defaultMessage: `Effector signaling, Gs pathway. Ligand-bound GPCR produces G-alpha-GTP and separated G-beta-gamma. G-alpha-s stimulates membrane adenylyl cyclase, increasing cAMP. G-beta-gamma can also signal.`,
                    })),
      (R = ({ children: e, left: t, top: n, secondary: r = !1 }) =>
        (0, D.jsx)(g, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: r
            ? `text-token-text-secondary`
            : `text-token-text-primary`,
          fill: N,
          paddingX: 5,
          pointerHeight: 0,
          pointerSide: `top`,
          pointerWidth: 0,
          style: { left: t, top: n },
          children: e,
        })),
      (z = ({ state: e, ariaLabel: t }) => {
        let n = e.separated ? 75 : 48,
          r = e.separated ? 30 : 59;
        return (0, D.jsx)(`div`, {
          role: `img`,
          "aria-label": t,
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
          children: (0, D.jsxs)(`svg`, {
            "aria-hidden": !0,
            className: `h-full w-full`,
            viewBox: `0 0 120 108`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, D.jsx)(`rect`, {
                x: `5`,
                y: `31`,
                width: `110`,
                height: `23`,
                rx: `11.5`,
                fill: A,
                opacity: `0.16`,
              }),
              (0, D.jsx)(y, {
                path: `M 8 35 H 112`,
                color: A,
                strokeWidth: 2,
                opacity: 0.62,
              }),
              (0, D.jsx)(y, {
                path: `M 8 50 H 112`,
                color: A,
                strokeWidth: 2,
                opacity: 0.62,
              }),
              Array.from({ length: 7 }, (t, n) =>
                (0, D.jsx)(
                  `rect`,
                  {
                    x: 28 + n * 4,
                    y: 24 + (n % 2) * 2,
                    width: `3`,
                    height: 36 - (n % 2) * 4,
                    rx: `1.5`,
                    fill: e.ligandBound ? O : M,
                  },
                  n,
                ),
              ),
              (0, D.jsx)(`polygon`, {
                points: `41,10 48,14 48,21 41,25 34,21 34,14`,
                fill: e.ligandBound ? k : N,
                stroke: k,
                strokeWidth: `2`,
                transform: e.ligandBound
                  ? `translate(0,4)`
                  : `translate(-16,0)`,
              }),
              e.effector === `plc-beta`
                ? (0, D.jsx)(`rect`, {
                    x: `77`,
                    y: `50`,
                    width: `25`,
                    height: `18`,
                    rx: `9`,
                    fill: e.signaling ? j : N,
                    stroke: e.signaling ? j : M,
                    strokeWidth: `2`,
                  })
                : (0, D.jsx)(`rect`, {
                    x: `82`,
                    y: `25`,
                    width: `20`,
                    height: `36`,
                    rx: `9`,
                    fill: e.signaling && e.pathway === `Gs` ? j : N,
                    stroke: e.signaling && e.pathway === `Gs` ? j : M,
                    strokeWidth: `2`,
                  }),
              (0, D.jsx)(`circle`, {
                cx: n,
                cy: `69`,
                r: `11`,
                fill: e.exchanged ? O : N,
                stroke: e.exchanged ? O : M,
                strokeWidth: `2`,
              }),
              (0, D.jsx)(`circle`, { cx: r, cy: `67`, r: `7`, fill: A }),
              (0, D.jsx)(`circle`, { cx: r + 8, cy: `74`, r: `5`, fill: j }),
              e.signaling
                ? (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsx)(y, {
                        path: `M 84 75 Q 95 74 99 67`,
                        endTangent: {
                          from: { x: 96, y: 71 },
                          to: { x: 99, y: 67 },
                        },
                        variant: `roundedArrowAccent`,
                        color: k,
                        strokeWidth: 2.5,
                      }),
                      (0, D.jsx)(`circle`, {
                        cx: `91`,
                        cy: `86`,
                        r: `3`,
                        fill: k,
                      }),
                      (0, D.jsx)(`circle`, {
                        cx: `101`,
                        cy: `84`,
                        r: `3`,
                        fill: e.pathway === `Gi` ? N : k,
                        stroke: k,
                        strokeWidth: `1.5`,
                      }),
                      e.pathway === `Gi`
                        ? null
                        : (0, D.jsx)(`circle`, {
                            cx: `97`,
                            cy: `94`,
                            r: `3`,
                            fill: k,
                          }),
                    ],
                  })
                : null,
              e.resetting
                ? (0, D.jsx)(y, {
                    path: `M 69 84 Q 84 102 35 99 Q 16 97 23 76`,
                    endTangent: {
                      from: { x: 20, y: 84 },
                      to: { x: 23, y: 76 },
                    },
                    variant: `roundedArrowAccent`,
                    color: k,
                    strokeWidth: 2.5,
                  })
                : null,
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: r = `standard` }) => {
        let a = i(),
          o = w(e),
          s = L(o, a);
        if (r === `thumbnail`) return (0, D.jsx)(z, { state: o, ariaLabel: s });
        let c = o.effector === `plc-beta`,
          l = o.outcome === `camp-decreases`,
          u = o.separated ? 227 : 134,
          d = o.separated ? 73 : 159,
          f = a.formatMessage(
            t(
              c
                ? {
                    id: `learningBlock.gpcrSignaling.visual.effector.plc`,
                    defaultMessage: `PLC-beta`,
                  }
                : {
                    id: `learningBlock.gpcrSignaling.visual.effector.ac`,
                    defaultMessage: `Adenylyl cyclase`,
                  },
            ),
          ),
          p = a.formatMessage(
            o.exchanged
              ? t({
                  id: `learningBlock.gpcrSignaling.visual.alpha.gtp`,
                  defaultMessage: `G-alpha-GTP`,
                })
              : t({
                  id: `learningBlock.gpcrSignaling.visual.alpha.gdp`,
                  defaultMessage: `G-alpha-GDP`,
                }),
          );
        return (0, D.jsx)(`div`, {
          role: `img`,
          "aria-label": s,
          className: `text-token-text-primary mx-auto flex h-[286px] w-full items-center justify-center px-6 pb-6`,
          style: { height: 286 },
          children: (0, D.jsxs)(`div`, {
            className: `relative mx-auto aspect-[21/13] w-full max-w-[450px]`,
            style: { aspectRatio: `21 / 13`, maxWidth: 450 },
            children: [
              (0, D.jsx)(`span`, {
                className: `text-token-text-secondary absolute top-0 left-0 z-10 text-xs font-semibold`,
                children: (0, D.jsx)(n, {
                  id: `learningBlock.gpcrSignaling.visual.extracellular`,
                  defaultMessage: `Extracellular`,
                }),
              }),
              (0, D.jsx)(`span`, {
                className: `text-token-text-secondary absolute bottom-0 left-0 z-10 text-xs font-semibold`,
                children: (0, D.jsx)(n, {
                  id: `learningBlock.gpcrSignaling.visual.intracellular`,
                  defaultMessage: `Intracellular`,
                }),
              }),
              (0, D.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `absolute inset-0 h-full w-full`,
                viewBox: `0 0 420 260`,
                preserveAspectRatio: `xMidYMid meet`,
                children: [
                  (0, D.jsx)(`rect`, {
                    x: `8`,
                    y: `67`,
                    width: `404`,
                    height: `47`,
                    rx: `23.5`,
                    fill: A,
                    opacity: `0.14`,
                  }),
                  (0, D.jsx)(y, {
                    path: `M 16 74 H 404`,
                    color: A,
                    strokeWidth: 2.5,
                    opacity: 0.56,
                  }),
                  (0, D.jsx)(y, {
                    path: `M 16 107 H 404`,
                    color: A,
                    strokeWidth: 2.5,
                    opacity: 0.56,
                  }),
                  Array.from({ length: 16 }, (e, t) =>
                    (0, D.jsxs)(
                      `g`,
                      {
                        opacity: `0.54`,
                        children: [
                          (0, D.jsx)(`circle`, {
                            cx: 25 + t * 25,
                            cy: `82`,
                            r: `2.5`,
                            fill: A,
                          }),
                          (0, D.jsx)(`circle`, {
                            cx: 25 + t * 25,
                            cy: `99`,
                            r: `2.5`,
                            fill: A,
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                  Array.from({ length: 7 }, (e, t) =>
                    (0, D.jsx)(
                      `rect`,
                      {
                        x: 78 + t * 13,
                        y: 58 + (t % 2) * 4,
                        width: `9`,
                        height: 65 - (t % 2) * 7,
                        rx: `4.5`,
                        fill: o.ligandBound ? O : M,
                        opacity: o.ligandBound ? 0.94 : 0.74,
                      },
                      t,
                    ),
                  ),
                  (0, D.jsx)(y, {
                    path: `M 82 60 Q 101 36 118 57 Q 137 37 158 63`,
                    color: o.ligandBound ? O : M,
                    strokeWidth: 3.5,
                    opacity: o.ligandBound ? 0.94 : 0.74,
                  }),
                  (0, D.jsx)(`polygon`, {
                    points: `119,20 131,27 131,40 119,47 107,40 107,27`,
                    fill: o.ligandBound ? k : N,
                    stroke: k,
                    strokeWidth: `3`,
                    transform: o.ligandBound
                      ? `translate(0,7)`
                      : `translate(-47,0)`,
                  }),
                  o.stage === 1
                    ? (0, D.jsx)(y, {
                        path: `M 119 47 V 65`,
                        endTangent: {
                          from: { x: 119, y: 57 },
                          to: { x: 119, y: 65 },
                        },
                        variant: `roundedArrowAccent`,
                        color: k,
                        strokeWidth: 3,
                      })
                    : null,
                  c
                    ? (0, D.jsxs)(D.Fragment, {
                        children: [
                          (0, D.jsx)(`rect`, {
                            x: `291`,
                            y: `111`,
                            width: `79`,
                            height: `48`,
                            rx: `22`,
                            fill: o.signaling ? j : N,
                            stroke: o.signaling ? j : M,
                            strokeWidth: `3`,
                            opacity: o.signaling ? 0.92 : 0.68,
                          }),
                          (0, D.jsx)(`circle`, {
                            cx: `388`,
                            cy: `108`,
                            r: `7`,
                            fill: o.signaling ? k : M,
                            opacity: o.signaling ? 0.94 : 0.58,
                          }),
                          (0, D.jsx)(y, {
                            path: `M 383 112 L 379 122 M 392 112 L 396 122`,
                            color: o.signaling ? k : M,
                            strokeWidth: 2.5,
                            opacity: o.signaling ? 0.94 : 0.58,
                          }),
                        ],
                      })
                    : (0, D.jsx)(`rect`, {
                        x: `303`,
                        y: `56`,
                        width: `60`,
                        height: `73`,
                        rx: `20`,
                        fill: o.signaling && !l ? j : N,
                        stroke: o.signaling && !l ? j : M,
                        strokeWidth: `3`,
                        opacity: o.signaling && !l ? 0.94 : 0.76,
                      }),
                  (0, D.jsx)(`circle`, {
                    cx: u,
                    cy: `151`,
                    r: `25`,
                    fill: o.exchanged ? O : N,
                    stroke: o.exchanged ? O : M,
                    strokeWidth: `3`,
                  }),
                  (0, D.jsx)(`circle`, {
                    cx: d,
                    cy: `144`,
                    r: `16`,
                    fill: A,
                    opacity: o.separated ? 0.94 : 0.78,
                  }),
                  (0, D.jsx)(`circle`, {
                    cx: d + 18,
                    cy: `157`,
                    r: `12`,
                    fill: j,
                    opacity: o.separated ? 0.94 : 0.78,
                  }),
                  o.stage === 1
                    ? (0, D.jsxs)(D.Fragment, {
                        children: [
                          (0, D.jsx)(`circle`, {
                            cx: `51`,
                            cy: `172`,
                            r: `6`,
                            fill: N,
                            stroke: M,
                            strokeWidth: `2.5`,
                          }),
                          (0, D.jsx)(y, {
                            path: `M 104 165 Q 83 182 58 172`,
                            endTangent: {
                              from: { x: 70, y: 177 },
                              to: { x: 58, y: 172 },
                            },
                            variant: `roundedArrowAccent`,
                            color: M,
                            strokeWidth: 3,
                          }),
                          (0, D.jsx)(`circle`, {
                            cx: `220`,
                            cy: `187`,
                            r: `6`,
                            fill: k,
                          }),
                          (0, D.jsx)(y, {
                            path: `M 212 187 Q 178 195 153 174`,
                            endTangent: {
                              from: { x: 165, y: 184 },
                              to: { x: 153, y: 174 },
                            },
                            variant: `roundedArrowAccent`,
                            color: k,
                            strokeWidth: 3,
                          }),
                        ],
                      })
                    : null,
                  o.signaling
                    ? (0, D.jsxs)(D.Fragment, {
                        children: [
                          l
                            ? (0, D.jsxs)(D.Fragment, {
                                children: [
                                  (0, D.jsx)(y, {
                                    path: `M 254 149 Q 281 144 301 131`,
                                    color: A,
                                    strokeWidth: 4,
                                  }),
                                  (0, D.jsx)(y, {
                                    path: `M 297 122 L 306 139`,
                                    color: A,
                                    strokeWidth: 4,
                                  }),
                                ],
                              })
                            : (0, D.jsx)(y, {
                                path: c
                                  ? `M 253 148 Q 273 142 287 137`
                                  : `M 254 146 Q 282 133 300 119`,
                                endTangent: c
                                  ? {
                                      from: { x: 276, y: 140 },
                                      to: { x: 287, y: 137 },
                                    }
                                  : {
                                      from: { x: 288, y: 128 },
                                      to: { x: 300, y: 119 },
                                    },
                                variant: `roundedArrowAccent`,
                                color: k,
                                strokeWidth: 4,
                              }),
                          (0, D.jsx)(`rect`, {
                            x: `10`,
                            y: `143`,
                            width: `29`,
                            height: `31`,
                            rx: `11`,
                            fill: N,
                            stroke: A,
                            strokeWidth: `2.5`,
                          }),
                          (0, D.jsx)(y, {
                            path: `M 58 159 Q 48 163 42 161`,
                            endTangent: {
                              from: { x: 48, y: 162 },
                              to: { x: 42, y: 161 },
                            },
                            variant: `roundedArrowAccent`,
                            color: A,
                            strokeWidth: 3,
                          }),
                          c
                            ? (0, D.jsxs)(D.Fragment, {
                                children: [
                                  (0, D.jsx)(y, {
                                    path: `M 326 164 Q 337 180 347 190`,
                                    endTangent: {
                                      from: { x: 340, y: 180 },
                                      to: { x: 347, y: 190 },
                                    },
                                    variant: `roundedArrowAccent`,
                                    color: k,
                                    strokeWidth: 3.5,
                                  }),
                                  (0, D.jsx)(`circle`, {
                                    cx: `355`,
                                    cy: `191`,
                                    r: `8`,
                                    fill: k,
                                  }),
                                  (0, D.jsx)(`circle`, {
                                    cx: `367`,
                                    cy: `187`,
                                    r: `3`,
                                    fill: k,
                                  }),
                                  (0, D.jsx)(`circle`, {
                                    cx: `365`,
                                    cy: `198`,
                                    r: `3`,
                                    fill: k,
                                  }),
                                  (0, D.jsx)(`rect`, {
                                    x: `287`,
                                    y: `210`,
                                    width: `86`,
                                    height: `26`,
                                    rx: `13`,
                                    fill: N,
                                    stroke: j,
                                    strokeWidth: `3`,
                                  }),
                                  (0, D.jsx)(y, {
                                    path: `M 302 218 H 358`,
                                    color: j,
                                    strokeWidth: 2.5,
                                    opacity: 0.7,
                                  }),
                                  (0, D.jsx)(`circle`, {
                                    cx: `280`,
                                    cy: `215`,
                                    r: `4`,
                                    fill: O,
                                  }),
                                  (0, D.jsx)(`circle`, {
                                    cx: `277`,
                                    cy: `228`,
                                    r: `4`,
                                    fill: O,
                                  }),
                                  (0, D.jsx)(`circle`, {
                                    cx: `383`,
                                    cy: `224`,
                                    r: `4`,
                                    fill: O,
                                  }),
                                  (0, D.jsx)(`circle`, {
                                    cx: `390`,
                                    cy: `213`,
                                    r: `4`,
                                    fill: O,
                                  }),
                                ],
                              })
                            : (0, D.jsxs)(D.Fragment, {
                                children: [
                                  (0, D.jsx)(y, {
                                    path: `M 333 137 V 167`,
                                    endTangent: {
                                      from: { x: 333, y: 156 },
                                      to: { x: 333, y: 167 },
                                    },
                                    variant: `roundedArrowAccent`,
                                    color: l ? A : k,
                                    strokeWidth: 3.5,
                                  }),
                                  (l
                                    ? [314, 350]
                                    : [300, 319, 338, 357, 310, 347]
                                  ).map((e, t) =>
                                    (0, D.jsx)(
                                      `circle`,
                                      {
                                        cx: e,
                                        cy: 184 + (t % 2) * 15,
                                        r: `5`,
                                        fill: l ? A : k,
                                        opacity: l ? 0.82 : 0.95,
                                      },
                                      e,
                                    ),
                                  ),
                                ],
                              }),
                        ],
                      })
                    : null,
                  o.resetting
                    ? (0, D.jsxs)(D.Fragment, {
                        children: [
                          (0, D.jsx)(y, {
                            path: `M 170 173 Q 257 222 106 232 Q 30 234 45 184`,
                            endTangent: {
                              from: { x: 39, y: 196 },
                              to: { x: 45, y: 184 },
                            },
                            variant: `roundedArrowAccent`,
                            color: k,
                            strokeWidth: 4,
                          }),
                          (0, D.jsx)(`circle`, {
                            cx: `215`,
                            cy: `213`,
                            r: `4.5`,
                            fill: k,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
              (0, D.jsx)(R, {
                left: o.ligandBound ? `28.5%` : `17%`,
                top: `14%`,
                secondary: !0,
                children: a.formatMessage({
                  id: `learningBlock.gpcrSignaling.visual.ligand`,
                  defaultMessage: `Ligand`,
                }),
              }),
              (0, D.jsx)(R, {
                left: `79%`,
                top: c ? `37%` : `17%`,
                children: f,
              }),
              (0, D.jsx)(R, {
                left: `29%`,
                top: `48%`,
                secondary: !0,
                children: a.formatMessage({
                  id: `learningBlock.gpcrSignaling.visual.receptor`,
                  defaultMessage: `7-pass GPCR`,
                }),
              }),
              (0, D.jsx)(R, {
                left: `${(u / 420) * 100}%`,
                top: `69%`,
                children: p,
              }),
              o.stage === 0 || o.signaling
                ? (0, D.jsx)(R, {
                    left: `${((d + 8) / 420) * 100}%`,
                    top: `79%`,
                    secondary: !0,
                    children: a.formatMessage({
                      id: `learningBlock.gpcrSignaling.visual.betaGamma`,
                      defaultMessage: `G-beta-gamma`,
                    }),
                  })
                : null,
              o.stage === 1
                ? (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsx)(R, {
                        left: `13%`,
                        top: `84%`,
                        secondary: !0,
                        children: a.formatMessage({
                          id: `learningBlock.gpcrSignaling.visual.gdpOut`,
                          defaultMessage: `GDP out`,
                        }),
                      }),
                      (0, D.jsx)(R, {
                        left: `61%`,
                        top: `84%`,
                        children: a.formatMessage({
                          id: `learningBlock.gpcrSignaling.visual.gtpIn`,
                          defaultMessage: `GTP in`,
                        }),
                      }),
                    ],
                  })
                : null,
              o.signaling && !c
                ? (0, D.jsx)(R, {
                    left: `79%`,
                    top: `83%`,
                    children: a.formatMessage(
                      t(
                        l
                          ? {
                              id: `learningBlock.gpcrSignaling.visual.outcome.gi`,
                              defaultMessage: `cAMP decreases`,
                            }
                          : {
                              id: `learningBlock.gpcrSignaling.visual.outcome.gs`,
                              defaultMessage: `cAMP increases`,
                            },
                      ),
                    ),
                  })
                : null,
              o.signaling && c
                ? (0, D.jsxs)(D.Fragment, {
                    children: [
                      (0, D.jsx)(R, {
                        left: `91%`,
                        top: `52%`,
                        secondary: !0,
                        children: a.formatMessage({
                          id: `learningBlock.gpcrSignaling.visual.outcome.dag`,
                          defaultMessage: `PIP2 to DAG`,
                        }),
                      }),
                      (0, D.jsx)(R, {
                        left: `78%`,
                        top: `81%`,
                        children: a.formatMessage({
                          id: `learningBlock.gpcrSignaling.visual.outcome.ip3`,
                          defaultMessage: `IP3 to Ca2+`,
                        }),
                      }),
                    ],
                  })
                : null,
              o.resetting
                ? (0, D.jsx)(R, {
                    left: `65%`,
                    top: `84%`,
                    children: a.formatMessage({
                      id: `learningBlock.gpcrSignaling.visual.hydrolysis`,
                      defaultMessage: `GTP to GDP + Pi`,
                    }),
                  })
                : null,
            ],
          }),
        });
      }),
      (V = ({ values: e, setValues: t }) => {
        let r = i(),
          a = T(e);
        return (0, D.jsx)(u, {
          screenReaderContent: (0, D.jsx)(n, {
            id: `learningBlock.gpcrSignaling.controls.help`,
            defaultMessage: `Choose a G-protein pathway and move through the four GPCR signaling stages.`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.gpcrSignaling.controls.pathway`,
                  defaultMessage: `G-protein pathway`,
                }),
                min: E.min,
                max: E.max,
                step: E.step,
                value: C(a.pathway),
                options: P,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, pathway: b(e) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.gpcrSignaling.controls.stage`,
                  defaultMessage: `GPCR signaling stage`,
                }),
                ariaValueText: F(a.stage, r),
                min: S.min,
                max: S.max,
                step: S.step,
                value: a.stage,
                sliderStyle: `stepped`,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, stage: Math.round(e) }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        let t = i(),
          n = T(e);
        return (0, D.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, D.jsx)(l, { variant: `title`, children: F(n.stage, t) }),
            (0, D.jsx)(l, { children: I(n.pathway, n.stage, t) }),
          ],
        });
      }));
  }))();
}
U();
export {
  H as GpcrSignalingCaption,
  V as GpcrSignalingControls,
  B as GpcrSignalingVisualization,
};
//# sourceMappingURL=visualization-7a9a259e8a14.js.map
