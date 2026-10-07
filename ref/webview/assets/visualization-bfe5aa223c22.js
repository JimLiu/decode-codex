import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as ee, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as te, r as f } from "./learning-block-stroke-9948196f3e51.js";
import { a as p, n as ne } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as m, t as re } from "./type-72629e85a720.js";
var h, g, _, v, ie, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (re(),
      (h = m.parameters.runTimeMinutes),
      (g = m.parameters.fragmentSizeBasePairs),
      (_ = { ...h, min: 0 }),
      (v = { baseMin: _.min, baseMax: h.max, step: 1 }),
      (ie = { baseMin: g.min, baseMax: g.max, step: 50 }),
      (y = [2e3, 1500, 1e3, 700, 500, 300, 200, 100]),
      (b = 0.3),
      (x = (e, t, n) => Math.min(Math.max(e, t), n)),
      (S = (e, t, n, r) => x(Number.isFinite(e) ? e : t, n, r)),
      (C = (e, t, n, r) => Math.round(S(e, t, n, r))),
      (w = (e) => ({
        runTimeMinutes: C(e.runTimeMinutes, _.defaultValue, _.min, _.max),
        fragmentSizeBasePairs: C(
          e.fragmentSizeBasePairs,
          g.defaultValue,
          g.min,
          g.max,
        ),
      })),
      (T = (e) => {
        let t = C(e, g.defaultValue, g.min, g.max),
          n = Math.log10(g.min),
          r = Math.log10(g.max),
          i = (Math.log10(t) - n) / (r - n);
        return b + (1 - i) * 0.7;
      }),
      (E = (e, t) => {
        let n = C(t, _.defaultValue, _.min, _.max);
        return x((n / h.max) * T(e), 0, 1);
      }),
      (D = (e) => {
        let t = C(e, g.defaultValue, g.min, g.max),
          n = y.find((e) => e <= t) ?? y.at(-1),
          r = y.filter((e) => e >= t).at(-1) ?? y[0];
        return n === r ? [n] : [r, n];
      }),
      (O = (e) => {
        let t = w(e);
        return {
          safeValues: t,
          sampleMigrationRatio: E(t.fragmentSizeBasePairs, t.runTimeMinutes),
          ladderBands: y.map((e) => ({
            fragmentSizeBasePairs: e,
            migrationRatio: E(e, t.runTimeMinutes),
          })),
          nearestLadderSizes: D(t.fragmentSizeBasePairs),
        };
      }));
  }))();
}
var A,
  j,
  ae,
  oe,
  se,
  ce,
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
  le,
  q,
  J,
  Y,
  ue,
  de,
  X,
  fe,
  pe,
  Z,
  Q,
  $,
  me,
  he,
  ge;
function _e() {
  return (_e = e(() => {
    (o(),
      (A = r()),
      t(),
      s(),
      ne(),
      ee(),
      te(),
      k(),
      (j = i()),
      (ae = _),
      (oe = g),
      (se = v),
      (ce = ie),
      (M = 360),
      (N = 320),
      (P = M / 2),
      (F = { x: 72, y: 56, width: 216, height: 208 }),
      (I = 88),
      (L = 272),
      (R = 32),
      (z = 288),
      (B = 22),
      (V = 303),
      (H = 58),
      (U = 96),
      (W = 40),
      (G = 116),
      (K = 112),
      (le = 128),
      (q = 128),
      (J = 232),
      (Y = 4),
      (ue = 128),
      (de = 244),
      (X = 8),
      (fe = 4),
      (pe = new Set([2e3, 700, 100])),
      (Z = (e) => K + e * le),
      (Q = (e, t) => `${e.formatNumber(Math.round(t))} bp`),
      ($ = (e) => Math.round(e).toString()),
      (me = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = O(e),
          i = t.formatNumber(Math.round(r.safeValues.fragmentSizeBasePairs)),
          a = t.formatList(
            r.nearestLadderSizes.map((e) => Q(t, e)),
            { type: `conjunction`, style: `long` },
          ),
          o =
            r.safeValues.runTimeMinutes === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.dnaGelFragmentMigration.loadedCaption`,
                    defaultMessage: `The {fragmentSizeBasePairs} {basePairUnit} sample remains in its well beside the negative electrode.`,
                  },
                  { fragmentSizeBasePairs: i, basePairUnit: `bp` },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.dnaGelFragmentMigration.runningCaption`,
                    defaultMessage: `After {runTimeMinutes, plural, one {# minute} other {# minutes}}, the {fragmentSizeBasePairs} {basePairUnit} sample has migrated toward the positive electrode, nearest the {nearestLadder} ladder {ladderBandCount, plural, one {band} other {bands}}.`,
                  },
                  {
                    runTimeMinutes: Math.round(r.safeValues.runTimeMinutes),
                    fragmentSizeBasePairs: i,
                    basePairUnit: `bp`,
                    nearestLadder: a,
                    ladderBandCount: r.nearestLadderSizes.length,
                  },
                );
        return (0, j.jsx)(u, { children: (0, j.jsx)(c, { children: o }) });
      }),
      (he = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          o = w(e),
          { inputSelectorProps: s } = p({
            allowed: ae,
            control: se,
            onChange: (e) => {
              (0, A.startTransition)(() => {
                r(
                  (t) => w({ ...t, runTimeMinutes: e }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: o.runTimeMinutes,
            valuesVersion: t,
          }),
          { inputSelectorProps: c } = p({
            allowed: oe,
            control: ce,
            onChange: (e) => {
              (0, A.startTransition)(() => {
                r(
                  (t) => w({ ...t, fragmentSizeBasePairs: e }),
                  a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              });
            },
            value: o.fragmentSizeBasePairs,
            valuesVersion: t,
          });
        return (0, j.jsx)(l, {
          children: (0, j.jsx)(d, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.dnaGelFragmentMigration.runTimeLabel`,
                  defaultMessage: `Run time`,
                }),
                variableFormat: `text`,
                unit: `min`,
                formatValueForInput: $,
                ...s,
              },
              {
                variable: i.formatMessage({
                  id: `learningBlock.dnaGelFragmentMigration.fragmentSizeLabel`,
                  defaultMessage: `DNA fragment size`,
                }),
                variableFormat: `text`,
                unit: `bp`,
                formatValueForInput: $,
                ...c,
              },
            ],
          }),
        });
      }),
      (ge = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = O((0, A.useDeferredValue)(e)),
          a = t === `thumbnail`,
          o = Z(i.sampleMigrationRatio),
          s = r.formatList(
            i.nearestLadderSizes.map((e) => Q(r, e)),
            { type: `conjunction`, style: `long` },
          ),
          c = i.safeValues.runTimeMinutes === 0,
          l = r.formatNumber(Math.round(i.safeValues.fragmentSizeBasePairs)),
          u = c
            ? r.formatMessage(
                {
                  id: `learningBlock.dnaGelFragmentMigration.loadedVisualizationDescription`,
                  defaultMessage: `Agarose gel electrophoresis diagram before the run begins. The DNA ladder and the {fragmentSizeBasePairs} {basePairUnit} sample remain in wells beside the negative electrode.`,
                },
                { fragmentSizeBasePairs: l, basePairUnit: `bp` },
              )
            : r.formatMessage(
                {
                  id: `learningBlock.dnaGelFragmentMigration.runningVisualizationDescription`,
                  defaultMessage: `Agarose gel electrophoresis diagram after {runTimeMinutes, plural, one {# minute} other {# minutes}}. Negatively charged DNA has migrated from wells beside the negative electrode toward the positive electrode. The {fragmentSizeBasePairs} {basePairUnit} sample band is closest to {nearestLadder} on the DNA ladder. Smaller fragments have traveled farther.`,
                },
                {
                  runTimeMinutes: Math.round(i.safeValues.runTimeMinutes),
                  fragmentSizeBasePairs: l,
                  basePairUnit: `bp`,
                  nearestLadder: s,
                },
              ),
          ee = r.formatMessage({
            id: `learningBlock.dnaGelFragmentMigration.ladderLabel`,
            defaultMessage: `DNA ladder`,
          }),
          d = r.formatMessage({
            id: `learningBlock.dnaGelFragmentMigration.sampleLabel`,
            defaultMessage: `DNA sample`,
          });
        return (0, j.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${a ? `p-6` : `learning-block-wide-safe-spacing px-6 pt-6 pb-6`}`,
          children: (0, j.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${M} ${N}`,
            role: `img`,
            "aria-label": u,
            className: a
              ? `h-full max-h-none w-full max-w-none`
              : `h-auto max-h-[320px] w-full max-w-[360px]`,
            children: [
              (0, j.jsx)(`rect`, {
                x: F.x,
                y: F.y,
                width: F.width,
                height: F.height,
                rx: 10,
                fill: `var(--learning-block-accent)`,
                fillOpacity: 0.1,
              }),
              (0, j.jsxs)(`g`, {
                "aria-hidden": !0,
                children: [
                  (0, j.jsx)(f, {
                    from: { x: I, y: R },
                    to: { x: L, y: R },
                    color: `var(--blue-400)`,
                    strokeWidth: 4,
                  }),
                  (0, j.jsx)(f, {
                    from: { x: I, y: z },
                    to: { x: L, y: z },
                    color: `var(--red-400)`,
                    strokeWidth: 4,
                  }),
                ],
              }),
              a
                ? null
                : (0, j.jsxs)(j.Fragment, {
                    children: [
                      (0, j.jsx)(f, {
                        "data-dna-gel-polarity": `negative`,
                        from: { x: 175, y: B },
                        to: { x: 185, y: B },
                        color: `var(--blue-400)`,
                        strokeWidth: 2,
                      }),
                      (0, j.jsx)(`foreignObject`, {
                        x: q - U / 2,
                        y: H,
                        width: U,
                        height: W,
                        children: (0, j.jsx)(`div`, {
                          "data-dna-gel-lane-label": `ladder`,
                          lang: r.locale,
                          dir: `auto`,
                          className: `text-xs font-semibold`,
                          style: {
                            alignItems: `center`,
                            color: `var(--text-secondary)`,
                            display: `flex`,
                            height: `100%`,
                            hyphens: `auto`,
                            justifyContent: `center`,
                            overflowWrap: `anywhere`,
                            textAlign: `center`,
                            width: `100%`,
                          },
                          children: ee,
                        }),
                      }),
                      (0, j.jsx)(`foreignObject`, {
                        x: J - U / 2,
                        y: H,
                        width: U,
                        height: W,
                        children: (0, j.jsx)(`div`, {
                          "data-dna-gel-lane-label": `sample`,
                          lang: r.locale,
                          dir: `auto`,
                          className: `text-xs font-semibold`,
                          style: {
                            alignItems: `center`,
                            color: `var(--text-secondary)`,
                            display: `flex`,
                            height: `100%`,
                            hyphens: `auto`,
                            justifyContent: `center`,
                            overflowWrap: `anywhere`,
                            textAlign: `center`,
                            width: `100%`,
                          },
                          children: d,
                        }),
                      }),
                    ],
                  }),
              [q, J].map((e) =>
                (0, j.jsx)(
                  `path`,
                  {
                    d: `M ${e - 20} ${G} v -8 q 0 -4 4 -4 h 32 q 4 0 4 4 v 8`,
                    fill: `var(--bg-tooltip)`,
                    fillOpacity: 0.76,
                  },
                  e,
                ),
              ),
              i.ladderBands.map((e) => {
                let t = Z(e.migrationRatio),
                  n = i.nearestLadderSizes.includes(e.fragmentSizeBasePairs);
                return (0, j.jsxs)(
                  `g`,
                  {
                    children: [
                      !a && !c && pe.has(e.fragmentSizeBasePairs)
                        ? (0, j.jsx)(`text`, {
                            x: 100,
                            y: t + 3,
                            textAnchor: `end`,
                            className: n ? `text-xs font-semibold` : `text-xs`,
                            fill: `var(--text-secondary)`,
                            opacity: n ? 1 : 0.84,
                            children: Q(r, e.fragmentSizeBasePairs),
                          })
                        : null,
                      (0, j.jsx)(`rect`, {
                        x: 104,
                        y: t - Y / 2,
                        width: 48,
                        height: Y,
                        rx: 2,
                        fill: `var(--learning-block-accent)`,
                        opacity: n ? 0.94 : 0.66,
                      }),
                    ],
                  },
                  e.fragmentSizeBasePairs,
                );
              }),
              (0, j.jsx)(`rect`, {
                x: 208,
                y: o - Y / 2,
                width: 48,
                height: Y,
                rx: 2,
                fill: `var(--learning-block-accent)`,
                opacity: 0.94,
              }),
              a
                ? null
                : (0, j.jsxs)(j.Fragment, {
                    children: [
                      (0, j.jsx)(f, {
                        "data-dna-gel-migration-arrow": !0,
                        from: { x: P, y: ue },
                        to: { x: P, y: de },
                        variant: `roundedArrowAccent`,
                        color: `var(--text-secondary)`,
                        opacity: 0.72,
                        strokeWidth: 1.2,
                        arrowHeadLength: X,
                        arrowHeadHalfWidth: fe,
                      }),
                      (0, j.jsxs)(`g`, {
                        "data-dna-gel-polarity": `positive`,
                        children: [
                          (0, j.jsx)(f, {
                            from: { x: 175, y: V },
                            to: { x: 185, y: V },
                            color: `var(--red-400)`,
                            strokeWidth: 2,
                          }),
                          (0, j.jsx)(f, {
                            from: { x: P, y: 298 },
                            to: { x: P, y: 308 },
                            color: `var(--red-400)`,
                            strokeWidth: 2,
                          }),
                        ],
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
_e();
export {
  me as DnaGelFragmentMigrationCaption,
  he as DnaGelFragmentMigrationControls,
  ge as DnaGelFragmentMigrationVisualization,
};
//# sourceMappingURL=visualization-bfe5aa223c22.js.map
