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
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as _,
  n as v,
  t as y,
} from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as b, t as x } from "./learning-block-path-6cee608f096f.js";
import { n as S, t as C } from "./escape-latex-text-77b4ee5f398b.js";
var w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    ((w = [
      {
        carbonLabel: `C*`,
        nucleophileLabel: `Nu−`,
        leavingGroupLabel: `X`,
        nucleophileBond: `absent`,
        leavingGroupBond: `formed`,
        geometry: `tetrahedral`,
        markerX: 0.15,
      },
      {
        carbonLabel: `C*`,
        nucleophileLabel: `Nuδ−`,
        leavingGroupLabel: `Xδ−`,
        nucleophileBond: `partial`,
        leavingGroupBond: `partial`,
        geometry: `inverting`,
        markerX: 1.8,
      },
      {
        carbonLabel: `C*`,
        nucleophileLabel: `Nu`,
        leavingGroupLabel: `X−`,
        nucleophileBond: `formed`,
        leavingGroupBond: `absent`,
        geometry: `inverted`,
        markerX: 2.75,
      },
      {
        carbonLabel: `C*`,
        nucleophileLabel: `Nu`,
        leavingGroupLabel: `X−`,
        nucleophileBond: `formed`,
        leavingGroupBond: `absent`,
        geometry: `inverted`,
        markerX: 3.85,
      },
    ]),
      (T = [
        {
          carbonLabel: `C*`,
          nucleophileLabel: `Nu−`,
          leavingGroupLabel: `X`,
          nucleophileBond: `absent`,
          leavingGroupBond: `formed`,
          geometry: `tetrahedral`,
          markerX: 0.15,
        },
        {
          carbonLabel: `Cδ+`,
          nucleophileLabel: `Nu−`,
          leavingGroupLabel: `Xδ−`,
          nucleophileBond: `absent`,
          leavingGroupBond: `partial`,
          geometry: `tetrahedral`,
          markerX: 1.15,
        },
        {
          carbonLabel: `C+`,
          nucleophileLabel: `Nu−`,
          leavingGroupLabel: `X−`,
          nucleophileBond: `absent`,
          leavingGroupBond: `absent`,
          geometry: `planar`,
          markerX: 1.92,
        },
        {
          carbonLabel: `C*`,
          nucleophileLabel: `Nu`,
          leavingGroupLabel: `X−`,
          nucleophileBond: `formed`,
          leavingGroupBond: `absent`,
          geometry: `two-configurations`,
          markerX: 3.85,
        },
      ]),
      (E = (e, t) => {
        let n = 0.2 - t * 0.022;
        return e === `SN2`
          ? n + 0.78 * Math.exp(-(((t - 1.8) / 0.58) ** 2))
          : n +
              0.84 * Math.exp(-(((t - 1.15) / 0.38) ** 2)) +
              0.58 * Math.exp(-(((t - 2.66) / 0.42) ** 2));
      }),
      (D = (e) =>
        Array.from({ length: 81 }, (t, n) => {
          let r = n / 20;
          return { x: r, y: E(e, r) };
        })),
      (O = D(`SN2`)),
      (k = D(`SN1`)),
      (A = (e) =>
        Number.isFinite(e) ? Math.min(3, Math.max(0, Math.round(e ?? 0))) : 0),
      (j = (e) => {
        let t = +(e.mechanism === 1),
          n = t === 1 ? `SN1` : `SN2`,
          r = A(e.stage),
          i = n === `SN1` ? T[r] : w[r];
        return {
          mechanism: n,
          mechanismIndex: t,
          stage: r,
          ...i,
          rateOrder: n === `SN1` ? 1 : 2,
          energyMarker: { x: i.markerX, y: E(n, i.markerX) },
          profile: n === `SN1` ? k : O,
          transitionStates:
            n === `SN1`
              ? [
                  { x: 1.15, y: E(`SN1`, 1.15) },
                  { x: 2.66, y: E(`SN1`, 2.66) },
                ]
              : [{ x: 1.8, y: E(`SN2`, 1.8) }],
          intermediate: n === `SN1` ? { x: 1.92, y: E(`SN1`, 1.92) } : void 0,
        };
      }));
  }))();
}
var N, P;
function F() {
  return (F = e(() => {
    ((N = `_mechanism_1fpd9_1`), (P = { mechanism: N }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      S(),
      _(),
      b(),
      h(),
      M(),
      F(),
      (I = i()),
      (L = f([
        { label: `SN2`, value: 0 },
        { label: `SN1`, value: 1 },
      ])),
      (R = `var(--learning-block-color-primary)`),
      (z = `var(--learning-block-color-secondary)`),
      (B = `var(--learning-block-accent)`),
      (V = `var(--learning-block-color-companion)`),
      (H = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (U = (e, t) => {
        let n = [
          e.formatMessage({
            id: `learningBlock.sn1VsSn2.stage.reactants`,
            defaultMessage: `Reactants`,
          }),
          e.formatMessage({
            id: `learningBlock.sn1VsSn2.stage.rateDetermining`,
            defaultMessage: `Rate-determining event`,
          }),
          e.formatMessage({
            id: `learningBlock.sn1VsSn2.stage.intermediateOrCapture`,
            defaultMessage: `Intermediate or capture`,
          }),
          e.formatMessage({
            id: `learningBlock.sn1VsSn2.stage.products`,
            defaultMessage: `Products`,
          }),
        ];
        return n[t] ?? n[0];
      }),
      (W = (e, t) => {
        let n =
          t.mechanism === `SN2`
            ? [
                {
                  title: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn2.reactants.title`,
                    defaultMessage: `Backside approach`,
                  }),
                  body: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn2.reactants.body`,
                    defaultMessage: `Nu⁻ approaches opposite X; accessible centers favor SN2.`,
                  }),
                },
                {
                  title: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn2.rds.title`,
                    defaultMessage: `Concerted transition`,
                  }),
                  body: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn2.rds.body`,
                    defaultMessage: `C–Nu forms as C–X breaks; both reactants affect the rate.`,
                  }),
                },
                {
                  title: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn2.capture.title`,
                    defaultMessage: `Inversion develops`,
                  }),
                  body: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn2.capture.body`,
                    defaultMessage: `Nu bonds as X⁻ departs; no stable intermediate forms.`,
                  }),
                },
                {
                  title: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn2.products.title`,
                    defaultMessage: `Inverted product`,
                  }),
                  body: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn2.products.body`,
                    defaultMessage: `Backside displacement inverts the center as X⁻ leaves.`,
                  }),
                },
              ]
            : [
                {
                  title: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn1.reactants.title`,
                    defaultMessage: `Ionization prepares`,
                  }),
                  body: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn1.reactants.body`,
                    defaultMessage: `Nu⁻ waits; a stabilized carbocation favors SN1.`,
                  }),
                },
                {
                  title: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn1.rds.title`,
                    defaultMessage: `Slow ionization`,
                  }),
                  body: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn1.rds.body`,
                    defaultMessage: `The higher first barrier makes C–X cleavage rate-determining.`,
                  }),
                },
                {
                  title: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn1.capture.title`,
                    defaultMessage: `Planar intermediate`,
                  }),
                  body: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn1.capture.body`,
                    defaultMessage: `Between two barriers, Nu⁻ can attack either face of planar C⁺.`,
                  }),
                },
                {
                  title: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn1.products.title`,
                    defaultMessage: `Two configurations`,
                  }),
                  body: e.formatMessage({
                    id: `learningBlock.sn1VsSn2.caption.sn1.products.body`,
                    defaultMessage: `Either-face attack gives two configurations and loss of stereospecificity.`,
                  }),
                },
              ];
        return n[t.stage] ?? n[0];
      }),
      (G = ({ children: e, x: t, y: n, color: r = `var(--text-primary)` }) =>
        (0, I.jsx)(`span`, {
          className: `absolute text-xs font-semibold whitespace-nowrap`,
          style: {
            color: r,
            left: `${(t / 440) * 100}%`,
            top: `${(n / 124) * 100}%`,
            transform: `translate(-50%, -50%)`,
          },
          children: e,
        })),
      (K = ({ cx: e, cy: t, geometry: n, small: r = !1 }) => {
        let i = r ? 25 : 34,
          a = r ? 22 : 28,
          o = n === `planar`,
          s = n === `inverted`;
        return (0, I.jsxs)(`g`, {
          children: [
            (0, I.jsx)(g, {
              color: V,
              from: { x: e, y: t },
              strokeWidth: 2.6,
              to: { x: e, y: t - a },
              variant: `solidNeutral`,
            }),
            (0, I.jsx)(g, {
              color: z,
              from: { x: e, y: t },
              strokeWidth: 2.6,
              to: { x: e - i, y: t + a * 0.68 },
              variant: `solidNeutral`,
            }),
            o
              ? (0, I.jsx)(g, {
                  color: R,
                  from: { x: e, y: t },
                  strokeWidth: 2.6,
                  to: { x: e + i, y: t + a * 0.68 },
                  variant: `solidNeutral`,
                })
              : s
                ? (0, I.jsx)(`path`, {
                    d: `M ${e + 6} ${t - 3} L ${e + i} ${t - a * 0.65}`,
                    fill: `none`,
                    stroke: R,
                    strokeDasharray: `2.5 4`,
                    strokeLinecap: `round`,
                    strokeWidth: 3,
                  })
                : (0, I.jsx)(`path`, {
                    d: `M ${e + 3} ${t + 2} L ${e + i} ${t + a * 0.66} L ${e + i - 7} ${t + a * 0.9} Z`,
                    fill: R,
                  }),
            (0, I.jsx)(`circle`, { cx: e, cy: t, fill: B, r: r ? 9 : 14 }),
          ],
        });
      }),
      (q = ({ ariaLabel: e, state: t }) => {
        let n = t.mechanism === `SN1`,
          r = t.geometry === `two-configurations`;
        return (0, I.jsxs)(`div`, {
          "aria-label": e,
          className: `text-token-text-primary relative h-full w-full`,
          role: `img`,
          children: [
            (0, I.jsx)(`div`, {
              className: `absolute inset-x-1 top-1 text-center text-xs font-semibold`,
              children: (0, I.jsx)(`span`, {
                style: { color: n ? z : R },
                children: t.mechanism,
              }),
            }),
            (0, I.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-x-1 bottom-1 h-[calc(100%-20px)] w-[calc(100%-8px)]`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 112 72`,
              children: [
                r
                  ? (0, I.jsxs)(I.Fragment, {
                      children: [
                        (0, I.jsx)(`path`, {
                          d: `M 12 17 L 29 17 M 39 17 L 47 8 M 39 17 L 47 26 M 100 17 L 83 17 M 73 17 L 65 8 M 73 17 L 65 26`,
                          fill: `none`,
                          stroke: B,
                          strokeLinecap: `round`,
                          strokeWidth: 2.2,
                        }),
                        (0, I.jsx)(`circle`, { cx: 35, cy: 17, fill: B, r: 5 }),
                        (0, I.jsx)(`circle`, { cx: 77, cy: 17, fill: B, r: 5 }),
                        (0, I.jsx)(`circle`, { cx: 8, cy: 17, fill: R, r: 3 }),
                        (0, I.jsx)(`circle`, {
                          cx: 104,
                          cy: 17,
                          fill: R,
                          r: 3,
                        }),
                      ],
                    })
                  : (0, I.jsxs)(I.Fragment, {
                      children: [
                        (0, I.jsx)(`path`, {
                          d: `M 15 17 L 42 17 M 70 17 L 97 17 M 56 17 L 56 3 M 56 17 L 43 31 M 56 17 L 70 31`,
                          fill: `none`,
                          stroke: n && t.stage === 2 ? z : B,
                          strokeDasharray: t.stage === 1 ? `4 3` : void 0,
                          strokeLinecap: `round`,
                          strokeWidth: 2.2,
                        }),
                        (0, I.jsx)(`circle`, {
                          cx: 56,
                          cy: 17,
                          fill: B,
                          r: 5.5,
                        }),
                        (0, I.jsx)(`circle`, {
                          cx: 11,
                          cy: 17,
                          fill: R,
                          r: 3.5,
                        }),
                        (0, I.jsx)(`circle`, {
                          cx: 101,
                          cy: 17,
                          fill: z,
                          r: 3.5,
                        }),
                      ],
                    }),
                (0, I.jsx)(`path`, {
                  d: `M 2 70 L 110 70`,
                  stroke: `var(--border-heavy)`,
                  strokeLinecap: `round`,
                  strokeWidth: 1.5,
                }),
                (0, I.jsx)(x, {
                  color: n ? z : R,
                  path: n
                    ? `M 4 66 C 15 67, 20 62, 27 49 C 34 38, 41 44, 47 57 C 53 66, 60 66, 66 60 C 73 52, 80 49, 87 59 C 93 66, 101 67, 108 67`
                    : `M 4 66 C 20 67, 30 64, 42 51 C 52 39, 62 41, 71 53 C 82 66, 93 67, 108 67`,
                  strokeWidth: 2.5,
                  variant: `solidAccent`,
                }),
              ],
            }),
          ],
        });
      }),
      (J = ({ presentationMode: e, values: n }) => {
        let i = r(),
          a = j(n),
          o = a.mechanism === `SN1`,
          s = W(i, a),
          c = i.formatMessage(
            {
              id: `learningBlock.sn1VsSn2.visualization.aria`,
              defaultMessage: `{mechanism} substitution, {stage}. {description}`,
            },
            {
              mechanism: a.mechanism,
              stage: U(i, a.stage),
              description: s.body,
            },
          );
        if (e === `thumbnail`) return (0, I.jsx)(q, { ariaLabel: c, state: a });
        let l = a.geometry === `two-configurations`,
          u = a.geometry === `inverted`,
          d = a.geometry === `planar`,
          f =
            a.nucleophileBond === `partial`
              ? 152
              : a.nucleophileBond === `formed`
                ? 158
                : 99,
          p = a.leavingGroupBond === `formed` ? 285 : 335,
          m = o ? z : R;
        return (0, I.jsx)(`div`, {
          "aria-label": c,
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary flex w-full items-start`,
          role: `img`,
          children: (0, I.jsxs)(`div`, {
            className: `flex min-h-0 w-full flex-col`,
            children: [
              (0, I.jsx)(`div`, {
                className: `text-token-text-secondary text-center text-xs font-semibold`,
                children: (0, I.jsx)(t, {
                  id: `learningBlock.sn1VsSn2.visual.currentStage`,
                  defaultMessage: `{mechanism} · {stage}`,
                  values: { mechanism: a.mechanism, stage: U(i, a.stage) },
                }),
              }),
              (0, I.jsxs)(`div`, {
                className: `${P.mechanism} relative mx-auto w-full max-w-[440px] shrink-0`,
                children: [
                  (0, I.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute inset-0 h-full w-full`,
                    preserveAspectRatio: `xMidYMid meet`,
                    viewBox: `0 0 440 124`,
                    children: l
                      ? (0, I.jsxs)(I.Fragment, {
                          children: [
                            (0, I.jsx)(K, {
                              cx: 164,
                              cy: 66,
                              geometry: `tetrahedral`,
                              small: !0,
                            }),
                            (0, I.jsx)(K, {
                              cx: 276,
                              cy: 66,
                              geometry: `inverted`,
                              small: !0,
                            }),
                            (0, I.jsx)(g, {
                              color: B,
                              from: { x: 111, y: 66 },
                              strokeWidth: 3,
                              to: { x: 153, y: 66 },
                              variant: `solidNeutral`,
                            }),
                            (0, I.jsx)(g, {
                              color: B,
                              from: { x: 287, y: 66 },
                              strokeWidth: 3,
                              to: { x: 329, y: 66 },
                              variant: `solidNeutral`,
                            }),
                          ],
                        })
                      : (0, I.jsxs)(I.Fragment, {
                          children: [
                            (0, I.jsx)(K, {
                              cx: 220,
                              cy: 66,
                              geometry: a.geometry,
                            }),
                            a.leavingGroupBond === `absent`
                              ? null
                              : (0, I.jsx)(g, {
                                  color: z,
                                  dashArray:
                                    a.leavingGroupBond === `partial`
                                      ? `5 5`
                                      : void 0,
                                  from: { x: 231, y: 66 },
                                  strokeWidth: 3,
                                  to: { x: 269, y: 66 },
                                  variant: `solidNeutral`,
                                }),
                            a.nucleophileBond === `absent`
                              ? null
                              : (0, I.jsx)(g, {
                                  color: B,
                                  dashArray:
                                    a.nucleophileBond === `partial`
                                      ? `5 5`
                                      : void 0,
                                  from: { x: 170, y: 66 },
                                  strokeWidth: 3,
                                  to: { x: 209, y: 66 },
                                  variant: `solidNeutral`,
                                }),
                            a.stage === 0 && !o
                              ? (0, I.jsx)(x, {
                                  endTangent: {
                                    from: { x: 187, y: 44 },
                                    to: { x: 210, y: 58 },
                                  },
                                  path: `M 113 57 C 138 29, 176 29, 210 58`,
                                  variant: `roundedArrowAccent`,
                                })
                              : null,
                            a.stage === 1 && o
                              ? (0, I.jsx)(x, {
                                  endTangent: {
                                    from: { x: 290, y: 38 },
                                    to: { x: 307, y: 55 },
                                  },
                                  path: `M 251 57 C 269 27, 292 26, 307 55`,
                                  variant: `roundedArrowAccent`,
                                })
                              : null,
                            d
                              ? (0, I.jsxs)(I.Fragment, {
                                  children: [
                                    (0, I.jsx)(x, {
                                      endTangent: {
                                        from: { x: 197, y: 31 },
                                        to: { x: 214, y: 52 },
                                      },
                                      path: `M 112 66 C 137 66, 141 18, 173 20 C 190 21, 205 35, 214 52`,
                                      variant: `roundedArrowAccent`,
                                    }),
                                    (0, I.jsx)(x, {
                                      endTangent: {
                                        from: { x: 197, y: 102 },
                                        to: { x: 214, y: 80 },
                                      },
                                      path: `M 112 66 C 137 66, 141 113, 173 112 C 190 111, 205 98, 214 80`,
                                      variant: `roundedArrowAccent`,
                                    }),
                                  ],
                                })
                              : null,
                          ],
                        }),
                  }),
                  l
                    ? (0, I.jsxs)(I.Fragment, {
                        children: [
                          (0, I.jsx)(G, {
                            color: B,
                            x: 101,
                            y: 66,
                            children: `Nu`,
                          }),
                          (0, I.jsx)(G, {
                            color: B,
                            x: 339,
                            y: 66,
                            children: `Nu`,
                          }),
                          (0, I.jsx)(G, {
                            color: V,
                            x: 164,
                            y: 36,
                            children: `A`,
                          }),
                          (0, I.jsx)(G, {
                            color: z,
                            x: 133,
                            y: 93,
                            children: `B`,
                          }),
                          (0, I.jsx)(G, {
                            color: R,
                            x: 192,
                            y: 95,
                            children: `C`,
                          }),
                          (0, I.jsx)(G, {
                            color: V,
                            x: 276,
                            y: 36,
                            children: `A`,
                          }),
                          (0, I.jsx)(G, {
                            color: z,
                            x: 245,
                            y: 93,
                            children: `B`,
                          }),
                          (0, I.jsx)(G, {
                            color: R,
                            x: 306,
                            y: 41,
                            children: `C`,
                          }),
                          (0, I.jsx)(G, {
                            color: z,
                            x: 392,
                            y: 66,
                            children: `X−`,
                          }),
                        ],
                      })
                    : (0, I.jsxs)(I.Fragment, {
                        children: [
                          (0, I.jsx)(G, {
                            color: V,
                            x: 220,
                            y: 28,
                            children: `A`,
                          }),
                          (0, I.jsx)(G, {
                            color: z,
                            x: 178,
                            y: 97,
                            children: `B`,
                          }),
                          (0, I.jsx)(G, {
                            color: R,
                            x: 264,
                            y: u ? 36 : 99,
                            children: `C`,
                          }),
                          (0, I.jsx)(G, {
                            color: `var(--text-primary)`,
                            x: 220,
                            y: 66,
                            children: a.carbonLabel,
                          }),
                          (0, I.jsx)(G, {
                            color: z,
                            x: p,
                            y: 66,
                            children: a.leavingGroupLabel,
                          }),
                          (0, I.jsx)(G, {
                            color: B,
                            x: d ? 99 : f,
                            y: 66,
                            children: a.nucleophileLabel,
                          }),
                          d
                            ? (0, I.jsx)(`span`, {
                                className: `text-token-text-secondary absolute inset-x-0 bottom-0 text-center text-xs`,
                                children: (0, I.jsx)(t, {
                                  id: `learningBlock.sn1VsSn2.visual.eitherFace`,
                                  defaultMessage: `either face`,
                                }),
                              })
                            : null,
                        ],
                      }),
                ],
              }),
              (0, I.jsxs)(`div`, {
                "aria-hidden": `true`,
                className: `relative h-[84px] w-full shrink-0`,
                children: [
                  (0, I.jsx)(v, {
                    className: `text-token-text-secondary pointer-events-none absolute inset-x-0 top-0 z-10 text-xs font-semibold`,
                    children: `E`,
                  }),
                  (0, I.jsx)(y, {
                    ariaLabel: c,
                    canvasSize: { width: 560, height: 120, padding: 0 },
                    className: `h-full`,
                    points: [
                      ...a.transitionStates.map((e, t) => ({
                        ...e,
                        appearance: { radius: 0, fill: m },
                        label:
                          a.transitionStates.length === 1 ? `TS` : `TS${t + 1}`,
                        labelPosition: `above`,
                        labelStyle: `foreground_text`,
                      })),
                      ...(a.intermediate
                        ? [
                            {
                              ...a.intermediate,
                              appearance: { radius: 0, fill: B },
                              label: `C+`,
                              labelPosition: `below`,
                              labelStyle: `foreground_text`,
                            },
                          ]
                        : []),
                      {
                        ...a.energyMarker,
                        appearance: {
                          fill: B,
                          radius: 4.5,
                          stroke: H,
                          strokeWidth: 1.5,
                        },
                      },
                    ],
                    preserveAspectRatio: `none`,
                    series: [
                      {
                        kind: `polyline`,
                        points: a.profile,
                        stroke: m,
                        strokeWidth: 2.8,
                      },
                    ],
                    showAxisLabels: !1,
                    showCoordinateTooltip: !1,
                    svgStyle: { height: `84px`, width: `100%` },
                    targetGridSpacingPx: 800,
                    viewport: {
                      mode: `bounds`,
                      bounds: { xMin: 0, xMax: 4, yMin: 0, yMax: 1.12 },
                      equalScale: !1,
                      paddingUnits: 0,
                    },
                    yAxisLabel: `E`,
                  }),
                ],
              }),
              (0, I.jsxs)(v, {
                className: `text-token-text-secondary grid grid-cols-2 text-xs`,
                children: [
                  (0, I.jsx)(`span`, {
                    className: `min-w-0 pe-2 text-left`,
                    children: (0, I.jsx)(t, {
                      id: `learningBlock.sn1VsSn2.visual.reactants`,
                      defaultMessage: `reactants`,
                    }),
                  }),
                  (0, I.jsx)(`span`, {
                    className: `min-w-0 ps-2 text-right`,
                    children: (0, I.jsx)(t, {
                      id: `learningBlock.sn1VsSn2.visual.products`,
                      defaultMessage: `products`,
                    }),
                  }),
                ],
              }),
              (0, I.jsx)(`div`, {
                className: `text-token-text-secondary text-center text-xs`,
                children: (0, I.jsx)(t, {
                  id: `learningBlock.sn1VsSn2.visual.coordinate`,
                  defaultMessage: `reaction coordinate →`,
                }),
              }),
            ],
          }),
        });
      }),
      (Y = ({ setValues: e, values: n }) => {
        let i = r(),
          o = j(n);
        return (0, I.jsx)(l, {
          screenReaderContent: (0, I.jsx)(t, {
            id: `learningBlock.sn1VsSn2.controls.help`,
            defaultMessage: `Select SN2 or SN1, then move the reaction-stage slider to follow bond changes and the matching reaction-coordinate position.`,
          }),
          children: (0, I.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.sn1VsSn2.controls.mechanism.aria`,
                  defaultMessage: `Substitution mechanism`,
                }),
                max: 1,
                min: 0,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, mechanism: Math.round(t) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                options: L,
                step: 1,
                value: o.mechanismIndex,
                variable: i.formatMessage({
                  id: `learningBlock.sn1VsSn2.controls.mechanism.visible`,
                  defaultMessage: `Mechanism`,
                }),
                variableFormat: `text`,
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.sn1VsSn2.controls.stage.aria`,
                  defaultMessage: `Reaction stage`,
                }),
                ariaValueText: U(i, o.stage),
                max: 3,
                min: 0,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, stage: Math.round(t) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                showValueInput: !1,
                sliderStyle: `stepped`,
                step: 1,
                value: o.stage,
              },
            ],
          }),
        });
      }),
      (X = ({ values: e }) => {
        let t = r(),
          n = j(e),
          i = W(t, n),
          a = C(
            t.formatMessage({
              id: `learningBlock.sn1VsSn2.caption.rate`,
              defaultMessage: `rate`,
            }),
          ),
          o = C(
            t.formatMessage({
              id: `learningBlock.sn1VsSn2.caption.substrate`,
              defaultMessage: `substrate`,
            }),
          ),
          s = n.rateOrder === 2 ? `${a}=k[${o}][\\mathrm{Nu}]` : `${a}=k[${o}]`;
        return (0, I.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, I.jsx)(c, { content: s, format: `katex` }),
            (0, I.jsx)(c, { variant: `title`, children: i.title }),
            (0, I.jsx)(c, { children: i.body }),
          ],
        });
      }));
  }))();
}
Z();
export { X as Caption, Y as Controls, J as Visualization };
//# sourceMappingURL=visualization-ae32ee9374cc.js.map
