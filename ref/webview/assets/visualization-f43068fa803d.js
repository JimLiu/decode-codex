import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { A as s, Nt as c } from "./three.core-cb39b1271a0d.js";
import { r as l } from "./three.module-b65ff644899d.js";
import { n as u, s as d } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as f, r as p } from "./control-panel-8a714d48e044.js";
import { i as m, r as h } from "./format-number-input-b026fe0339b2.js";
import {
  i as g,
  n as _,
  r as v,
  t as y,
} from "./OrbitControls-164a04c813c2.js";
import { i as b, n as x, r as S, t as C } from "./Line-db23d1bfa65e.js";
import {
  a as w,
  i as T,
  r as E,
  t as D,
} from "./input-selector-group-c5ed3d8a8382.js";
import {
  _ as O,
  a as k,
  c as A,
  d as ee,
  f as j,
  h as te,
  i as ne,
  l as re,
  m as ie,
  n as M,
  o as N,
  p as P,
  r as F,
  s as ae,
  u as I,
  v as L,
} from "./content-c9925bc5b917.js";
var R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, oe, se, ce;
function le() {
  return (le = e(() => {
    (b(),
      x(),
      _(),
      g(),
      d(),
      (R = a()),
      r(),
      l(),
      f(),
      w(),
      E(),
      m(),
      ne(),
      te(),
      (z = o()),
      (B = 1e-6),
      (V = Math.PI / 12),
      (H = N.max + 0.45),
      (U = N.max + 0.72),
      (W = I.max + 0.45),
      (G = I.max + 0.72),
      (K = t({
        cylinder: {
          id: `learningBlock.cylindricalCoordinates.cylinderOption`,
          defaultMessage: `Cylinder`,
        },
        sector: {
          id: `learningBlock.cylindricalCoordinates.sectorOption`,
          defaultMessage: `Sector`,
        },
        "cylindrical-shell": {
          id: `learningBlock.cylindricalCoordinates.shellOption`,
          defaultMessage: `Shell`,
        },
        shapeAriaLabel: {
          id: `learningBlock.cylindricalCoordinates.shapeAriaLabel`,
          defaultMessage: `Cylindrical-coordinate shape preset`,
        },
        radialLowerBound: {
          id: `learningBlock.cylindricalCoordinates.radialLowerBound`,
          defaultMessage: `Radial lower bound r`,
        },
        radialUpperBound: {
          id: `learningBlock.cylindricalCoordinates.radialUpperBound`,
          defaultMessage: `Radial upper bound r`,
        },
        angularLowerBound: {
          id: `learningBlock.cylindricalCoordinates.angularLowerBound`,
          defaultMessage: `Azimuthal-angle lower bound theta`,
        },
        angularUpperBound: {
          id: `learningBlock.cylindricalCoordinates.angularUpperBound`,
          defaultMessage: `Azimuthal-angle upper bound theta`,
        },
        heightLowerBound: {
          id: `learningBlock.cylindricalCoordinates.heightLowerBound`,
          defaultMessage: `Height lower bound z`,
        },
        heightUpperBound: {
          id: `learningBlock.cylindricalCoordinates.heightUpperBound`,
          defaultMessage: `Height upper bound z`,
        },
        angularValue: {
          id: `learningBlock.cylindricalCoordinates.angularValue`,
          defaultMessage: `{multiple, plural, one {# pi radian} other {# pi radians}}`,
        },
        cameraInstructions: {
          id: `learningBlock.cylindricalCoordinates.cameraInstructions`,
          defaultMessage: `Use the arrow keys to rotate the three-dimensional region`,
        },
      })),
      (q = (e, t) =>
        e?.accent === t.accent &&
        e.companion === t.companion &&
        e.primary === t.primary &&
        e.secondary === t.secondary),
      (J = (e, t, n) => {
        let r = document.createElement(`span`);
        ((r.style.color = `var(${t})`),
          (r.style.position = `absolute`),
          (r.style.visibility = `hidden`),
          e.appendChild(r));
        let i = window.getComputedStyle(r).color || n;
        return (r.remove(), i);
      }),
      (Y = (e) => {
        let [t, n] = (0, R.useState)(null);
        return (
          (0, R.useLayoutEffect)(() => {
            let t = e.current;
            if (!t) return;
            let r = () => {
              let e = window.getComputedStyle(t).color,
                r = {
                  accent: J(t, `--learning-block-accent`, e),
                  companion: J(t, `--learning-block-color-companion`, e),
                  primary: J(t, `--learning-block-color-primary`, e),
                  secondary: J(t, `--text-secondary`, e),
                };
              n((e) => (q(e, r) ? e : r));
            };
            if ((r(), typeof MutationObserver > `u`)) return;
            let i = new MutationObserver(r),
              a = {
                attributes: !0,
                attributeFilter: [
                  `class`,
                  `style`,
                  `data-theme`,
                  `data-accent`,
                ],
              };
            return (
              i.observe(document.documentElement, a),
              document.body && i.observe(document.body, a),
              i.observe(t, a),
              () => i.disconnect()
            );
          }, [e]),
          t
        );
      }),
      (X = (e, t) => {
        let n = [...e, ...t].map(L),
          r = new s();
        return (
          r.setAttribute(`position`, new c(n.flat(), 3)),
          r.setIndex(
            Array.from({ length: Math.max(0, e.length - 1) }, (t, n) => [
              n,
              n + 1,
              e.length + n,
              n + 1,
              e.length + n + 1,
              e.length + n,
            ]).flat(),
          ),
          r.computeVertexNormals(),
          r
        );
      }),
      (Z = ({ boundary: e, color: t, opacity: n, oppositeBoundary: r }) => {
        let i = (0, R.useMemo)(() => X(e, r), [e, r]);
        return (
          (0, R.useLayoutEffect)(() => () => i.dispose(), [i]),
          (0, z.jsx)(`mesh`, {
            geometry: i,
            renderOrder: 1,
            children: (0, z.jsx)(`meshBasicMaterial`, {
              color: t,
              depthWrite: !1,
              opacity: n,
              side: 2,
              transparent: !0,
            }),
          })
        );
      }),
      (Q = ({ color: e, opacity: t = 1, points: n, width: r = 1.6 }) =>
        (0, z.jsx)(C, {
          color: e,
          depthWrite: !1,
          lineWidth: r,
          opacity: t,
          points: n.map(L),
          transparent: t < 1,
        })),
      ($ = () =>
        (0, z.jsxs)(z.Fragment, {
          children: [
            (0, z.jsx)(S, {
              center: !0,
              position: [U, 0, 0],
              children: (0, z.jsx)(`span`, {
                className: `text-token-text-secondary text-xs`,
                children: `x`,
              }),
            }),
            (0, z.jsx)(S, {
              center: !0,
              position: [0, 0, U],
              children: (0, z.jsx)(`span`, {
                className: `text-token-text-secondary text-xs`,
                children: `y`,
              }),
            }),
            (0, z.jsx)(S, {
              center: !0,
              position: [0, G, 0],
              children: (0, z.jsx)(`span`, {
                className: `text-token-text-secondary text-xs`,
                children: `z`,
              }),
            }),
          ],
        })),
      (oe = ({ colors: e, isThumbnail: t, values: n }) => {
        let { rStart: r, r: i, thetaStart: a, theta: o, zStart: s, z: c } = n,
          l = (0, R.useMemo)(() => j(i, a, o, s), [i, a, o, s]),
          u = (0, R.useMemo)(() => j(i, a, o, c), [i, a, o, c]),
          d = (0, R.useMemo)(() => j(r, a, o, s), [r, a, o, s]),
          f = (0, R.useMemo)(() => j(r, a, o, c), [r, a, o, c]),
          p = (0, R.useMemo)(() => j(N.max, 0, Math.PI * 2, 0), []),
          m = P(i, a, s),
          h = P(i, a, c),
          g = P(i, o, s),
          _ = P(i, o, c),
          v = P(r, a, s),
          y = P(r, a, c),
          b = P(r, o, s),
          x = P(r, o, c),
          S = i - r > B,
          C = o - a > B,
          w = c - s > B,
          T = S && C && w,
          E = o - a < A.max - B,
          D = r > B;
        return (0, z.jsxs)(`group`, {
          children: [
            !t &&
              (0, z.jsxs)(z.Fragment, {
                children: [
                  (0, z.jsx)(Q, {
                    color: e.secondary,
                    opacity: 0.22,
                    points: [
                      [-H, 0, 0],
                      [H, 0, 0],
                    ],
                    width: 1,
                  }),
                  (0, z.jsx)(Q, {
                    color: e.secondary,
                    opacity: 0.22,
                    points: [
                      [0, -H, 0],
                      [0, H, 0],
                    ],
                    width: 1,
                  }),
                  (0, z.jsx)(Q, {
                    color: e.secondary,
                    opacity: 0.22,
                    points: [
                      [0, 0, -0.45],
                      [0, 0, W],
                    ],
                    width: 1,
                  }),
                  (0, z.jsx)(Q, {
                    color: e.secondary,
                    opacity: 0.14,
                    points: p,
                    width: 1,
                  }),
                  (0, z.jsx)($, {}),
                ],
              }),
            T &&
              (0, z.jsxs)(z.Fragment, {
                children: [
                  (0, z.jsx)(Z, {
                    boundary: l,
                    color: e.primary,
                    opacity: 0.23,
                    oppositeBoundary: u,
                  }),
                  (0, z.jsx)(Z, {
                    boundary: l,
                    color: e.companion,
                    opacity: 0.12,
                    oppositeBoundary: d,
                  }),
                  (0, z.jsx)(Z, {
                    boundary: u,
                    color: e.accent,
                    opacity: 0.16,
                    oppositeBoundary: f,
                  }),
                ],
              }),
            T &&
              D &&
              (0, z.jsx)(Z, {
                boundary: d,
                color: e.companion,
                opacity: 0.2,
                oppositeBoundary: f,
              }),
            T &&
              E &&
              (0, z.jsxs)(z.Fragment, {
                children: [
                  (0, z.jsx)(Z, {
                    boundary: [m, h],
                    color: e.companion,
                    opacity: 0.13,
                    oppositeBoundary: [v, y],
                  }),
                  (0, z.jsx)(Z, {
                    boundary: [g, _],
                    color: e.companion,
                    opacity: 0.2,
                    oppositeBoundary: [b, x],
                  }),
                ],
              }),
            i > B &&
              C &&
              (0, z.jsxs)(z.Fragment, {
                children: [
                  (0, z.jsx)(Q, { color: e.primary, points: l }),
                  (0, z.jsx)(Q, { color: e.accent, points: u, width: 2 }),
                ],
              }),
            D &&
              C &&
              (0, z.jsxs)(z.Fragment, {
                children: [
                  (0, z.jsx)(Q, {
                    color: e.companion,
                    opacity: 0.75,
                    points: d,
                  }),
                  (0, z.jsx)(Q, { color: e.companion, points: f }),
                ],
              }),
          ],
        });
      }),
      (se = ({ values: e, setValues: t }) => {
        let r = i(),
          a = O(e),
          o = h(r),
          s = (e) => r.formatMessage(K.angularValue, { multiple: e / Math.PI }),
          c = T(k.map((e, t) => ({ label: r.formatMessage(K[e]), value: t }))),
          l = u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
          d = (e, n, r, i = 1) =>
            t((t) => O({ ...t, [e]: r[0] * i, [n]: r[1] * i }), l);
        return (0, z.jsx)(p, {
          screenReaderContent: (0, z.jsx)(n, {
            id: `learningBlock.cylindricalCoordinates.controlsDescription`,
            defaultMessage: `Choose a cylinder, sector, or shell preset, then adjust the lower and upper radial, azimuthal-angle, and height bounds.`,
          }),
          children: (0, z.jsx)(D, {
            inputs: [
              {
                ariaLabel: r.formatMessage(K.shapeAriaLabel),
                min: 0,
                max: k.length - 1,
                step: 1,
                value: k.indexOf(a.shape),
                options: c,
                onChange: (e) => {
                  let n = k[e];
                  n && t(ie(n), l);
                },
              },
              {
                ...o,
                min: ae.min,
                max: N.max,
                step: N.step,
                value: a.r,
                variable: `r`,
                ariaLabel: r.formatMessage(K.radialUpperBound),
                onChange: (e) => d(`rStart`, `r`, [a.rStart, e]),
                range: {
                  ariaLabels: [
                    r.formatMessage(K.radialLowerBound),
                    r.formatMessage(K.radialUpperBound),
                  ],
                  ariaValueTexts: [F(r, a.rStart), F(r, a.r)],
                  displayValues: [F(r, a.rStart), F(r, a.r)],
                  onChange: (e) => d(`rStart`, `r`, e),
                  values: [a.rStart, a.r],
                },
              },
              {
                ...o,
                min: re.min / Math.PI,
                max: A.max / Math.PI,
                step: A.sliderStep,
                value: a.theta / Math.PI,
                variable: `\\theta`,
                ariaLabel: r.formatMessage(K.angularUpperBound),
                onChange: (e) =>
                  d(
                    `thetaStart`,
                    `theta`,
                    [a.thetaStart / Math.PI, e],
                    Math.PI,
                  ),
                range: {
                  ariaLabels: [
                    r.formatMessage(K.angularLowerBound),
                    r.formatMessage(K.angularUpperBound),
                  ],
                  ariaValueTexts: [s(a.thetaStart), s(a.theta)],
                  displayValues: [M(r, a.thetaStart), M(r, a.theta)],
                  onChange: (e) => d(`thetaStart`, `theta`, e, Math.PI),
                  values: [a.thetaStart / Math.PI, a.theta / Math.PI],
                },
              },
              {
                ...o,
                min: ee.min,
                max: I.max,
                step: I.step,
                value: a.z,
                variable: `z`,
                ariaLabel: r.formatMessage(K.heightUpperBound),
                onChange: (e) => d(`zStart`, `z`, [a.zStart, e]),
                range: {
                  ariaLabels: [
                    r.formatMessage(K.heightLowerBound),
                    r.formatMessage(K.heightUpperBound),
                  ],
                  ariaValueTexts: [F(r, a.zStart), F(r, a.z)],
                  displayValues: [F(r, a.zStart), F(r, a.z)],
                  onChange: (e) => d(`zStart`, `z`, e),
                  values: [a.zStart, a.z],
                },
              },
            ],
          }),
        });
      }),
      (ce = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = (0, R.useRef)(null),
          a = (0, R.useRef)(null),
          o = Y(r),
          s = O(e),
          c = t === `thumbnail`,
          l = n.formatMessage(
            {
              id: `learningBlock.cylindricalCoordinates.regionDescription`,
              defaultMessage: `{shape} in cylindrical coordinates with radius from {radialStart} to {radialEnd}, azimuthal angle from {angularStart} to {angularEnd}, and height from {heightStart} to {heightEnd}.`,
            },
            {
              shape: n.formatMessage(K[s.shape]),
              radialStart: F(n, s.rStart),
              radialEnd: F(n, s.r),
              angularStart: n.formatMessage(K.angularValue, {
                multiple: s.thetaStart / Math.PI,
              }),
              angularEnd: n.formatMessage(K.angularValue, {
                multiple: s.theta / Math.PI,
              }),
              heightStart: F(n, s.zStart),
              heightEnd: F(n, s.z),
            },
          );
        return (0, z.jsx)(`div`, {
          ref: r,
          "aria-description": c
            ? void 0
            : n.formatMessage(K.cameraInstructions),
          "aria-label": l,
          className: `text-token-text-primary focus-visible:outline-token-border-heavy relative w-full overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${c ? `h-full` : `h-[252px]`}`,
          onKeyDown: c
            ? void 0
            : (e) => {
                let t = a.current;
                if (t) {
                  switch (e.key) {
                    case `ArrowLeft`:
                      t.setAzimuthalAngle(t.getAzimuthalAngle() + V);
                      break;
                    case `ArrowRight`:
                      t.setAzimuthalAngle(t.getAzimuthalAngle() - V);
                      break;
                    case `ArrowUp`:
                      t.setPolarAngle(t.getPolarAngle() - V);
                      break;
                    case `ArrowDown`:
                      t.setPolarAngle(t.getPolarAngle() + V);
                      break;
                    default:
                      return;
                  }
                  e.preventDefault();
                }
              },
          role: `img`,
          tabIndex: c ? void 0 : 0,
          children:
            o &&
            (0, z.jsxs)(v, {
              "aria-hidden": !0,
              camera: { fov: c ? 43 : 45, position: [12, 9, 12] },
              dpr: [1, 1.5],
              frameloop: `demand`,
              gl: { alpha: !0, antialias: !0 },
              style: {
                height: `100%`,
                touchAction: c ? `auto` : `none`,
                width: `100%`,
              },
              children: [
                (0, z.jsx)(oe, { colors: o, isThumbnail: c, values: s }),
                !c &&
                  (0, z.jsx)(y, {
                    ref: a,
                    enableDamping: !1,
                    enablePan: !1,
                    enableZoom: !1,
                    maxPolarAngle: Math.PI - 0.16,
                    minPolarAngle: 0.16,
                    target: [0, I.max / 2, 0],
                  }),
              ],
            }),
        });
      }));
  }))();
}
le();
export {
  se as CylindricalCoordinatesControls,
  ce as CylindricalCoordinatesVisualization,
};
//# sourceMappingURL=visualization-f43068fa803d.js.map
