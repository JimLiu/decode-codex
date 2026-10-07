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
import { n as m, t as h } from "./multivariable-scene-91f13d9a2cdf.js";
import { r as g, t as _ } from "./input-selector-group-c5ed3d8a8382.js";
var v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (s(),
      r(),
      c(),
      g(),
      f(),
      m(),
      (v = a()),
      (y = (e, t, n = !1) =>
        t.replace(/-?\d+(?:\.\d+)?/g, (t) => {
          let r = e.formatNumber(Number(t), {
            maximumSignificantDigits: 4,
            useGrouping: !1,
          });
          return n ? r.replaceAll(`,`, `{,}`) : r;
        })),
      (b = t({
        radius: {
          id: `learningBlock.multivariable.state.radius`,
          defaultMessage: `radius`,
        },
        divergence: {
          id: `learningBlock.multivariable.state.divergence`,
          defaultMessage: `divergence`,
        },
        outwardFlux: {
          id: `learningBlock.multivariable.state.outwardFlux`,
          defaultMessage: `outward flux`,
        },
        circulation: {
          id: `learningBlock.multivariable.state.circulation`,
          defaultMessage: `circulation`,
        },
        curl: {
          id: `learningBlock.multivariable.state.curl`,
          defaultMessage: `curl`,
        },
        pathProgress: {
          id: `learningBlock.multivariable.state.pathProgress`,
          defaultMessage: `path progress`,
        },
        work: {
          id: `learningBlock.multivariable.state.work`,
          defaultMessage: `work`,
        },
        scale: {
          id: `learningBlock.multivariable.state.scale`,
          defaultMessage: `scale`,
        },
        shear: {
          id: `learningBlock.multivariable.state.shear`,
          defaultMessage: `shear`,
        },
        areaFactor: {
          id: `learningBlock.multivariable.state.areaFactor`,
          defaultMessage: `area factor`,
        },
        bound: {
          id: `learningBlock.multivariable.state.bound`,
          defaultMessage: `bound`,
        },
        verticalSlice: {
          id: `learningBlock.multivariable.state.verticalSlice`,
          defaultMessage: `vertical slice`,
        },
        horizontalSlice: {
          id: `learningBlock.multivariable.state.horizontalSlice`,
          defaultMessage: `horizontal slice`,
        },
        angle: {
          id: `learningBlock.multivariable.state.angle`,
          defaultMessage: `angle`,
        },
        distance: {
          id: `learningBlock.multivariable.state.distance`,
          defaultMessage: `distance`,
        },
        straight: {
          id: `learningBlock.multivariable.state.straight`,
          defaultMessage: `straight`,
        },
        curved: {
          id: `learningBlock.multivariable.state.curved`,
          defaultMessage: `curved`,
        },
        intersection: {
          id: `learningBlock.multivariable.state.intersection`,
          defaultMessage: `intersection`,
        },
        contact: {
          id: `learningBlock.multivariable.state.contact`,
          defaultMessage: `contact`,
        },
        level: {
          id: `learningBlock.multivariable.state.level`,
          defaultMessage: `level`,
        },
        contourRadius: {
          id: `learningBlock.multivariable.state.contourRadius`,
          defaultMessage: `contour radius`,
        },
        verticalRisePerRadian: {
          id: `learningBlock.multivariable.state.verticalRisePerRadian`,
          defaultMessage: `vertical rise per radian`,
        },
        tilt: {
          id: `learningBlock.multivariable.state.tilt`,
          defaultMessage: `tilt`,
        },
        orientation: {
          id: `learningBlock.multivariable.state.orientation`,
          defaultMessage: `orientation`,
        },
        positive: {
          id: `learningBlock.multivariable.state.positive`,
          defaultMessage: `positive`,
        },
        negative: {
          id: `learningBlock.multivariable.state.negative`,
          defaultMessage: `negative`,
        },
        source: {
          id: `learningBlock.multivariable.state.source`,
          defaultMessage: `source`,
        },
        sink: {
          id: `learningBlock.multivariable.state.sink`,
          defaultMessage: `sink`,
        },
        rotation: {
          id: `learningBlock.multivariable.state.rotation`,
          defaultMessage: `rotation`,
        },
        saddle: {
          id: `learningBlock.multivariable.state.saddle`,
          defaultMessage: `saddle`,
        },
      })),
      (x = {
        radius: b.radius,
        divergence: b.divergence,
        "outward flux": b.outwardFlux,
        circulation: b.circulation,
        curl: b.curl,
        "path progress": b.pathProgress,
        work: b.work,
        scale: b.scale,
        shear: b.shear,
        "area factor": b.areaFactor,
        bound: b.bound,
        "vertical slice": b.verticalSlice,
        "horizontal slice": b.horizontalSlice,
        angle: b.angle,
        distance: b.distance,
        straight: b.straight,
        curved: b.curved,
        intersection: b.intersection,
        contact: b.contact,
        level: b.level,
        "contour radius": b.contourRadius,
        "vertical rise per radian": b.verticalRisePerRadian,
        tilt: b.tilt,
        orientation: b.orientation,
        positive: b.positive,
        negative: b.negative,
        source: b.source,
        sink: b.sink,
        rotation: b.rotation,
        saddle: b.saddle,
      }),
      (S = (e, t) => {
        let n = t
          .replace(/(^|[,;]\s*)([a-z][a-z -]*)(?==)/g, (t, n, r) => {
            let i = x[r];
            return i ? `${n}${e.formatMessage(i)}` : t;
          })
          .replace(
            /(^|=)(positive|negative|source|sink|rotation|saddle)(?=[,;]|$)/g,
            (t, n, r) => {
              let i = x[r];
              return i ? `${n}${e.formatMessage(i)}` : t;
            },
          );
        return y(e, n);
      }),
      (C = ({ definition: e, values: t, setValues: r }) => {
        "use forget";
        let a = i(),
          s = p(a);
        return (0, v.jsx)(u, {
          screenReaderContent: (0, v.jsx)(n, {
            id: `learningBlock.multivariable.controlsDescription`,
            defaultMessage: `Adjust the available values to update the geometric visualization and its mathematical result.`,
          }),
          children: (0, v.jsx)(_, {
            inputs: e.fields.map((e) => {
              let n = a.formatMessage(e.label);
              if (e.options) {
                let i = Math.max(
                  0,
                  e.options.findIndex((n) => n.value === t[e.key]),
                );
                return {
                  min: 0,
                  max: e.options.length - 1,
                  step: 1,
                  value: i,
                  ariaLabel: n,
                  options: e.options.map((e, t) => ({
                    value: t,
                    label: a.formatMessage(e.label),
                  })),
                  onChange: (n) =>
                    r(
                      (r) => ({
                        ...r,
                        [e.key]: e.options?.[n]?.value ?? t[e.key],
                      }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                };
              }
              return {
                ...s,
                min: e.min,
                max: e.max,
                step: e.step,
                value: Number(t[e.key]),
                variable: e.variable ?? n,
                variableFormat: e.variable ? `katex` : `text`,
                ariaLabel: n,
                onChange: (t) =>
                  r(
                    (n) => ({ ...n, [e.key]: t }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              };
            }),
          }),
        });
      }),
      (w = ({ definition: e, values: t, captionClassName: n }) => {
        "use forget";
        let r = i(),
          a = e.analyze(t);
        return (0, v.jsx)(d, {
          children: (0, v.jsx)(l, {
            className: n,
            format: `katex`,
            content: y(r, a.formula, !0),
          }),
        });
      }),
      (T = ({ definition: e, values: t, presentationMode: n }) => {
        "use forget";
        let r = i(),
          a = e.analyze(t),
          o = r.formatMessage(
            {
              id: `learningBlock.multivariable.visualizationAriaLabel`,
              defaultMessage: `{title}. {description}. Current mathematical state: {state}.`,
            },
            {
              title: r.formatMessage(e.title),
              description: r.formatMessage(e.description),
              state: S(r, a.state),
            },
          );
        return (0, v.jsx)(h, {
          ariaLabel: o,
          scene: a.scene,
          presentationMode: n,
        });
      }));
  }))();
}
export { E as a, S as i, C as n, T as r, w as t };
//# sourceMappingURL=multivariable-block-745e6f5db685.js.map
