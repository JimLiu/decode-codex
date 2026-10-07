import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as v } from "./svg-arrow-110061980a04.js";
import { r as y, t as b } from "./model-483deeec96b8.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (c(),
      a(),
      r(),
      l(),
      p(),
      h(),
      _(),
      y(),
      (x = o()),
      (S = m([
        { label: `NaCl`, value: 0 },
        { label: `MgO`, value: 1 },
        { label: `MgCl₂`, value: 2 },
        { label: `Na₂O`, value: 3 },
      ])),
      (C = [
        `sodium chloride`,
        `magnesium oxide`,
        `magnesium chloride`,
        `sodium oxide`,
      ]),
      (w = `var(--border-heavy)`),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = (e, t) =>
        `${Math.abs(t) === 1 ? `` : e.formatNumber(Math.abs(t))}${t > 0 ? `+` : `−`}`),
      (k = (e, t, n, r = 62) => {
        let i = -Math.PI / 2 + (n * Math.PI) / 4;
        return { x: e + Math.cos(i) * r, y: t + Math.sin(i) * r };
      }),
      (A = ({ color: e = E, size: t = 5, strokeWidth: n = 3, x: r, y: i }) =>
        (0, x.jsxs)(`g`, {
          "aria-hidden": `true`,
          stroke: e,
          strokeLinecap: `round`,
          strokeWidth: n,
          children: [
            (0, x.jsx)(`path`, {
              d: `M ${r - t} ${i - t} L ${r + t} ${i + t}`,
            }),
            (0, x.jsx)(`path`, {
              d: `M ${r + t} ${i - t} L ${r - t} ${i + t}`,
            }),
          ],
        })),
      (j = ({ x: e, y: t }) =>
        (0, x.jsx)(`circle`, {
          "aria-hidden": `true`,
          cx: e,
          cy: t,
          r: 4.5,
          fill: T,
        })),
      (M = ({ cx: e, cy: t }) =>
        (0, x.jsxs)(`g`, {
          "aria-hidden": `true`,
          fill: `none`,
          stroke: `var(--text-secondary)`,
          strokeLinecap: `round`,
          strokeWidth: 2.5,
          children: [
            (0, x.jsx)(`path`, { d: `M ${e - 67} ${t - 68} h -8 v 136 h 8` }),
            (0, x.jsx)(`path`, { d: `M ${e + 67} ${t - 68} h 8 v 136 h -8` }),
          ],
        })),
      (N = (e) =>
        e.cationCount === 2
          ? [
              { cx: 110, cy: 142, kind: `metal` },
              { cx: 275, cy: 142, kind: `metal` },
              { cx: 490, cy: 142, kind: `nonmetal` },
            ]
          : e.anionCount === 2
            ? [
                { cx: 110, cy: 142, kind: `metal` },
                { cx: 325, cy: 142, kind: `nonmetal` },
                { cx: 490, cy: 142, kind: `nonmetal` },
              ]
            : [
                { cx: 145, cy: 142, kind: `metal` },
                { cx: 455, cy: 142, kind: `nonmetal` },
              ]),
      (P = (e, t) => {
        switch (t.stage) {
          case 0:
            return e.formatMessage({
              defaultMessage: `Neutral atoms`,
              id: `learningBlock.ionicBondFormation.stage.neutral`,
            });
          case 1:
            return e.formatMessage({
              defaultMessage: `Electron transfer`,
              id: `learningBlock.ionicBondFormation.stage.transfer`,
            });
          case 2:
            return e.formatMessage({
              defaultMessage: `Formed ions`,
              id: `learningBlock.ionicBondFormation.stage.ions`,
            });
        }
      }),
      (F = ({ atom: e, state: t }) => {
        let n = t.stage === 2,
          r = e.kind === `metal`,
          i = r ? t.metalValence : t.nonmetalValence,
          a = r ? 0 : Math.abs(t.anionCharge),
          o = r && t.stage !== 0 ? 0 : i,
          s = Array.from({ length: o });
        return (0, x.jsxs)(`g`, {
          children: [
            (0, x.jsx)(`circle`, {
              cx: e.cx,
              cy: e.cy,
              r: n && r ? 36 : 62,
              fill: n
                ? r
                  ? `color-mix(in srgb, var(--learning-block-color-secondary) 10%, transparent)`
                  : `color-mix(in srgb, var(--learning-block-accent) 8%, transparent)`
                : `transparent`,
              stroke: w,
              strokeOpacity: 0.38,
              strokeWidth: 1.8,
            }),
            r &&
              (0, x.jsxs)(x.Fragment, {
                children: [
                  !n &&
                    (0, x.jsx)(`circle`, {
                      cx: e.cx,
                      cy: e.cy,
                      r: 36,
                      fill: `none`,
                      stroke: D,
                      strokeOpacity: 0.24,
                      strokeWidth: 1.5,
                    }),
                  Array.from({ length: 8 }, (t, n) =>
                    (0, x.jsx)(
                      A,
                      {
                        color: D,
                        size: 3,
                        strokeWidth: 1.8,
                        ...k(e.cx, e.cy, n, 36),
                      },
                      `inner-${n}`,
                    ),
                  ),
                ],
              }),
            s.map((t, n) => {
              let i = k(e.cx, e.cy, n);
              return r
                ? (0, x.jsx)(A, { ...i }, `${e.kind}-${n}`)
                : (0, x.jsx)(j, { ...i }, `${e.kind}-${n}`);
            }),
            n &&
              !r &&
              Array.from({ length: a }, (t, n) =>
                (0, x.jsx)(A, { ...k(e.cx, e.cy, i + n) }, `gained-${n}`),
              ),
            n && (0, x.jsx)(M, { cx: e.cx, cy: e.cy }),
          ],
        });
      }),
      (I = ({ state: e }) => {
        if (e.stage !== 1) return null;
        let t =
          e.cationCount === 2
            ? [
                { from: { x: 172, y: 74 }, to: { x: 420, y: 74 } },
                { from: { x: 337, y: 210 }, to: { x: 420, y: 210 } },
              ]
            : e.anionCount === 2
              ? [
                  { from: { x: 172, y: 74 }, to: { x: 255, y: 74 } },
                  { from: { x: 172, y: 210 }, to: { x: 420, y: 210 } },
                ]
              : [
                  { from: { x: 215, y: 124 }, to: { x: 385, y: 124 } },
                  ...(e.transferred === 2
                    ? [{ from: { x: 215, y: 160 }, to: { x: 385, y: 160 } }]
                    : []),
                ];
        return (0, x.jsx)(`g`, {
          children: t.map(({ from: e, to: t }, n) => {
            let r = { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
            return (0, x.jsxs)(
              `g`,
              {
                children: [
                  (0, x.jsx)(v, {
                    anchor: e,
                    color: E,
                    maxLength: Math.hypot(t.x - e.x, t.y - e.y),
                    minLength: Math.hypot(t.x - e.x, t.y - e.y),
                    size: 1,
                    strokeWidth: 2.4,
                    toward: t,
                  }),
                  (0, x.jsx)(A, { ...r }),
                ],
              },
              `transfer-${n}`,
            );
          }),
        });
      }),
      (L = ({ atoms: e, formed: t }) => {
        if (!t) return null;
        let n = e.filter((e) => e.kind === `metal`),
          r = e.filter((e) => e.kind === `nonmetal`),
          i = n.flatMap((e) => r.map((t) => ({ cation: e, anion: t })));
        return (0, x.jsxs)(`g`, {
          "aria-hidden": `true`,
          children: [
            i.map(({ anion: e, cation: t }, n) => {
              let r = (t.cx + e.cx) / 2,
                i = 218 + n * 18;
              return (0, x.jsxs)(
                `g`,
                {
                  children: [
                    (0, x.jsx)(v, {
                      anchor: { x: r - 24, y: i },
                      color: D,
                      maxLength: 20,
                      minLength: 20,
                      size: 1,
                      strokeWidth: 2,
                      toward: { x: r, y: i },
                    }),
                    (0, x.jsx)(v, {
                      anchor: { x: r + 24, y: i },
                      color: D,
                      maxLength: 20,
                      minLength: 20,
                      size: 1,
                      strokeWidth: 2,
                      toward: { x: r, y: i },
                    }),
                  ],
                },
                `attraction-${n}`,
              );
            }),
            [28, 40, 52, 548, 560, 572].map((e) =>
              (0, x.jsx)(
                `circle`,
                { cx: e, cy: 228, r: 2.2, fill: D },
                `repeat-${e}`,
              ),
            ),
          ],
        });
      }),
      (R = ({ presentationMode: e, values: r }) => {
        let a = i(),
          o = b(r),
          s = N(o),
          c = o.stage === 2,
          l = P(a, o),
          u = a.formatMessage(
            {
              defaultMessage: `{formula}, {stage}. {cationCount} metal atom or ion with {metalValence} starting valence electron(s); {anionCount} nonmetal atom or ion with {nonmetalValence} starting valence electron(s). {transferred, plural, one {# electron transfers} other {# electrons transfer}} from metal to nonmetal. The final charges are {cationCharge} and {anionCharge}, with a neutral {cationCount} to {anionCount} ratio.`,
              id: `learningBlock.ionicBondFormation.visual.aria`,
            },
            {
              anionCharge: O(a, o.anionCharge),
              anionCount: o.anionCount,
              cationCharge: O(a, o.cationCharge),
              cationCount: o.cationCount,
              formula: o.formula,
              metalValence: o.metalValence,
              nonmetalValence: o.nonmetalValence,
              stage: l,
              transferred: o.transferred,
            },
          );
        if (e === `thumbnail`) {
          let e = s.length === 3,
            t = s.map((t, n) => ({
              ...t,
              cx: e ? 20 + n * 30 : 27 + n * 46,
              cy: 46,
            })),
            n = e ? 11 : 16,
            r = t.filter((e) => e.kind === `metal`),
            i = t.filter((e) => e.kind === `nonmetal`),
            a =
              o.cationCount === 2
                ? r.map((e) => ({ from: e, to: i[0] }))
                : o.anionCount === 2
                  ? i.map((e) => ({ from: r[0], to: e }))
                  : Array.from({ length: o.transferred }, () => ({
                      from: r[0],
                      to: i[0],
                    }));
          return (0, x.jsx)(`div`, {
            "aria-label": u,
            className: `flex h-full w-full items-center justify-center p-1`,
            role: `img`,
            children: (0, x.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 100 100`,
              children: [
                t.map((e, t) => {
                  let r = e.kind === `metal`,
                    i = r ? o.metalValence : o.nonmetalValence,
                    a = r && o.stage === 1 ? 0 : i;
                  return (0, x.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, x.jsx)(`circle`, {
                          cx: e.cx,
                          cy: e.cy,
                          r: n,
                          fill: `none`,
                          stroke: r ? D : T,
                          strokeOpacity: c ? 0.8 : 0.5,
                          strokeWidth: 1.4,
                        }),
                        r &&
                          Array.from({ length: 8 }, (t, r) =>
                            (0, x.jsx)(
                              A,
                              {
                                color: D,
                                size: 1.2,
                                strokeWidth: 1,
                                ...k(e.cx, e.cy, r, n * 0.68),
                              },
                              `thumbnail-inner-${r}`,
                            ),
                          ),
                        !c &&
                          Array.from({ length: a }, (t, i) => {
                            let a = k(e.cx, e.cy, i, n);
                            return r
                              ? (0, x.jsx)(
                                  A,
                                  { size: 1.6, strokeWidth: 1.2, ...a },
                                  `thumbnail-outer-${i}`,
                                )
                              : (0, x.jsx)(
                                  `circle`,
                                  { cx: a.x, cy: a.y, r: 1.6, fill: T },
                                  `thumbnail-dot-${i}`,
                                );
                          }),
                        c &&
                          !r &&
                          Array.from({ length: 8 }, (t, r) => {
                            let i = k(e.cx, e.cy, r, n);
                            return r < o.nonmetalValence
                              ? (0, x.jsx)(
                                  `circle`,
                                  { cx: i.x, cy: i.y, r: 1.6, fill: T },
                                  `thumbnail-dot-${r}`,
                                )
                              : (0, x.jsx)(
                                  A,
                                  { size: 1.5, strokeWidth: 1.1, ...i },
                                  `thumbnail-gained-${r}`,
                                );
                          }),
                      ],
                    },
                    `thumbnail-${e.kind}-${t}`,
                  );
                }),
                o.stage === 1 &&
                  a.map(({ from: e, to: t }, r) => {
                    let i = 72 + r * 8,
                      a = (e.cx + t.cx) / 2;
                    return (0, x.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, x.jsx)(v, {
                            anchor: { x: e.cx + n * 0.75, y: i },
                            color: E,
                            maxLength: Math.max(5, t.cx - e.cx - n * 1.6),
                            minLength: Math.max(5, t.cx - e.cx - n * 1.6),
                            size: 1,
                            strokeWidth: 1.2,
                            toward: { x: t.cx - n * 0.75, y: i },
                          }),
                          (0, x.jsx)(A, {
                            size: 1.4,
                            strokeWidth: 1.1,
                            x: a,
                            y: i,
                          }),
                        ],
                      },
                      `thumbnail-transfer-${r}`,
                    );
                  }),
                c &&
                  r.flatMap((e, t) =>
                    i.map((n, r) => {
                      let i = (e.cx + n.cx) / 2,
                        a = 73 + (t + r) * 8;
                      return (0, x.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, x.jsx)(v, {
                              anchor: { x: i - 8, y: a },
                              color: D,
                              maxLength: 6,
                              minLength: 6,
                              size: 1,
                              strokeWidth: 1.2,
                              toward: { x: i, y: a },
                            }),
                            (0, x.jsx)(v, {
                              anchor: { x: i + 8, y: a },
                              color: D,
                              maxLength: 6,
                              minLength: 6,
                              size: 1,
                              strokeWidth: 1.2,
                              toward: { x: i, y: a },
                            }),
                          ],
                        },
                        `thumbnail-attraction-${t}-${r}`,
                      );
                    }),
                  ),
              ],
            }),
          });
        }
        return (0, x.jsxs)(`div`, {
          "aria-label": u,
          className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center px-6 pb-6`,
          role: `img`,
          children: [
            (0, x.jsxs)(`div`, {
              className: `relative aspect-[15/7] w-full max-w-[620px]`,
              children: [
                (0, x.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `h-full w-full`,
                  viewBox: `0 0 600 280`,
                  children: [
                    s.map((e, t) =>
                      (0, x.jsx)(F, { atom: e, state: o }, `${e.kind}-${t}`),
                    ),
                    (0, x.jsx)(I, { state: o }),
                    (0, x.jsx)(L, { atoms: s, formed: c }),
                  ],
                }),
                s.map((e, n) => {
                  let r = e.kind === `metal`,
                    i = r ? o.metal : o.nonmetal,
                    s = r ? o.cationCharge : o.anionCharge;
                  return (0, x.jsxs)(
                    `div`,
                    {
                      className: `pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 items-start gap-0.5`,
                      style: {
                        left: `${(e.cx / 600) * 100}%`,
                        top: `${(e.cy / 280) * 100}%`,
                      },
                      children: [
                        (0, x.jsx)(`span`, {
                          className: `text-token-text-primary text-lg font-semibold`,
                          children: i,
                        }),
                        c &&
                          (0, x.jsx)(`span`, {
                            className: t(
                              `text-xs font-semibold`,
                              r
                                ? `text-[color:var(--learning-block-color-secondary)]`
                                : `text-[color:var(--learning-block-color-primary)]`,
                            ),
                            children: O(a, s),
                          }),
                      ],
                    },
                    `label-${e.kind}-${n}`,
                  );
                }),
              ],
            }),
            (0, x.jsxs)(`div`, {
              className: `flex min-h-10 w-full max-w-[620px] flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs`,
              children: [
                (0, x.jsxs)(`span`, {
                  className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                  children: [
                    (0, x.jsx)(`span`, {
                      className: `size-2 rounded-full bg-[color:var(--learning-block-color-primary)]`,
                    }),
                    (0, x.jsx)(n, {
                      defaultMessage: `nonmetal electron`,
                      id: `learningBlock.ionicBondFormation.legend.dot`,
                    }),
                  ],
                }),
                (0, x.jsxs)(`span`, {
                  className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                  children: [
                    (0, x.jsxs)(`span`, {
                      className: `inline-flex items-center gap-0.5 font-semibold`,
                      children: [
                        (0, x.jsx)(`span`, {
                          className: `text-[color:var(--learning-block-accent)]`,
                          children: `×`,
                        }),
                        (0, x.jsx)(`span`, {
                          className: `text-[color:var(--learning-block-color-secondary)]`,
                          children: `×`,
                        }),
                      ],
                    }),
                    (0, x.jsx)(n, {
                      defaultMessage: `metal: outer / full shell`,
                      id: `learningBlock.ionicBondFormation.legend.cross`,
                    }),
                  ],
                }),
                c &&
                  (0, x.jsxs)(`span`, {
                    className: `text-token-text-secondary inline-flex items-center gap-1`,
                    children: [
                      (0, x.jsx)(`span`, {
                        className: `font-semibold text-[color:var(--learning-block-color-secondary)]`,
                        children: `··· ⇢⇠`,
                      }),
                      (0, x.jsx)(n, {
                        defaultMessage: `repeating ion attraction`,
                        id: `learningBlock.ionicBondFormation.legend.lattice`,
                      }),
                    ],
                  }),
              ],
            }),
          ],
        });
      }),
      (z = ({ setValues: e, values: t }) => {
        let r = i(),
          a = b(t),
          o = C.indexOf(a.compound),
          c = m([
            {
              label: r.formatMessage({
                defaultMessage: `Atoms`,
                id: `learningBlock.ionicBondFormation.controls.stage.atoms`,
              }),
              value: 0,
            },
            {
              label: r.formatMessage({
                defaultMessage: `Transfer`,
                id: `learningBlock.ionicBondFormation.controls.stage.transfer`,
              }),
              value: 1,
            },
            {
              label: r.formatMessage({
                defaultMessage: `Ions`,
                id: `learningBlock.ionicBondFormation.controls.stage.ions`,
              }),
              value: 2,
            },
          ]);
        return (0, x.jsx)(d, {
          screenReaderContent: (0, x.jsx)(n, {
            defaultMessage: `Choose an ionic compound, then move through neutral atoms, electron transfer, and formed ions.`,
            id: `learningBlock.ionicBondFormation.controls.description`,
          }),
          children: (0, x.jsx)(g, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  defaultMessage: `Ionic compound`,
                  id: `learningBlock.ionicBondFormation.controls.compound`,
                }),
                max: 3,
                min: 0,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, compound: C[Math.round(t)] }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                options: S,
                step: 1,
                value: o,
                variable: r.formatMessage({
                  defaultMessage: `Compound`,
                  id: `learningBlock.ionicBondFormation.controls.compound.visible`,
                }),
                variableFormat: `text`,
              },
              {
                ariaLabel: r.formatMessage({
                  defaultMessage: `Bond formation stage`,
                  id: `learningBlock.ionicBondFormation.controls.stage`,
                }),
                max: 2,
                min: 0,
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, stage: Math.round(t) }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                options: c,
                step: 1,
                value: a.stage,
                variable: r.formatMessage({
                  defaultMessage: `Stage`,
                  id: `learningBlock.ionicBondFormation.controls.stage.visible`,
                }),
                variableFormat: `text`,
              },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        let t = i(),
          r = b(e),
          a = P(t, r);
        return (0, x.jsxs)(f, {
          reserveLines: 3,
          children: [
            (0, x.jsx)(u, { variant: `title`, children: a }),
            (0, x.jsx)(u, {
              children:
                r.stage === 0
                  ? (0, x.jsx)(n, {
                      defaultMessage: `{metal}: {metalValence} outer; {nonmetal}: {nonmetalValence} outer.`,
                      id: `learningBlock.ionicBondFormation.caption.neutral`,
                      values: {
                        metal: r.metal,
                        metalValence: r.metalValence,
                        nonmetal: r.nonmetal,
                        nonmetalValence: r.nonmetalValence,
                      },
                    })
                  : r.stage === 1
                    ? (0, x.jsx)(n, {
                        defaultMessage: `{transferred, plural, one {# metal electron} other {# metal electrons}} → {target}; none are created or lost.`,
                        id: `learningBlock.ionicBondFormation.caption.transfer`,
                        values: {
                          target:
                            r.anionCount === 2
                              ? t.formatMessage(
                                  {
                                    defaultMessage: `two {symbol} atoms`,
                                    id: `learningBlock.ionicBondFormation.caption.twoAtoms`,
                                  },
                                  { symbol: r.nonmetal },
                                )
                              : r.nonmetal,
                          transferred: r.transferred,
                        },
                      })
                    : (0, x.jsx)(n, {
                        defaultMessage: `{cationCount} {cation} + {anionCount} {anion} → {formula}; unlike ions attract throughout the lattice.`,
                        id: `learningBlock.ionicBondFormation.caption.ions`,
                        values: {
                          anion: `${r.nonmetal}${O(t, r.anionCharge)}`,
                          anionCount: r.anionCount,
                          cation: `${r.metal}${O(t, r.cationCharge)}`,
                          cationCount: r.cationCount,
                          formula: r.formula,
                        },
                      }),
            }),
          ],
        });
      }));
  }))();
}
V();
export {
  B as IonicBondFormationCaption,
  z as IonicBondFormationControls,
  R as IonicBondFormationVisualization,
};
//# sourceMappingURL=visualization-55d23cefc59f.js.map
