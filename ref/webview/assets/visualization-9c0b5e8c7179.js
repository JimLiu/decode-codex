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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
import {
  a as _,
  i as v,
  n as y,
  o as b,
  r as x,
  t as S,
} from "./model-d908b4b52347.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      (C = i()),
      (w = f([
        { value: 0, label: `MHC I (endogenous)` },
        { value: 1, label: `MHC II (exogenous)` },
      ])),
      (T = {
        classI: `var(--learning-block-color-primary)`,
        classII: `var(--learning-block-color-secondary)`,
        peptide: `var(--learning-block-color-companion)`,
        activeSurface: `var(--learning-block-accent-surface)`,
        inactiveSurface: `var(--bg-secondary)`,
        surface: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        border: `var(--border-heavy)`,
      }),
      (E = (e, t) =>
        e === `MHC I (endogenous)`
          ? t.formatMessage({
              id: `learningBlock.mhcPresentation.controls.pathway.i`,
              defaultMessage: `MHC I (endogenous)`,
            })
          : t.formatMessage({
              id: `learningBlock.mhcPresentation.controls.pathway.ii`,
              defaultMessage: `MHC II (exogenous)`,
            })),
      (D = (e, t) =>
        [
          t.formatMessage({
            id: `learningBlock.mhcPresentation.stage.source`,
            defaultMessage: `Source or uptake`,
          }),
          t.formatMessage({
            id: `learningBlock.mhcPresentation.stage.processing`,
            defaultMessage: `Peptide processing`,
          }),
          t.formatMessage({
            id: `learningBlock.mhcPresentation.stage.loading`,
            defaultMessage: `MHC loading`,
          }),
          t.formatMessage({
            id: `learningBlock.mhcPresentation.stage.recognition`,
            defaultMessage: `Surface recognition`,
          }),
        ][e] ?? `Source or uptake`),
      (O = (e, t, n) =>
        e === `MHC I (endogenous)`
          ? [
              n.formatMessage({
                id: `learningBlock.mhcPresentation.caption.i.source`,
                defaultMessage: `A cytosolic self or viral protein enters the conventional class I route.`,
              }),
              n.formatMessage({
                id: `learningBlock.mhcPresentation.caption.i.processing`,
                defaultMessage: `The proteasome cleaves the protein into peptides.`,
              }),
              n.formatMessage({
                id: `learningBlock.mhcPresentation.caption.i.loading`,
                defaultMessage: `TAP moves a peptide into the ER to load MHC I.`,
              }),
              n.formatMessage({
                id: `learningBlock.mhcPresentation.caption.i.recognition`,
                defaultMessage: `A nucleated cell displays peptide-MHC I for CD8+ T-cell surveillance.`,
              }),
            ][t]
          : [
              n.formatMessage({
                id: `learningBlock.mhcPresentation.caption.ii.source`,
                defaultMessage: `A professional antigen-presenting cell takes up an extracellular protein.`,
              }),
              n.formatMessage({
                id: `learningBlock.mhcPresentation.caption.ii.processing`,
                defaultMessage: `Acidic endosomal enzymes cleave the protein into peptides.`,
              }),
              n.formatMessage({
                id: `learningBlock.mhcPresentation.caption.ii.loading`,
                defaultMessage: `HLA-DM helps exchange endosomal MHC II-CLIP for an antigen peptide.`,
              }),
              n.formatMessage({
                id: `learningBlock.mhcPresentation.caption.ii.recognition`,
                defaultMessage: `The professional APC displays peptide-MHC II for CD4+ T-cell recognition.`,
              }),
            ][t]),
      (k = (e, t, n, r) =>
        n
          ? e === `MHC I (endogenous)`
            ? [
                r.formatMessage({
                  id: `learningBlock.mhcPresentation.diagram.i.source`,
                  defaultMessage: `Cytosolic protein`,
                }),
                r.formatMessage({
                  id: `learningBlock.mhcPresentation.diagram.i.processing`,
                  defaultMessage: `Proteasome → peptides`,
                }),
                r.formatMessage({
                  id: `learningBlock.mhcPresentation.diagram.i.loading`,
                  defaultMessage: `TAP → ER · MHC I + peptide`,
                }),
                r.formatMessage({
                  id: `learningBlock.mhcPresentation.diagram.i.recognition`,
                  defaultMessage: `MHC I + peptide → CD8+`,
                }),
              ][t]
            : [
                r.formatMessage({
                  id: `learningBlock.mhcPresentation.diagram.ii.source`,
                  defaultMessage: `Outside protein → uptake`,
                }),
                r.formatMessage({
                  id: `learningBlock.mhcPresentation.diagram.ii.processing`,
                  defaultMessage: `Acidic endosome → peptides`,
                }),
                r.formatMessage({
                  id: `learningBlock.mhcPresentation.diagram.ii.loading`,
                  defaultMessage: `MHC II + Ii → CLIP ⇄ peptide · HLA-DM`,
                }),
                r.formatMessage({
                  id: `learningBlock.mhcPresentation.diagram.ii.recognition`,
                  defaultMessage: `MHC II + peptide → CD4+`,
                }),
              ][t]
          : e === `MHC I (endogenous)`
            ? r.formatMessage({
                id: `learningBlock.mhcPresentation.diagram.i.context`,
                defaultMessage: `Proteasome · TAP → ER · MHC I`,
              })
            : r.formatMessage({
                id: `learningBlock.mhcPresentation.diagram.ii.context`,
                defaultMessage: `Uptake · acidic endosome · MHC II`,
              })),
      (A = ({ x: e, y: t, color: n, cargo: r = `none` }) =>
        (0, C.jsxs)(`g`, {
          transform: `translate(${e} ${t})`,
          children: [
            (0, C.jsx)(`path`, {
              d: `M-11 9 L-11 -3 Q-11 -10 -5 -10 L0 -4 L5 -10 Q11 -10 11 -3 L11 9`,
              fill: `none`,
              stroke: n,
              strokeWidth: 2.5,
              strokeLinejoin: `round`,
            }),
            r === `none`
              ? null
              : (0, C.jsx)(`rect`, {
                  x: -7,
                  y: -3,
                  width: 14,
                  height: 3,
                  rx: 1.5,
                  fill: r === `peptide` ? T.peptide : T.border,
                }),
            r === `invariant`
              ? (0, C.jsx)(`path`, {
                  d: `M0 1 V12`,
                  stroke: T.border,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                })
              : null,
          ],
        })),
      (j = ({ from: e, to: t, color: n, strong: r }) =>
        (0, C.jsx)(`g`, {
          opacity: r ? 1 : 0.74,
          children: (0, C.jsx)(g, {
            anchor: e,
            toward: t,
            size: 1,
            color: n,
            strokeWidth: r ? 2.5 : 2,
          }),
        })),
      (M = ({ x: e, y: t, color: n }) =>
        (0, C.jsxs)(`g`, {
          transform: `translate(${e} ${t})`,
          children: [
            (0, C.jsx)(`circle`, {
              cx: 0,
              cy: 0,
              r: 13,
              fill: T.surface,
              stroke: n,
              strokeWidth: 2.5,
            }),
            (0, C.jsx)(`path`, {
              d: `M-7 1 Q-3 -7 1 1 T8 0`,
              fill: `none`,
              stroke: T.peptide,
              strokeWidth: 2,
              strokeLinecap: `round`,
            }),
          ],
        })),
      (N = ({ x: e, y: t }) =>
        (0, C.jsxs)(`g`, {
          transform: `translate(${e} ${t})`,
          children: [
            (0, C.jsx)(`rect`, {
              x: -13,
              y: -4,
              width: 9,
              height: 3,
              rx: 1.5,
              fill: T.peptide,
            }),
            (0, C.jsx)(`rect`, {
              x: -3,
              y: 2,
              width: 9,
              height: 3,
              rx: 1.5,
              fill: T.peptide,
            }),
            (0, C.jsx)(`rect`, {
              x: 7,
              y: -4,
              width: 9,
              height: 3,
              rx: 1.5,
              fill: T.peptide,
            }),
          ],
        })),
      (P = ({ x: e, y: t, color: n, active: r }) =>
        (0, C.jsxs)(`g`, {
          children: [
            (0, C.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: 18,
              fill: T.surface,
              stroke: n,
              strokeWidth: r ? 3.5 : 2.5,
            }),
            (0, C.jsx)(`path`, {
              d: `M${e - 17} ${t - 7} L${e - 25} ${t} L${e - 17} ${t + 7}`,
              fill: `none`,
              stroke: n,
              strokeWidth: 2.5,
              strokeLinejoin: `round`,
            }),
          ],
        })),
      (F = ({ pathway: e, active: t, endpoint: n, intl: r }) =>
        (0, C.jsxs)(`div`, {
          className: `flex min-h-5 items-start justify-between gap-3 text-xs ${t ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
          children: [
            (0, C.jsx)(`span`, { className: `min-w-0`, children: E(e, r) }),
            (0, C.jsx)(`span`, { className: `shrink-0`, children: n }),
          ],
        })),
      (I = ({ cue: e, active: t }) =>
        (0, C.jsx)(`div`, {
          className: `min-h-5 text-center text-xs leading-tight ${t ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
          children: e,
        })),
      (L = ({ active: e, stage: t }) => {
        let n = e ? t : y.max;
        return (0, C.jsxs)(`svg`, {
          viewBox: `0 0 520 106`,
          className: `h-[64px] w-full sm:h-[76px]`,
          "aria-hidden": `true`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, C.jsx)(`rect`, {
              x: 78,
              y: 6,
              width: 372,
              height: 94,
              rx: 16,
              fill: e ? T.activeSurface : T.inactiveSurface,
            }),
            (0, C.jsx)(`path`, {
              d: `M80 12 Q70 23 80 34 Q90 45 80 56 Q70 67 80 78 Q90 89 80 96`,
              fill: `none`,
              stroke: T.border,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            (0, C.jsx)(`path`, {
              d: `M450 12 Q460 23 450 34 Q440 45 450 56 Q460 67 450 78 Q440 89 450 96`,
              fill: `none`,
              stroke: T.border,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            (0, C.jsxs)(`g`, {
              opacity: e ? 1 : 0.84,
              children: [
                (0, C.jsx)(M, { x: 36, y: 67, color: T.classII }),
                (0, C.jsx)(j, {
                  from: { x: 53, y: 67 },
                  to: { x: 110, y: 67 },
                  color: T.classII,
                  strong: e,
                }),
                (0, C.jsx)(`circle`, {
                  cx: 130,
                  cy: 67,
                  r: 18,
                  fill: T.surface,
                  stroke: T.classII,
                  strokeWidth: e && t === 0 ? 3.5 : 2.5,
                }),
                (0, C.jsx)(`path`, {
                  d: `M122 68 Q126 59 131 68 T140 67`,
                  fill: `none`,
                  stroke: T.peptide,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                }),
                (0, C.jsx)(j, {
                  from: { x: 152, y: 67 },
                  to: { x: 206, y: 67 },
                  color: T.classII,
                  strong: n >= 1,
                }),
                (0, C.jsx)(`circle`, {
                  cx: 228,
                  cy: 67,
                  r: 20,
                  fill: T.surface,
                  stroke: T.classII,
                  strokeWidth: e && (t === 1 || t === 2) ? 3.5 : 2.5,
                  strokeDasharray: `5 3`,
                }),
                n >= 1 ? (0, C.jsx)(N, { x: 228, y: 67 }) : null,
                (0, C.jsx)(`path`, {
                  d: `M259 18 Q282 7 311 18 Q322 23 316 36 L307 43 H266 Q250 40 259 18 Z`,
                  fill: T.surface,
                  stroke: T.classII,
                  strokeWidth: 2.5,
                }),
                (0, C.jsx)(A, {
                  x: 286,
                  y: 27,
                  color: T.classII,
                  cargo: `invariant`,
                }),
                (0, C.jsx)(j, {
                  from: { x: 281, y: 45 },
                  to: { x: 246, y: 59 },
                  color: T.classII,
                  strong: n >= 2,
                }),
                n >= 2
                  ? (0, C.jsx)(A, {
                      x: 246,
                      y: 71,
                      color: T.classII,
                      cargo: `clip`,
                    })
                  : null,
                (0, C.jsx)(j, {
                  from: { x: 252, y: 67 },
                  to: { x: 322, y: 67 },
                  color: T.classII,
                  strong: n >= 2,
                }),
                (0, C.jsx)(`circle`, {
                  cx: 344,
                  cy: 67,
                  r: 18,
                  fill: T.surface,
                  stroke: T.classII,
                  strokeWidth: e && t === 2 ? 3.5 : 2.5,
                }),
                (0, C.jsx)(A, {
                  x: 344,
                  y: 67,
                  color: T.classII,
                  cargo: n >= 2 ? `peptide` : `none`,
                }),
                (0, C.jsx)(j, {
                  from: { x: 366, y: 67 },
                  to: { x: 430, y: 67 },
                  color: T.classII,
                  strong: n >= 3,
                }),
                (0, C.jsx)(A, {
                  x: 451,
                  y: 67,
                  color: T.classII,
                  cargo: n >= 3 ? `peptide` : `none`,
                }),
                (0, C.jsx)(`path`, {
                  d: `M463 67 H474`,
                  stroke: T.classII,
                  strokeWidth: 2.5,
                  strokeLinecap: `round`,
                }),
                (0, C.jsx)(P, {
                  x: 495,
                  y: 67,
                  color: T.classII,
                  active: e && t === 3,
                }),
              ],
            }),
          ],
        });
      }),
      (R = ({ active: e, stage: t }) => {
        let n = e ? t : y.max;
        return (0, C.jsxs)(`svg`, {
          viewBox: `0 0 520 106`,
          className: `h-[64px] w-full sm:h-[76px]`,
          "aria-hidden": `true`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, C.jsx)(`rect`, {
              x: 78,
              y: 6,
              width: 372,
              height: 94,
              rx: 16,
              fill: e ? T.activeSurface : T.inactiveSurface,
            }),
            (0, C.jsx)(`path`, {
              d: `M80 12 Q70 23 80 34 Q90 45 80 56 Q70 67 80 78 Q90 89 80 96`,
              fill: `none`,
              stroke: T.border,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            (0, C.jsx)(`path`, {
              d: `M450 12 Q460 23 450 34 Q440 45 450 56 Q460 67 450 78 Q440 89 450 96`,
              fill: `none`,
              stroke: T.border,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            (0, C.jsxs)(`g`, {
              opacity: e ? 1 : 0.84,
              children: [
                (0, C.jsx)(M, { x: 115, y: 67, color: T.classI }),
                (0, C.jsx)(j, {
                  from: { x: 132, y: 67 },
                  to: { x: 184, y: 67 },
                  color: T.classI,
                  strong: n >= 1,
                }),
                (0, C.jsxs)(`g`, {
                  transform: `translate(208 67) rotate(-10)`,
                  children: [
                    (0, C.jsx)(`rect`, {
                      x: -21,
                      y: -16,
                      width: 42,
                      height: 32,
                      rx: 11,
                      fill: T.surface,
                      stroke: T.classI,
                      strokeWidth: e && t === 1 ? 3.5 : 2.5,
                    }),
                    (0, C.jsx)(`path`, {
                      d: `M-11 -8 V8 M-4 -10 V10 M4 -10 V10 M11 -8 V8`,
                      stroke: T.classI,
                      strokeWidth: 2,
                      strokeLinecap: `round`,
                    }),
                  ],
                }),
                (0, C.jsx)(j, {
                  from: { x: 233, y: 67 },
                  to: { x: 268, y: 67 },
                  color: T.classI,
                  strong: n >= 1,
                }),
                n >= 1 ? (0, C.jsx)(N, { x: 281, y: 67 }) : null,
                (0, C.jsx)(`path`, {
                  d: `M315 22 Q335 13 355 23 L372 36 Q381 43 374 53 L373 86 Q372 97 360 99 L320 98 Q308 95 310 84 L314 70 L305 59 Q300 48 313 42 Z`,
                  fill: T.surface,
                  stroke: T.classI,
                  strokeWidth: e && t === 2 ? 3.5 : 2.5,
                }),
                (0, C.jsx)(`path`, {
                  d: `M309 59 H319 M309 67 H319`,
                  stroke: T.classI,
                  strokeWidth: 3.5,
                  strokeLinecap: `round`,
                }),
                (0, C.jsx)(j, {
                  from: { x: 292, y: 67 },
                  to: { x: 325, y: 67 },
                  color: T.classI,
                  strong: n >= 2,
                }),
                (0, C.jsx)(A, {
                  x: 345,
                  y: 67,
                  color: T.classI,
                  cargo: n >= 2 ? `peptide` : `none`,
                }),
                (0, C.jsx)(j, {
                  from: { x: 377, y: 67 },
                  to: { x: 430, y: 67 },
                  color: T.classI,
                  strong: n >= 3,
                }),
                (0, C.jsx)(A, {
                  x: 451,
                  y: 67,
                  color: T.classI,
                  cargo: n >= 3 ? `peptide` : `none`,
                }),
                (0, C.jsx)(`path`, {
                  d: `M463 67 H474`,
                  stroke: T.classI,
                  strokeWidth: 2.5,
                  strokeLinecap: `round`,
                }),
                (0, C.jsx)(P, {
                  x: 495,
                  y: 67,
                  color: T.classI,
                  active: e && t === 3,
                }),
              ],
            }),
          ],
        });
      }),
      (z = ({ classIActive: e, ariaLabel: t }) =>
        (0, C.jsx)(`div`, {
          role: `img`,
          "aria-label": t,
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
          children: (0, C.jsxs)(`svg`, {
            viewBox: `0 0 188 120`,
            className: `h-full w-full`,
            "aria-hidden": `true`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, C.jsx)(`rect`, {
                x: 24,
                y: 9,
                width: 132,
                height: 43,
                rx: 9,
                fill: e ? T.inactiveSurface : T.activeSurface,
              }),
              (0, C.jsx)(`rect`, {
                x: 24,
                y: 68,
                width: 132,
                height: 43,
                rx: 9,
                fill: e ? T.activeSurface : T.inactiveSurface,
              }),
              (0, C.jsx)(`path`, {
                d: `M25 12 Q19 20 25 28 Q31 36 25 44 M155 12 Q161 20 155 28 Q149 36 155 44 M25 71 Q19 79 25 87 Q31 95 25 103 M155 71 Q161 79 155 87 Q149 95 155 103`,
                fill: `none`,
                stroke: T.border,
                strokeWidth: 2.5,
                strokeLinecap: `round`,
              }),
              (0, C.jsxs)(`g`, {
                opacity: e ? 0.84 : 1,
                children: [
                  (0, C.jsx)(`circle`, {
                    cx: 12,
                    cy: 33,
                    r: 7,
                    fill: T.surface,
                    stroke: T.classII,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M21 33 H47 M61 33 H83 M99 33 H123 M139 33 H151`,
                    stroke: T.classII,
                    strokeWidth: 2.5,
                    strokeLinecap: `round`,
                  }),
                  (0, C.jsx)(`circle`, {
                    cx: 54,
                    cy: 33,
                    r: 7,
                    fill: T.surface,
                    stroke: T.classII,
                    strokeWidth: 2,
                    strokeDasharray: `3 2`,
                  }),
                  (0, C.jsx)(`circle`, {
                    cx: 91,
                    cy: 33,
                    r: 7,
                    fill: T.surface,
                    stroke: T.classII,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(A, {
                    x: 131,
                    y: 32,
                    color: T.classII,
                    cargo: `peptide`,
                  }),
                  (0, C.jsx)(`circle`, {
                    cx: 174,
                    cy: 33,
                    r: 8,
                    fill: T.surface,
                    stroke: T.classII,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M167 29 L161 33 L167 37`,
                    fill: `none`,
                    stroke: T.classII,
                    strokeWidth: 2,
                    strokeLinejoin: `round`,
                  }),
                ],
              }),
              (0, C.jsxs)(`g`, {
                opacity: e ? 1 : 0.84,
                children: [
                  (0, C.jsx)(`circle`, {
                    cx: 39,
                    cy: 92,
                    r: 7,
                    fill: T.surface,
                    stroke: T.classI,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M48 92 H66 M82 92 H102 M121 92 H151`,
                    stroke: T.classI,
                    strokeWidth: 2.5,
                    strokeLinecap: `round`,
                  }),
                  (0, C.jsx)(`rect`, {
                    x: 67,
                    y: 84,
                    width: 15,
                    height: 16,
                    rx: 6,
                    fill: T.surface,
                    stroke: T.classI,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(A, {
                    x: 112,
                    y: 91,
                    color: T.classI,
                    cargo: `peptide`,
                  }),
                  (0, C.jsx)(A, {
                    x: 151,
                    y: 91,
                    color: T.classI,
                    cargo: `peptide`,
                  }),
                  (0, C.jsx)(`circle`, {
                    cx: 174,
                    cy: 92,
                    r: 8,
                    fill: T.surface,
                    stroke: T.classI,
                    strokeWidth: 2,
                  }),
                  (0, C.jsx)(`path`, {
                    d: `M167 88 L161 92 L167 96`,
                    fill: `none`,
                    stroke: T.classI,
                    strokeWidth: 2,
                    strokeLinejoin: `round`,
                  }),
                ],
              }),
            ],
          }),
        })),
      (B = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { initial_pathway: i, stage: a } = b(e),
          o = i === `MHC I (endogenous)`,
          s = E(i, n),
          c = n.formatMessage(
            {
              id: `learningBlock.mhcPresentation.visualization.aria`,
              defaultMessage: `{pathway}, {stage}. Extracellular protein crosses into an acidic endosome, loads MHC II, and reaches CD4+ T cells. Cytosolic protein passes through the proteasome and TAP into the ER, loads MHC I, and reaches CD8+ T cells.`,
            },
            { pathway: s, stage: D(a, n) },
          );
        return t === `thumbnail`
          ? (0, C.jsx)(z, { classIActive: o, ariaLabel: c })
          : (0, C.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary mx-auto flex w-full max-w-[760px] items-center justify-center px-6 pb-6`,
              children: (0, C.jsxs)(`div`, {
                className: `flex min-h-0 w-full flex-col gap-1`,
                children: [
                  (0, C.jsx)(F, {
                    pathway: `MHC II (exogenous)`,
                    active: !o,
                    endpoint: n.formatMessage({
                      id: `learningBlock.mhcPresentation.diagram.cd4`,
                      defaultMessage: `CD4+ T cell`,
                    }),
                    intl: n,
                  }),
                  (0, C.jsx)(L, { active: !o, stage: a }),
                  (0, C.jsx)(I, {
                    cue: k(`MHC II (exogenous)`, a, !o, n),
                    active: !o,
                  }),
                  (0, C.jsx)(F, {
                    pathway: `MHC I (endogenous)`,
                    active: o,
                    endpoint: n.formatMessage({
                      id: `learningBlock.mhcPresentation.diagram.cd8`,
                      defaultMessage: `CD8+ T cell`,
                    }),
                    intl: n,
                  }),
                  (0, C.jsx)(R, { active: o, stage: a }),
                  (0, C.jsx)(I, {
                    cue: k(`MHC I (endogenous)`, a, o, n),
                    active: o,
                  }),
                ],
              }),
            });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = b(e),
          s = [E(`MHC I (endogenous)`, i), E(`MHC II (exogenous)`, i)];
        return (0, C.jsx)(l, {
          screenReaderContent: (0, C.jsx)(t, {
            id: `learningBlock.mhcPresentation.controls.instructions`,
            defaultMessage: `Select an antigen-presentation pathway, then step through its four processing stages.`,
          }),
          children: (0, C.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.mhcPresentation.controls.pathway.aria`,
                  defaultMessage: `Antigen-presentation pathway`,
                }),
                min: S.min,
                max: S.max,
                step: S.step,
                value: v(o.initial_pathway),
                options: w.map((e, t) => ({ ...e, label: s[t] ?? e.label })),
                onChange: (e) => {
                  n(
                    (t) => b({ ...t, initial_pathway: x(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.mhcPresentation.controls.stage.aria`,
                  defaultMessage: `Antigen-processing stage`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.mhcPresentation.controls.stage.value`,
                    defaultMessage: `Stage {stage} of {total}: {name}`,
                  },
                  { stage: o.stage + 1, total: y.max + 1, name: D(o.stage, i) },
                ),
                min: y.min,
                max: y.max,
                step: y.step,
                sliderStyle: `stepped`,
                value: o.stage,
                onChange: (e) => {
                  n(
                    (t) => b({ ...t, stage: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        "use forget";
        let t = r(),
          { initial_pathway: n, stage: i } = b(e);
        return (0, C.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(c, { variant: `title`, children: D(i, t) }),
            (0, C.jsx)(c, { children: O(n, i, t) }),
          ],
        });
      }));
  }))();
}
U();
export {
  H as MhcPresentationCaption,
  V as MhcPresentationControls,
  B as MhcPresentationVisualization,
};
//# sourceMappingURL=visualization-9c0b5e8c7179.js.map
