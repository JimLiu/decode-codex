import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as o, r as s } from "./control-panel-8a714d48e044.js";
import { r as c, t as l } from "./input-selector-group-55b516b8b3e2.js";
var u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      t(),
      c(),
      o(),
      (u = r()),
      (d = {
        slitSpacingNm: { min: 700, max: 3e3, step: 10 },
        wavelengthNm: { min: 380, max: 700, step: 1 },
        order: { min: 1, max: 4, step: 1 },
      }),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e) => ({
        slitSpacingNm: f(
          e.slitSpacingNm,
          d.slitSpacingNm.min,
          d.slitSpacingNm.max,
        ),
        wavelengthNm: f(e.wavelengthNm, d.wavelengthNm.min, d.wavelengthNm.max),
        order: Math.round(f(e.order, d.order.min, d.order.max)),
      })),
      (m = (e, t = 2) => e.toFixed(t).replace(/\.?0+$/, ``)),
      (h = (e) =>
        `hsl(${f(((700 - e) / 320) * 240, 0, 240).toFixed(0)} 75% 45%)`),
      (g = ({ values: e, setValues: t }) => {
        "use forget";
        let n = p(e);
        return (0, u.jsx)(s, {
          children: (0, u.jsx)(l, {
            inputs: [
              {
                variable: `d`,
                unit: `nm`,
                min: d.slitSpacingNm.min,
                max: d.slitSpacingNm.max,
                step: d.slitSpacingNm.step,
                value: n.slitSpacingNm,
                onChange: (e) =>
                  t(
                    p({ ...n, slitSpacingNm: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `\\lambda`,
                unit: `nm`,
                min: d.wavelengthNm.min,
                max: d.wavelengthNm.max,
                step: d.wavelengthNm.step,
                value: n.wavelengthNm,
                onChange: (e) =>
                  t(
                    p({ ...n, wavelengthNm: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `m`,
                min: d.order.min,
                max: d.order.max,
                step: d.order.step,
                value: n.order,
                onChange: (e) =>
                  t(
                    p({ ...n, order: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (_ = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = p(e),
          i = (r.order * r.wavelengthNm) / r.slitSpacingNm,
          a = i <= 1,
          o = a ? Math.asin(i) : 0,
          s = a ? (o * 180) / Math.PI : null,
          c = h(r.wavelengthNm),
          l = 112 + 170 * Math.cos(o),
          d = 170 * Math.sin(o),
          f = `m=${r.order}, lambda=${m(r.wavelengthNm, 0)} nm, d=${m(r.slitSpacingNm, 0)} nm`,
          g =
            s === null
              ? `m lambda / d = ${m(i, 3)} > 1 (no real theta)`
              : `theta = ${m(s, 1)} deg`,
          _ = t.formatMessage(
            {
              id: `learningBlock.diffractionGratingEquation.diffractionGratingVisualizationWithOrderOrderWavelength`,
              defaultMessage: `Diffraction grating visualization with order {order}, wavelength {wavelength} nanometers, and slit spacing {spacing} nanometers.`,
            },
            {
              order: r.order,
              wavelength: m(r.wavelengthNm, 0),
              spacing: m(r.slitSpacingNm, 0),
            },
          );
        return (0, u.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 320 220`,
          role: `img`,
          "aria-label": _,
          className: `mx-auto block h-full max-h-[250px] w-full max-w-[340px] p-4`,
          children: [
            (0, u.jsx)(`line`, {
              x1: 28,
              y1: 110,
              x2: 112,
              y2: 110,
              stroke: c,
              strokeWidth: 3.5,
            }),
            (0, u.jsx)(`rect`, {
              x: 104,
              y: 38,
              width: 16,
              height: 144,
              fill: `#e2e8f0`,
              stroke: `#64748b`,
              strokeWidth: 1.5,
            }),
            Array.from({ length: 8 }, (e, t) =>
              (0, u.jsx)(
                `line`,
                {
                  x1: 104,
                  y1: 50 + t * 16,
                  x2: 120,
                  y2: 50 + t * 16,
                  stroke: `#94a3b8`,
                  strokeWidth: 1,
                },
                t,
              ),
            ),
            (0, u.jsx)(`line`, {
              x1: 112,
              y1: 110,
              x2: 300,
              y2: 110,
              stroke: `#94a3b8`,
              strokeDasharray: `5 4`,
              strokeWidth: 1.5,
            }),
            a
              ? (0, u.jsxs)(u.Fragment, {
                  children: [
                    (0, u.jsx)(`line`, {
                      x1: 112,
                      y1: 110,
                      x2: l,
                      y2: 110 - d,
                      stroke: c,
                      strokeWidth: 2.5,
                      strokeLinecap: `round`,
                    }),
                    (0, u.jsx)(`line`, {
                      x1: 112,
                      y1: 110,
                      x2: l,
                      y2: 110 + d,
                      stroke: c,
                      strokeWidth: 2.5,
                      strokeLinecap: `round`,
                    }),
                  ],
                })
              : null,
            (0, u.jsx)(`text`, {
              x: 160,
              y: 24,
              textAnchor: `middle`,
              className: `fill-token-text-primary text-[11px]`,
              children: `m lambda = d sin(theta)`,
            }),
            (0, u.jsx)(`text`, {
              x: 160,
              y: 152,
              textAnchor: `middle`,
              className: `fill-token-text-secondary text-[10px]`,
              children: f,
            }),
            (0, u.jsx)(`text`, {
              x: 160,
              y: 170,
              textAnchor: `middle`,
              className: `fill-token-text-secondary text-[10px]`,
              children: g,
            }),
          ],
        });
      }));
  }))();
}
v();
export {
  g as DiffractionGratingEquationControls,
  _ as DiffractionGratingEquationVisualization,
};
//# sourceMappingURL=visualization-2bc866f632f7.js.map
