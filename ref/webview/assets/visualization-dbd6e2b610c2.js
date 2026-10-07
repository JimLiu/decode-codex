import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, t as a } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as o, r as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { n as g, r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { i as y, r as b } from "./learning-block-stroke-9948196f3e51.js";
var x, S;
function C() {
  return (C = e(() => {
    ((x = `_wideLattice_dsd9l_1`), (S = { wideLattice: x }));
  }))();
}
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (l(),
      t(),
      u(),
      m(),
      _(),
      y(),
      i(),
      o(),
      C(),
      (w = r()),
      (T = (e) => (e === 1 ? 1 : e === 2 ? 2 : 0)),
      (E = [12, 31, 50, 69, 88]),
      (D = [22, 50, 78]),
      (O = [
        [7, 9],
        [38, 11],
        [62, 10],
        [94, 9],
        [20, 35],
        [45, 34],
        [78, 36],
        [96, 41],
        [4, 60],
        [25, 65],
        [55, 64],
        [84, 63],
        [14, 91],
        [38, 90],
        [66, 92],
        [94, 90],
      ]),
      (k = (e) =>
        h([
          { value: 0, label: e[0] },
          { value: 1, label: e[1] },
          { value: 2, label: e[2] },
        ])),
      (A = ({ condition: e, progress: t, stateLabel: n, thumbnail: r }) => {
        let i = r ? 12 : 32,
          a = r ? 3 : 8,
          o = e === 1 ? t * 90 : 0;
        return (0, w.jsx)(`div`, {
          "aria-label": n,
          className: `relative mx-auto h-full w-full max-w-[620px]`,
          role: `img`,
          children: (0, w.jsxs)(`div`, {
            className: `relative h-full w-full ${r ? `` : `rounded-2xl`}`,
            style: {
              background: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
              boxShadow: r ? void 0 : `inset 0 0 0 1px var(--border-light)`,
            },
            children: [
              (0, w.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `pointer-events-none absolute inset-0 h-full w-full`,
                preserveAspectRatio: `none`,
                viewBox: `0 0 100 100`,
                children: [
                  e === 1
                    ? [36, 64].map((e) =>
                        (0, w.jsx)(
                          b,
                          {
                            from: { x: 20, y: e },
                            to: { x: 38, y: e },
                            variant: `roundedArrowAccent`,
                            color: `var(--learning-block-color-secondary)`,
                            strokeWidth: 1.3,
                            arrowHeadLength: 2.1,
                            arrowHeadHalfWidth: 1.7,
                            opacity: 0.95,
                          },
                          `electron-flow-${e}`,
                        ),
                      )
                    : null,
                  e === 2
                    ? (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsx)(b, {
                            from: { x: 59, y: 6 },
                            to: { x: 82, y: 6 },
                            variant: `roundedArrowAccent`,
                            color: `var(--learning-block-color-primary)`,
                            strokeWidth: 1.5,
                            arrowHeadLength: 2.4,
                            arrowHeadHalfWidth: 1.9,
                          }),
                          (0, w.jsx)(b, {
                            from: { x: 41, y: 94 },
                            to: { x: 18, y: 94 },
                            variant: `roundedArrowAccent`,
                            color: `var(--learning-block-color-primary)`,
                            strokeWidth: 1.5,
                            arrowHeadLength: 2.4,
                            arrowHeadHalfWidth: 1.9,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
              O.map(([t, n]) => {
                let r = 5 + ((((t - 5 + o) % 90) + 90) % 90);
                return (0, w.jsx)(
                  `span`,
                  {
                    "aria-hidden": `true`,
                    className: `absolute rounded-full`,
                    style: {
                      background: `var(--learning-block-color-secondary)`,
                      height: `${a}px`,
                      left: `${e === 1 ? r : t}%`,
                      top: `${n}%`,
                      transform: `translate(-50%, -50%)`,
                      width: `${a}px`,
                    },
                  },
                  `electron-${t}-${n}`,
                );
              }),
              D.flatMap((t, n) =>
                E.map((r) => {
                  let a = e === 2 ? (1 - n) * 5 : 0;
                  return (0, w.jsx)(
                    `span`,
                    {
                      "aria-hidden": `true`,
                      className: `text-token-text-primary absolute inline-flex items-center justify-center rounded-full text-xs font-semibold`,
                      style: {
                        background: `var(--learning-block-color-primary)`,
                        color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        height: `${i}px`,
                        left: `${r + a}%`,
                        top: `${t}%`,
                        transform: `translate(-50%, -50%)`,
                        width: `${i}px`,
                      },
                      children: `+`,
                    },
                    `ion-${t}-${r}`,
                  );
                }),
              ),
            ],
          }),
        });
      }),
      (j = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = T(e.condition),
          o = t === `thumbnail`,
          { animationTargetRef: c, animationsEnabled: l } = s({
            enabled: i === 1 && !o,
          }),
          u = r.formatMessage({
            id: `learningBlock.metallicBonding.positiveMetalIons`,
            defaultMessage: `Positive ions`,
          }),
          d = r.formatMessage({
            id: `learningBlock.metallicBonding.delocalisedElectrons`,
            defaultMessage: `Delocalised e−`,
          }),
          f = r.formatMessage({
            id: `learningBlock.metallicBonding.attraction`,
            defaultMessage: `Shared attraction`,
          }),
          p = [
            r.formatMessage({
              id: `learningBlock.metallicBonding.ariaLattice`,
              defaultMessage: `Regular layers of positive metal ions are surrounded and held together by delocalised electrons.`,
            }),
            r.formatMessage({
              id: `learningBlock.metallicBonding.ariaConduction`,
              defaultMessage: `A potential difference moves delocalised electrons through the metal while positive ions remain fixed in regular layers.`,
            }),
            r.formatMessage({
              id: `learningBlock.metallicBonding.ariaForce`,
              defaultMessage: `An applied force slides layers of positive metal ions while delocalised electrons and their attraction remain between the layers.`,
            }),
          ][i];
        return (0, w.jsxs)(`div`, {
          ref: c,
          className: `text-token-text-primary relative mx-auto w-full ${o ? `` : `${S.wideLattice} flex flex-col`}`,
          style: { height: o ? `80px` : `286px`, maxHeight: `380px` },
          children: [
            !o && !l
              ? (0, w.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `hidden`,
                  "data-learning-block-time-loop": !0,
                })
              : null,
            o
              ? null
              : (0, w.jsxs)(`div`, {
                  className: `pointer-events-none mx-6 flex min-h-10 flex-wrap items-center justify-center gap-x-3 gap-y-1 pt-2 text-xs font-semibold`,
                  children: [
                    (0, w.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: [
                        (0, w.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `inline-flex size-4 items-center justify-center rounded-full`,
                          style: {
                            background: `var(--learning-block-color-primary)`,
                            color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          },
                          children: `+`,
                        }),
                        u,
                      ],
                    }),
                    (0, w.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: [
                        (0, w.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `size-2 rounded-full`,
                          style: {
                            background: `var(--learning-block-color-secondary)`,
                          },
                        }),
                        d,
                      ],
                    }),
                    (0, w.jsxs)(`span`, {
                      className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                      children: [
                        (0, w.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `inline-block h-2.5 w-4 rounded-sm`,
                          style: {
                            background: `color-mix(in srgb, var(--learning-block-color-secondary) 25%, var(--learning-block-visualization-surface, var(--bg-primary)))`,
                          },
                        }),
                        f,
                      ],
                    }),
                  ],
                }),
            i === 1 && !o && l
              ? (0, w.jsx)(`div`, {
                  className: `mx-auto min-h-0 w-full max-w-[620px] flex-1 px-6 pb-6`,
                  children: (0, w.jsx)(a, {
                    ariaLabel: p,
                    durationSeconds: 8,
                    timeStepSeconds: 0.08,
                    controlPosition: `bottom-end`,
                    children: ({ progress: e }) =>
                      (0, w.jsx)(A, {
                        condition: i,
                        progress: e,
                        stateLabel: p,
                        thumbnail: !1,
                      }),
                  }),
                })
              : (0, w.jsx)(`div`, {
                  className: o
                    ? `h-full`
                    : `mx-auto min-h-0 w-full max-w-[620px] flex-1 px-6 pb-6`,
                  children: (0, w.jsx)(A, {
                    condition: i,
                    progress: 1,
                    stateLabel: p,
                    thumbnail: o,
                  }),
                }),
          ],
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        let r = n(),
          i = [
            r.formatMessage({
              id: `learningBlock.metallicBonding.noCondition`,
              defaultMessage: `No applied condition`,
            }),
            r.formatMessage({
              id: `learningBlock.metallicBonding.potentialDifference`,
              defaultMessage: `Potential difference`,
            }),
            r.formatMessage({
              id: `learningBlock.metallicBonding.applyForce`,
              defaultMessage: `Apply force`,
            }),
          ],
          a = T(e.condition),
          o = r.formatMessage({
            id: `learningBlock.metallicBonding.conditionAriaLabel`,
            defaultMessage: `Condition applied to the metal lattice`,
          });
        return (0, w.jsx)(f, {
          screenReaderContent: o,
          children: (0, w.jsx)(v, {
            inputs: [
              g(`condition`, { min: 0, max: 2, step: 1, variable: `` }, e, t, {
                ariaLabel: o,
                ariaValueText: i[a],
                editType: c.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                options: k(i),
                value: a,
              }),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = n(),
          r = T(e.condition),
          i = [
            t.formatMessage({
              id: `learningBlock.metallicBonding.captionLattice`,
              defaultMessage: `Positive ions are held together by shared, delocalised electrons`,
            }),
            t.formatMessage({
              id: `learningBlock.metallicBonding.captionConduction`,
              defaultMessage: `Delocalised electrons carry charge; positive ions stay fixed`,
            }),
            t.formatMessage({
              id: `learningBlock.metallicBonding.captionForce`,
              defaultMessage: `Ion layers slide while shared electrons keep the metal together`,
            }),
          ][r];
        return (0, w.jsx)(p, {
          reserveLines: 2,
          children: (0, w.jsx)(d, { content: i }),
        });
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-dbd6e2b610c2.js.map
