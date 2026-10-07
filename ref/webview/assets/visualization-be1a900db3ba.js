import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./multivariable-scene-91f13d9a2cdf.js";
import { a as b, i as x } from "./multivariable-block-745e6f5db685.js";
import {
  a as S,
  c as C,
  i as w,
  o as T,
  r as E,
  t as D,
} from "./model-8407dd056273.js";
var O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (s(),
      r(),
      c(),
      m(),
      g(),
      f(),
      b(),
      v(),
      E(),
      S(),
      (O = a()),
      (k = t({
        title: {
          id: `learningBlock.surfaceLevelCurves.title`,
          defaultMessage: `Surface and level curves`,
        },
        description: {
          id: `learningBlock.surfaceLevelCurves.description`,
          defaultMessage: `A movable coordinate plane reveals a selected cross section of a three-dimensional surface`,
        },
        axis: {
          id: `learningBlock.surfaceLevelCurves.axis`,
          defaultMessage: `Coordinate held constant`,
        },
        level: {
          id: `learningBlock.surfaceLevelCurves.level`,
          defaultMessage: `Cutting-plane level`,
        },
      })),
      (A = h([
        { value: 0, label: `x` },
        { value: 1, label: `y` },
        { value: 2, label: `z` },
      ])),
      (j = {
        title: k.title,
        description: k.description,
        fields: [],
        analyze: D,
      }),
      (M = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = D(e),
          a = n.formatMessage(
            {
              id: `learningBlock.multivariable.visualizationAriaLabel`,
              defaultMessage: `{title}. {description}. Current mathematical state: {state}.`,
            },
            {
              title: n.formatMessage(j.title),
              description: n.formatMessage(j.description),
              state: x(n, r.state),
            },
          );
        return (0, O.jsx)(y, {
          ariaLabel: a,
          scene: r.scene,
          presentationMode: t,
        });
      }),
      (N = ({ values: e, setValues: t }) => {
        let r = i(),
          a = w(e),
          s = p(r),
          c = C.indexOf(a.axis);
        return (0, O.jsx)(u, {
          screenReaderContent: (0, O.jsx)(n, {
            id: `learningBlock.surfaceLevelCurves.controlsDescription`,
            defaultMessage: `Choose which coordinate stays constant, then move its cutting plane to inspect the resulting surface intersection.`,
          }),
          children: (0, O.jsx)(_, {
            inputs: [
              {
                ariaLabel: r.formatMessage(k.axis),
                max: A.length - 1,
                min: 0,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, axis: C[Math.round(e)] ?? `z` }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                optionLabelFormat: `katex`,
                options: A,
                step: 1,
                value: c,
              },
              {
                ...s,
                ariaLabel: r.formatMessage(k.level),
                max: T.parameters.level.max,
                min: T.parameters.level.min,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, level: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                step: 0.05,
                value: a.level,
                variable: a.axis,
                variableFormat: `katex`,
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        let t = i(),
          n = D(e).formula.replace(/-?\d+(?:\.\d+)?/g, (e) =>
            t
              .formatNumber(Number(e), {
                maximumSignificantDigits: 4,
                useGrouping: !1,
              })
              .replaceAll(`,`, `{,}`),
          );
        return (0, O.jsx)(d, {
          reserveLines: 1,
          children: (0, O.jsx)(l, { format: `katex`, content: n }),
        });
      }));
  }))();
}
F();
export {
  P as SurfaceLevelCurvesCaption,
  N as SurfaceLevelCurvesControls,
  M as SurfaceLevelCurvesVisualization,
};
//# sourceMappingURL=visualization-be1a900db3ba.js.map
