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
  n as _,
  t as v,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as y, t as b } from "./learning-block-image-icon-22e99e57012f.js";
import { n as x, t as S } from "./svg-arrow-110061980a04.js";
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `image-icon-building-v1@3x-413cf9fe2b59.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T;
function E() {
  return (E = e(() => {
    T =
      `` +
      new URL(
        `image-icon-house-v1@3x-a3b4234d0670.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var D;
function O() {
  return (O = e(() => {
    D =
      `` +
      new URL(
        `image-icon-tree-healthy-v1@3x-f5f508388562.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var k;
function A() {
  return (A = e(() => {
    (w(),
      E(),
      O(),
      (k = {
        building: { colorMode: `semantic`, source: C },
        house: { colorMode: `semantic`, source: T },
        tree: { colorMode: `semantic`, source: D },
      }));
  }))();
}
var j, M, N;
function P() {
  return (P = e(() => {
    ((j = [
      {
        evapotranspiration: 40,
        runoff: 10,
        shallowInfiltration: 25,
        deepInfiltration: 25,
      },
      {
        evapotranspiration: 38,
        runoff: 20,
        shallowInfiltration: 21,
        deepInfiltration: 21,
      },
      {
        evapotranspiration: 35,
        runoff: 30,
        shallowInfiltration: 20,
        deepInfiltration: 15,
      },
      {
        evapotranspiration: 30,
        runoff: 55,
        shallowInfiltration: 10,
        deepInfiltration: 5,
      },
    ]),
      (M = (e) => ({
        coverIndex: Number.isFinite(e.coverIndex)
          ? Math.min(j.length - 1, Math.max(0, Math.round(e.coverIndex)))
          : 0,
      })),
      (N = (e) => j[M(e).coverIndex] ?? j[0]));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (o(),
      n(),
      v(),
      s(),
      d(),
      p(),
      y(),
      h(),
      x(),
      A(),
      P(),
      (F = i()),
      (I = (e) => [
        e.formatMessage({
          id: `learningBlock.urbanization.cover.natural`,
          defaultMessage: `Natural ground cover`,
        }),
        e.formatMessage({
          id: `learningBlock.urbanization.cover.low`,
          defaultMessage: `10-20% impervious surface`,
        }),
        e.formatMessage({
          id: `learningBlock.urbanization.cover.moderate`,
          defaultMessage: `35-50% impervious surface`,
        }),
        e.formatMessage({
          id: `learningBlock.urbanization.cover.high`,
          defaultMessage: `75-100% impervious surface`,
        }),
      ]),
      (L = (e) => [
        e.formatMessage({
          id: `learningBlock.urbanization.cover.compactNatural`,
          defaultMessage: `Natural`,
        }),
        e.formatMessage({
          id: `learningBlock.urbanization.cover.compactLow`,
          defaultMessage: `10-20% imperv.`,
        }),
        e.formatMessage({
          id: `learningBlock.urbanization.cover.compactModerate`,
          defaultMessage: `35-50% imperv.`,
        }),
        e.formatMessage({
          id: `learningBlock.urbanization.cover.compactHigh`,
          defaultMessage: `75-100% imperv.`,
        }),
      ]),
      (R = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: 0,
        })),
      (z = 149),
      (B = 143 / 3),
      (V = 186 / 234),
      (H = ({ x: e, scale: t = 1 }) =>
        (0, F.jsx)(`g`, {
          transform: `translate(${e} ${z - B * t}) scale(${t})`,
          children: (0, F.jsx)(b, { asset: k.tree, height: 56, width: 34 }),
        })),
      (U = ({ x: e }) =>
        (0, F.jsx)(`g`, {
          transform: `translate(${e} 111.66666666666666)`,
          children: (0, F.jsx)(b, { asset: k.house, height: 45, width: 41 }),
        })),
      (W = ({ x: e, height: t }) =>
        (0, F.jsx)(`g`, {
          transform: `translate(${e} ${z - V * t})`,
          children: (0, F.jsx)(b, { asset: k.building, height: t, width: 32 }),
        })),
      (G = ({ balance: e, coverIndex: t, wide: n }) => {
        let r = n ? 680 : 360,
          i = n ? 32 : 24,
          a = r - i,
          o = r / 2,
          s = n
            ? [62, 112, 164, 216, 268, 412, 464, 516, 568, 618]
            : [53, 94, 136, 219, 260, 302];
        return (0, F.jsxs)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 ${r} 276`,
          preserveAspectRatio: `xMidYMid meet`,
          className: `absolute inset-0 h-full w-full`,
          children: [
            (0, F.jsx)(`path`, {
              d: `M${i} ${z}H${a}V244H${i}Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 10%, var(--bg-primary))`,
            }),
            (0, F.jsx)(g, {
              from: { x: i + 1, y: z },
              to: { x: a - 1, y: z },
              color: `var(--text-tertiary)`,
              strokeWidth: 2,
              opacity: 0.8,
            }),
            (0, F.jsx)(g, {
              from: { x: i + 8, y: 218 },
              to: { x: a - 8, y: 218 },
              color: `var(--learning-block-color-companion)`,
              strokeWidth: 1.5,
              opacity: 0.5,
              dashArray: `4 4`,
            }),
            s.map((e, t) =>
              (0, F.jsx)(
                g,
                {
                  from: { x: e, y: 61 + (t % 2) * 5 },
                  to: { x: e - 4, y: 72 + (t % 2) * 5 },
                  color: `var(--learning-block-color-companion)`,
                  strokeWidth: 2,
                  opacity: 0.6,
                },
                e,
              ),
            ),
            t === 0
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(H, { x: n ? 42 : 35, scale: 0.88 }),
                    (0, F.jsx)(H, { x: n ? 191 : 94 }),
                    (0, F.jsx)(H, { x: n ? 438 : 214, scale: 0.92 }),
                    (0, F.jsx)(H, { x: n ? 603 : 285, scale: 1.02 }),
                  ],
                })
              : null,
            t === 1
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(H, { x: n ? 42 : 32, scale: 0.83 }),
                    (0, F.jsx)(U, { x: n ? 191 : 94 }),
                    (0, F.jsx)(H, { x: n ? 438 : 211, scale: 0.93 }),
                    (0, F.jsx)(H, { x: n ? 603 : 286, scale: 0.84 }),
                  ],
                })
              : null,
            t === 2
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(U, { x: n ? 44 : 37 }),
                    (0, F.jsx)(U, { x: n ? 190 : 90 }),
                    (0, F.jsx)(H, { x: n ? 439 : 214, scale: 0.8 }),
                    (0, F.jsx)(U, { x: n ? 593 : 279 }),
                  ],
                })
              : null,
            t === 3
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(W, { x: n ? 40 : 31, height: 71 }),
                    (0, F.jsx)(W, { x: n ? 83 : 69, height: 51 }),
                    (0, F.jsx)(U, { x: n ? 190 : 107 }),
                    (0, F.jsx)(W, { x: n ? 427 : 215, height: 77 }),
                    (0, F.jsx)(W, { x: n ? 484 : 253, height: 58 }),
                    (0, F.jsx)(W, { x: n ? 600 : 291, height: 43 }),
                  ],
                })
              : null,
            t > 0
              ? (0, F.jsx)(g, {
                  from: { x: t === 1 ? (n ? 166 : 80) : i + 4, y: 149 },
                  to: { x: t === 1 ? (n ? 366 : 167) : a - 12, y: 149 },
                  color: `var(--text-secondary)`,
                  strokeWidth: 3 + t,
                  opacity: 0.65,
                })
              : null,
            (0, F.jsx)(`path`, {
              d: `M${a - 6} 145c4 5 4 11 0 16-4 5-4 11 0 16`,
              fill: `none`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: `3`,
              strokeLinecap: `round`,
            }),
            (0, F.jsx)(S, {
              anchor: { x: o, y: 143 },
              toward: { x: o, y: 58 },
              size: e.evapotranspiration / 55,
              minLength: 12,
              maxLength: 88,
              strokeWidth: 3.5,
              color: `var(--learning-block-color-secondary)`,
            }),
            (0, F.jsx)(S, {
              anchor: { x: o + (n ? 56 : 30), y: 141 },
              toward: { x: a - 4, y: 141 },
              size: e.runoff / 55,
              minLength: 12,
              maxLength: n ? 244 : 88,
              strokeWidth: 3.5,
              color: `var(--learning-block-color-primary)`,
            }),
            (0, F.jsx)(S, {
              anchor: { x: o - 6, y: 173 },
              toward: { x: n ? 116 : 75, y: 220 },
              size: e.shallowInfiltration / 55,
              minLength: 12,
              maxLength: n ? 154 : 82,
              strokeWidth: 3.5,
              color: `var(--learning-block-color-companion)`,
            }),
            (0, F.jsx)(S, {
              anchor: { x: o + 8, y: 171 },
              toward: { x: o + 8, y: 232 },
              size: e.deepInfiltration / 55,
              minLength: 12,
              maxLength: 58,
              strokeWidth: 3.5,
              color: `var(--learning-block-color-third)`,
            }),
          ],
        });
      }),
      (K = ({ balance: e, coverIndex: t }) =>
        (0, F.jsxs)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 100 100`,
          preserveAspectRatio: `xMidYMid meet`,
          className: `absolute inset-0 h-full w-full`,
          children: [
            (0, F.jsx)(`path`, {
              d: `M7 48H93V94H7Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-secondary) 12%, var(--bg-primary))`,
            }),
            (0, F.jsx)(g, {
              from: { x: 8, y: 48 },
              to: { x: 92, y: 48 },
              color: `var(--text-tertiary)`,
              strokeWidth: 1.8,
              opacity: 0.85,
            }),
            [20, 37, 63, 80].map((e, t) =>
              (0, F.jsx)(
                g,
                {
                  from: { x: e, y: 8 + (t % 2) * 3 },
                  to: { x: e - 2, y: 15 + (t % 2) * 3 },
                  color: `var(--learning-block-color-companion)`,
                  strokeWidth: 1.8,
                  opacity: 0.65,
                },
                e,
              ),
            ),
            t === 0
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(`circle`, {
                      cx: `19`,
                      cy: `36`,
                      r: `8`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                    (0, F.jsx)(`circle`, {
                      cx: `36`,
                      cy: `32`,
                      r: `9`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                    (0, F.jsx)(`circle`, {
                      cx: `66`,
                      cy: `33`,
                      r: `9`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                    (0, F.jsx)(`circle`, {
                      cx: `82`,
                      cy: `36`,
                      r: `8`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                  ],
                })
              : null,
            t === 1
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(`circle`, {
                      cx: `18`,
                      cy: `36`,
                      r: `8`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                    (0, F.jsx)(`path`, {
                      d: `M28 47V35l9-8 9 8v12Z`,
                      fill: `var(--bg-primary)`,
                      stroke: `var(--text-secondary)`,
                      strokeWidth: `1.7`,
                    }),
                    (0, F.jsx)(`circle`, {
                      cx: `69`,
                      cy: `33`,
                      r: `9`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                    (0, F.jsx)(`circle`, {
                      cx: `83`,
                      cy: `36`,
                      r: `8`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                  ],
                })
              : null,
            t === 2
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(`path`, {
                      d: `M9 47V35l8-7 8 7v12Zm20 0V34l9-8 9 8v13Z`,
                      fill: `var(--bg-primary)`,
                      stroke: `var(--text-secondary)`,
                      strokeWidth: `1.7`,
                    }),
                    (0, F.jsx)(`circle`, {
                      cx: `65`,
                      cy: `36`,
                      r: `8`,
                      fill: `var(--learning-block-color-secondary)`,
                    }),
                    (0, F.jsx)(`path`, {
                      d: `M75 47V35l8-7 8 7v12Z`,
                      fill: `var(--bg-primary)`,
                      stroke: `var(--text-secondary)`,
                      strokeWidth: `1.7`,
                    }),
                  ],
                })
              : null,
            t === 3
              ? (0, F.jsx)(F.Fragment, {
                  children: (0, F.jsx)(`path`, {
                    d: `M9 47V24h12v23Zm16 0V31h10v16Zm4 0V35l8-7 8 7v12Zm30 0V21h13v26Zm17 0V30h13v17Z`,
                    fill: `var(--bg-secondary)`,
                    stroke: `var(--text-tertiary)`,
                    strokeWidth: `1.6`,
                  }),
                })
              : null,
            (0, F.jsx)(`path`, {
              d: `M91 46c3 4 3 8 0 12`,
              fill: `none`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: `2`,
              strokeLinecap: `round`,
            }),
            (0, F.jsx)(S, {
              anchor: { x: 50, y: 45 },
              toward: { x: 50, y: 18 },
              size: e.evapotranspiration / 55,
              minLength: 5,
              maxLength: 23,
              strokeWidth: 2.2,
              color: `var(--learning-block-color-secondary)`,
            }),
            (0, F.jsx)(S, {
              anchor: { x: 60, y: 43 },
              toward: { x: 91, y: 43 },
              size: e.runoff / 55,
              minLength: 5,
              maxLength: 23,
              strokeWidth: 2.2,
              color: `var(--learning-block-color-primary)`,
            }),
            (0, F.jsx)(S, {
              anchor: { x: 46, y: 61 },
              toward: { x: 20, y: 82 },
              size: e.shallowInfiltration / 55,
              minLength: 5,
              maxLength: 23,
              strokeWidth: 2.2,
              color: `var(--learning-block-color-companion)`,
            }),
            (0, F.jsx)(S, {
              anchor: { x: 53, y: 60 },
              toward: { x: 53, y: 91 },
              size: e.deepInfiltration / 55,
              minLength: 5,
              maxLength: 23,
              strokeWidth: 2.2,
              color: `var(--learning-block-color-third)`,
            }),
          ],
        })),
      (q = ({ className: e, label: t, style: n, value: r }) =>
        (0, F.jsxs)(`div`, {
          className: `absolute text-xs font-semibold ${e}`,
          style: n,
          children: [
            (0, F.jsx)(`span`, {
              className: `text-token-text-primary`,
              children: r,
            }),
            ` `,
            (0, F.jsx)(`span`, {
              className: `text-token-text-secondary`,
              children: t,
            }),
          ],
        })),
      (J = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = M(e),
          o = N(a),
          s = I(i)[a.coverIndex],
          c = n === `thumbnail`,
          { isWideLayout: l, visualizationRef: u } = _({
            disabled: n === `thumbnail`,
            minWidth: 448,
          }),
          d = i.formatMessage({
            id: `learningBlock.urbanization.flow.evapotranspiration`,
            defaultMessage: `evapotranspiration`,
          }),
          f = i.formatMessage({
            id: `learningBlock.urbanization.flow.runoffToStream`,
            defaultMessage: `runoff to stream`,
          }),
          p = i.formatMessage({
            id: `learningBlock.urbanization.flow.shallow`,
            defaultMessage: `shallow infiltration`,
          }),
          m = i.formatMessage({
            id: `learningBlock.urbanization.flow.deep`,
            defaultMessage: `deep infiltration`,
          }),
          h = R(i, o.evapotranspiration),
          g = R(i, o.runoff),
          v = R(i, o.shallowInfiltration),
          y = R(i, o.deepInfiltration),
          b = i.formatMessage(
            {
              id: `learningBlock.urbanization.visualizationAria`,
              defaultMessage: `{cover}. The same rainfall is divided into {et} evapotranspiration, {runoff} surface runoff toward a stream, {shallow} shallow infiltration, and {deep} deep infiltration. The percentages are illustrative.`,
            },
            { cover: s, et: h, runoff: g, shallow: v, deep: y },
          );
        return (0, F.jsx)(`div`, {
          ref: u,
          role: `img`,
          "aria-label": b,
          "data-urbanization-wide-scene": c ? void 0 : `true`,
          className: `text-token-text-primary relative mx-auto w-full max-w-[680px]`,
          style: { height: c ? 80 : 276 },
          children: c
            ? (0, F.jsx)(K, { balance: o, coverIndex: a.coverIndex })
            : (0, F.jsxs)(F.Fragment, {
                children: [
                  (0, F.jsx)(G, {
                    balance: o,
                    coverIndex: a.coverIndex,
                    wide: l,
                  }),
                  (0, F.jsx)(`div`, {
                    className: `text-token-text-tertiary absolute top-3 right-6 left-6 text-center text-xs font-semibold`,
                    children: (0, F.jsx)(t, {
                      id: `learningBlock.urbanization.rainfallIllustrative`,
                      defaultMessage: `100% rainfall · illustrative`,
                    }),
                  }),
                  (0, F.jsx)(q, {
                    className: `top-8 left-1/2 w-[220px] -translate-x-1/2 text-center`,
                    value: h,
                    label: d,
                  }),
                  (0, F.jsx)(q, {
                    className: `max-w-[170px] text-end`,
                    style: { right: l ? 40 : 48, top: 154 },
                    value: g,
                    label: f,
                  }),
                  (0, F.jsx)(q, {
                    className: `bottom-6 left-6 max-w-[148px]`,
                    value: v,
                    label: p,
                  }),
                  (0, F.jsx)(q, {
                    className: `right-6 bottom-6 max-w-[148px] text-end`,
                    value: y,
                    label: m,
                  }),
                ],
              }),
        });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = M(e),
          s = L(i),
          c = f(s.map((e, t) => ({ value: t, label: e })));
        return (0, F.jsx)(l, {
          screenReaderContent: (0, F.jsx)(t, {
            id: `learningBlock.urbanization.controlsDescription`,
            defaultMessage: `Select a land-cover state to compare how the same rainfall is divided among evapotranspiration, runoff, and infiltration.`,
          }),
          children: (0, F.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.urbanization.coverSelector`,
                  defaultMessage: `Land cover`,
                }),
                min: 0,
                max: 3,
                step: 1,
                value: o.coverIndex,
                options: c,
                onChange: (e) =>
                  n(
                    M({ coverIndex: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = M(e),
          i = N(n),
          a = R(t, i.shallowInfiltration + i.deepInfiltration),
          o = R(t, i.runoff),
          s =
            n.coverIndex === 3
              ? t.formatMessage(
                  {
                    id: `learningBlock.urbanization.caption.high`,
                    defaultMessage: `{runoff} runoff raises flood and water-quality risks; only {infiltration} infiltrates`,
                  },
                  { infiltration: a, runoff: o },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.urbanization.caption.balance`,
                    defaultMessage: `{infiltration} infiltrates; {runoff} becomes surface runoff`,
                  },
                  { infiltration: a, runoff: o },
                );
        return (0, F.jsx)(u, {
          reserveLines: 2,
          children: (0, F.jsx)(c, { content: s }),
        });
      }));
  }))();
}
Z();
export {
  X as UrbanizationCaption,
  Y as UrbanizationControls,
  J as UrbanizationVisualization,
};
//# sourceMappingURL=visualization-34bae108d40e.js.map
