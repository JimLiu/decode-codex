import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as c, r as l } from "./control-panel-8a714d48e044.js";
import { i as u, r as d } from "./format-number-input-b026fe0339b2.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./multivariable-scene-91f13d9a2cdf.js";
import { a as _, t as v } from "./multivariable-block-745e6f5db685.js";
import {
  a as y,
  i as b,
  o as x,
  r as S,
  t as C,
} from "./model-2e64cf87fd64.js";
var w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (s(),
      r(),
      _(),
      c(),
      p(),
      u(),
      h(),
      S(),
      y(),
      (w = a()),
      (T = t({
        title: {
          id: `learningBlock.multivariableLimitPaths.title`,
          defaultMessage: `Evaluating a multivariable limit`,
        },
        description: {
          id: `learningBlock.multivariableLimitPaths.description`,
          defaultMessage: `Compare unequal approach paths or shrink a full neighborhood around the origin`,
        },
        mode: {
          id: `learningBlock.multivariableLimitPaths.mode`,
          defaultMessage: `Limit behavior`,
        },
        exists: {
          id: `learningBlock.multivariableLimitPaths.option.exists`,
          defaultMessage: `Exists`,
        },
        dne: {
          id: `learningBlock.multivariableLimitPaths.option.dne`,
          defaultMessage: `DNE`,
        },
        path: {
          id: `learningBlock.multivariableLimitPaths.path`,
          defaultMessage: `Approach along`,
        },
        xAxisPath: {
          id: `learningBlock.multivariableLimitPaths.option.yZero`,
          defaultMessage: `y = 0`,
        },
        yAxisPath: {
          id: `learningBlock.multivariableLimitPaths.option.xZero`,
          defaultMessage: `x = 0`,
        },
        distance: {
          id: `learningBlock.multivariableLimitPaths.distance`,
          defaultMessage: `Distance from the origin`,
        },
        xCoordinate: {
          id: `learningBlock.multivariableLimitPaths.xCoordinate`,
          defaultMessage: `x coordinate along y equals zero`,
        },
        yCoordinate: {
          id: `learningBlock.multivariableLimitPaths.yCoordinate`,
          defaultMessage: `y coordinate along x equals zero`,
        },
        radiusTowardZero: {
          id: `learningBlock.multivariableLimitPaths.radiusTowardZero`,
          defaultMessage: `Radius {radius}; move right toward zero`,
        },
        coordinateTowardZero: {
          id: `learningBlock.multivariableLimitPaths.coordinateTowardZero`,
          defaultMessage: `{variable} {coordinate}; move right toward zero`,
        },
        dneVisualization: {
          id: `learningBlock.multivariableLimitPaths.dneVisualization`,
          defaultMessage: `Three-dimensional surface with an undefined origin. Along y equals zero the limiting height is 1; along x equals zero the limiting height is minus 1. On the selected path {path}, {variable} is {coordinate} and its limiting height is {value}. Different paths give different answers, so the limit does not exist.`,
        },
        existsVisualization: {
          id: `learningBlock.multivariableLimitPaths.existsVisualization`,
          defaultMessage: `Three-dimensional surface with a highlighted circle of radius {distance} around the origin. Substituting polar coordinates gives r squared times cosine squared theta times sine squared theta, with evaluated height {value}. As the entire neighborhood shrinks, every approach direction converges to height 0, so the limit exists.`,
        },
      })),
      (E = {
        key: `mode`,
        label: T.mode,
        min: 0,
        max: 1,
        step: 1,
        options: [
          { value: `exists`, label: T.exists },
          { value: `dne`, label: T.dne },
        ],
      }),
      (D = {
        key: `path`,
        label: T.path,
        min: 0,
        max: 1,
        step: 1,
        options: [
          { value: `y-zero`, label: T.xAxisPath },
          { value: `x-zero`, label: T.yAxisPath },
        ],
      }),
      (O = {
        key: `distance`,
        label: T.distance,
        variable: `r`,
        min: x.parameters.distance.min,
        max: x.parameters.distance.max,
        step: 0.01,
      }),
      (k = {
        title: T.title,
        description: T.description,
        fields: [E, D, O],
        analyze: C,
      }),
      (A = { "y-zero": T.xAxisPath, "x-zero": T.yAxisPath }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = C(e),
          a =
            r.mode === `exists`
              ? n.formatMessage(T.existsVisualization, {
                  distance: n.formatNumber(r.distance, {
                    maximumFractionDigits: 3,
                  }),
                  value: n.formatNumber(r.selectedValue, {
                    maximumFractionDigits: 3,
                  }),
                })
              : n.formatMessage(T.dneVisualization, {
                  path: n.formatMessage(A[r.path]),
                  variable: r.path === `y-zero` ? `x` : `y`,
                  coordinate: n.formatNumber(r.distance, {
                    maximumFractionDigits: 3,
                  }),
                  value: n.formatNumber(r.selectedValue, {
                    maximumFractionDigits: 3,
                  }),
                });
        return (0, w.jsx)(g, {
          ariaLabel: a,
          scene: r.scene,
          presentationMode: t,
        });
      }),
      (M = (e) => {
        "use forget";
        let t = b(e.values),
          r = i();
        if (t.mode === `exists`) {
          let i = d(r),
            a = x.parameters.distance.max;
          return (0, w.jsx)(l, {
            screenReaderContent: (0, w.jsx)(n, {
              id: `learningBlock.multivariableLimitPaths.existsControlsDescription`,
              defaultMessage: `Move the radius slider right to shrink every approach direction toward zero.`,
            }),
            children: (0, w.jsx)(m, {
              inputs: [
                {
                  min: 0,
                  max: 1,
                  step: 1,
                  value: 0,
                  ariaLabel: r.formatMessage(T.mode),
                  options: E.options?.map((e, t) => ({
                    value: t,
                    label: r.formatMessage(e.label),
                  })),
                  onChange: (t) =>
                    e.setValues(
                      (e) => ({ ...e, mode: t === 0 ? `exists` : `dne` }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
                f(
                  `distance`,
                  {
                    variable: `r`,
                    variableFormat: `katex`,
                    min: 0,
                    max: a,
                    step: O.step,
                  },
                  t,
                  e.setValues,
                  {
                    ...i,
                    value: a - t.distance,
                    displayValue: t.distance,
                    mapValue: (e) => a - e,
                    parseInputValue: (e) => a - i.parseInputValue(e),
                    ariaLabel: r.formatMessage(T.distance),
                    ariaValueText: r.formatMessage(T.radiusTowardZero, {
                      radius: r.formatNumber(t.distance, {
                        maximumFractionDigits: 3,
                      }),
                    }),
                  },
                ),
              ],
            }),
          });
        }
        let a = d(r),
          s = Math.min(t.distance, 1),
          c = t.path === `y-zero` ? `x` : `y`,
          u = t.path === `y-zero` ? T.xCoordinate : T.yCoordinate;
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(n, {
            id: `learningBlock.multivariableLimitPaths.dneControlsDescription`,
            defaultMessage: `Choose an approach path, then move its coordinate slider right from one toward zero.`,
          }),
          children: (0, w.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: 1,
                ariaLabel: r.formatMessage(T.mode),
                options: E.options?.map((e, t) => ({
                  value: t,
                  label: r.formatMessage(e.label),
                })),
                onChange: (t) =>
                  e.setValues(
                    (e) => ({ ...e, mode: t === 0 ? `exists` : `dne` }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: t.path === `y-zero` ? 0 : 1,
                ariaLabel: r.formatMessage(T.path),
                options: D.options?.map((e, t) => ({
                  value: t,
                  label: r.formatMessage(e.label),
                })),
                onChange: (t) =>
                  e.setValues(
                    (e) => ({ ...e, path: t === 0 ? `y-zero` : `x-zero` }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              f(
                `distance`,
                {
                  variable: c,
                  variableFormat: `katex`,
                  min: 0,
                  max: 1,
                  step: O.step,
                },
                t,
                e.setValues,
                {
                  ...a,
                  value: 1 - s,
                  displayValue: s,
                  mapValue: (e) => 1 - e,
                  parseInputValue: (e) => 1 - a.parseInputValue(e),
                  ariaLabel: r.formatMessage(u),
                  ariaValueText: r.formatMessage(T.coordinateTowardZero, {
                    variable: c,
                    coordinate: r.formatNumber(s, { maximumFractionDigits: 3 }),
                  }),
                },
              ),
            ],
          }),
        });
      }),
      (N = (e) =>
        (0, w.jsx)(v, {
          captionClassName: `text-base leading-6`,
          definition: k,
          ...e,
        })));
  }))();
}
P();
export {
  N as MultivariableLimitPathsCaption,
  M as MultivariableLimitPathsControls,
  j as MultivariableLimitPathsVisualization,
};
//# sourceMappingURL=visualization-ed60b461c89b.js.map
