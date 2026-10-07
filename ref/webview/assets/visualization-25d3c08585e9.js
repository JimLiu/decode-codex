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
import {
  a as f,
  n as p,
  r as m,
  t as h,
} from "./control-panel-8a714d48e044.js";
import { i as g, r as _ } from "./format-number-input-b026fe0339b2.js";
import {
  i as ee,
  n as te,
  r as ne,
  t as re,
} from "./OrbitControls-164a04c813c2.js";
import { i as ie, n as ae, r as oe, t as se } from "./Line-db23d1bfa65e.js";
import {
  n as ce,
  r as le,
  t as ue,
} from "./input-selector-group-c5ed3d8a8382.js";
import {
  _ as v,
  a as de,
  b as y,
  c as b,
  d as fe,
  f as pe,
  h as x,
  i as S,
  l as me,
  m as C,
  n as w,
  o as T,
  p as E,
  r as D,
  t as O,
  u as k,
  x as A,
  y as he,
} from "./model-a4f0614d0c79.js";
var j,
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
  q,
  J,
  Y,
  ge,
  X,
  Z,
  _e,
  ve,
  Q,
  ye,
  be,
  xe,
  Se,
  Ce,
  we;
function $() {
  return ($ = e(() => {
    (ie(),
      ae(),
      te(),
      ee(),
      d(),
      (j = a()),
      r(),
      l(),
      f(),
      le(),
      g(),
      he(),
      pe(),
      (M = o()),
      (N = ne),
      (P = oe),
      (F = se),
      (I = re),
      (L = `ambientLight`),
      (R = `directionalLight`),
      (z = `group`),
      (B = `mesh`),
      (V = `sphereGeometry`),
      (H = `meshBasicMaterial`),
      (U = `meshStandardMaterial`),
      (W = Math.PI / 12),
      (G = [w * 1.7, w * 1.4, w * 1.85]),
      (K = { x: w, y: w, z: w }),
      (q = t({
        surface: {
          id: `learningBlock.parametrizedSurfaces.surfaceKind`,
          defaultMessage: `surface`,
        },
        cameraInstructions: {
          id: `learningBlock.parametrizedSurfaces.cameraInstructions`,
          defaultMessage: `Use the arrow keys to rotate the three-dimensional scene`,
        },
      })),
      (J = (e) => {
        let t = window.getComputedStyle(e),
          n = (e) => t.getPropertyValue(e).trim() || t.color;
        return {
          accent: n(`--learning-block-accent`),
          axis: n(`--text-tertiary`),
          companion: n(`--learning-block-color-companion`),
          primary: n(`--learning-block-color-primary`),
        };
      }),
      (Y = (e) => {
        let [t, n] = (0, j.useState)(null);
        return (
          (0, j.useEffect)(() => {
            let t = e.current;
            if (!t) return;
            let r = () => {
              let e = J(t);
              n((t) =>
                t && Object.keys(e).every((n) => t[n] === e[n]) ? t : e,
              );
            };
            r();
            let i = new MutationObserver(r);
            return (
              i.observe(document.documentElement, {
                attributes: !0,
                attributeFilter: [`class`, `data-theme`, `style`],
              }),
              i.observe(t, {
                attributes: !0,
                attributeFilter: [`class`, `style`],
              }),
              () => i.disconnect()
            );
          }, [e]),
          t
        );
      }),
      (ge = (e) => {
        let [t, n] = (0, j.useState)(!1);
        return (
          (0, j.useEffect)(() => {
            let t = e.current;
            if (!t) return;
            if (typeof IntersectionObserver > `u`) {
              n(!0);
              return;
            }
            let r = new IntersectionObserver(
              ([e]) => {
                e?.isIntersecting && n(!0);
              },
              { rootMargin: `64px 0px` },
            );
            return (r.observe(t), () => r.disconnect());
          }, [e]),
          t
        );
      }),
      (X = (e, t) =>
        e.formatNumber(Math.abs(t) < 1e-9 ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (Z = (e, t) => X(e, t).replaceAll(`,`, `{,}`)),
      (_e = (e, t) => {
        let n = t / Math.PI;
        return Math.abs(n) < 1e-9
          ? `0`
          : Math.abs(n - 1) < 1e-9
            ? `\\pi`
            : Math.abs(n + 1) < 1e-9
              ? `-\\pi`
              : `${Z(e, n)}\\pi`;
      }),
      (ve = (e) => {
        let t = [];
        for (let n = 0; n + 1 < e.length; n += 1)
          for (let r = 0; r + 1 < e[n].length; r += 1) {
            let i = e[n][r],
              a = e[n + 1][r],
              o = e[n + 1][r + 1],
              s = e[n][r + 1];
            i &&
              a &&
              o &&
              s &&
              t.push(...x(i), ...x(a), ...x(o), ...x(i), ...x(o), ...x(s));
          }
        let n = new s();
        return (
          n.setAttribute(`position`, new c(t, 3)),
          n.computeVertexNormals(),
          n
        );
      }),
      (Q = (0, j.memo)(function ({
        color: e,
        opacity: t = 1,
        points: n,
        width: r = 1.4,
      }) {
        let i = (0, j.useMemo)(() => n.map(x), [n]);
        return i.length < 2
          ? null
          : (0, M.jsx)(F, {
              color: e,
              depthWrite: !1,
              lineWidth: r,
              opacity: t,
              points: i,
              transparent: t < 1,
            });
      })),
      (ye = ({ bounds: e, color: t, showLabels: n }) =>
        (0, M.jsxs)(z, {
          children: [
            (0, M.jsx)(Q, {
              color: t,
              opacity: 0.4,
              points: [
                [-e.x, 0, 0],
                [e.x, 0, 0],
              ],
              width: 1,
            }),
            (0, M.jsx)(Q, {
              color: t,
              opacity: 0.4,
              points: [
                [0, -e.y, 0],
                [0, e.y, 0],
              ],
              width: 1,
            }),
            (0, M.jsx)(Q, {
              color: t,
              opacity: 0.45,
              points: [
                [0, 0, -e.z],
                [0, 0, e.z],
              ],
              width: 1,
            }),
            n &&
              (0, M.jsxs)(M.Fragment, {
                children: [
                  (0, M.jsx)(P, {
                    center: !0,
                    position: [e.x + 0.2, 0, 0],
                    children: (0, M.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: `x`,
                    }),
                  }),
                  (0, M.jsx)(P, {
                    center: !0,
                    position: [0, 0, e.y + 0.2],
                    children: (0, M.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: `y`,
                    }),
                  }),
                  (0, M.jsx)(P, {
                    center: !0,
                    position: [0, e.z + 0.2, 0],
                    children: (0, M.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: `z`,
                    }),
                  }),
                ],
              }),
          ],
        })),
      (be = (0, j.memo)(function ({
        colors: e,
        geometry: t,
        isThumbnail: n,
        scale: r,
        staticColumnSegments: i,
        staticRowSegments: a,
      }) {
        return (0, M.jsxs)(M.Fragment, {
          children: [
            (0, M.jsx)(ye, { bounds: K, color: e.axis, showLabels: !n }),
            (0, M.jsxs)(z, {
              scale: r,
              children: [
                (0, M.jsx)(B, {
                  geometry: t,
                  renderOrder: 1,
                  children: (0, M.jsx)(H, {
                    color: e.primary,
                    depthWrite: !1,
                    opacity: 0.15,
                    side: 2,
                    transparent: !0,
                  }),
                }),
                a.map(({ key: t, points: n }) =>
                  (0, M.jsx)(
                    Q,
                    { color: e.primary, opacity: 0.3, points: n, width: 0.95 },
                    t,
                  ),
                ),
                i.map(({ key: t, points: n }) =>
                  (0, M.jsx)(
                    Q,
                    { color: e.primary, opacity: 0.3, points: n, width: 0.95 },
                    t,
                  ),
                ),
              ],
            }),
          ],
        });
      })),
      (xe = ({ colors: e, isThumbnail: t, parsed: n, values: r }) => {
        let i = (0, j.useMemo)(() => k(n), [n]),
          a = (0, j.useMemo)(() => de(n), [n]),
          o = (0, j.useMemo)(() => ve(a), [a]),
          s = b(n, r),
          c = (0, j.useMemo)(() => fe(a.flat()), [a]),
          l = (0, j.useMemo)(() => [c.x, c.z, c.y], [c]),
          u = i[0]?.slot ?? `t`,
          d = u === `t` ? r.s : r.t,
          f = (0, j.useMemo)(() => T(n, r, u), [d, u, n]),
          p = i[1]?.slot,
          m = p === `t` ? r.s : r.t,
          h = (0, j.useMemo)(() => (p ? T(n, r, p) : []), [n, m, p]),
          g = (0, j.useMemo)(
            () =>
              a
                .filter((e, t) => t % 4 == 0)
                .flatMap((e, t) =>
                  C(e).map((e, n) => ({
                    key: `first-parameter-${t}-${n}`,
                    points: e,
                  })),
                ),
            [a],
          ),
          _ = (0, j.useMemo)(
            () =>
              Array.from({ length: 9 }, (e, t) =>
                Math.round((t * ((a[0]?.length ?? 1) - 1)) / 8),
              ).flatMap((e) =>
                C(a.map((t) => t[e] ?? null)).map((t, n) => ({
                  key: `second-parameter-${e}-${n}`,
                  points: t,
                })),
              ),
            [a],
          );
        return (
          (0, j.useEffect)(() => () => o.dispose(), [o]),
          (0, M.jsxs)(z, {
            children: [
              (0, M.jsx)(be, {
                colors: e,
                geometry: o,
                isThumbnail: t,
                scale: l,
                staticColumnSegments: _,
                staticRowSegments: g,
              }),
              (0, M.jsx)(z, {
                scale: l,
                children:
                  !t &&
                  (0, M.jsxs)(M.Fragment, {
                    children: [
                      f.map((t, n) =>
                        (0, M.jsx)(
                          Q,
                          { color: e.companion, points: t, width: 2.2 },
                          `selected-first-parameter-${n}`,
                        ),
                      ),
                      h.map((t, n) =>
                        (0, M.jsx)(
                          Q,
                          { color: e.accent, points: t, width: 2.4 },
                          `selected-second-parameter-${n}`,
                        ),
                      ),
                    ],
                  }),
              }),
              !t &&
                s &&
                (0, M.jsx)(z, {
                  position: x(me(s, c)),
                  children: (0, M.jsxs)(B, {
                    children: [
                      (0, M.jsx)(V, { args: [0.13, 20, 16] }),
                      (0, M.jsx)(U, { color: e.accent, roughness: 0.45 }),
                    ],
                  }),
                }),
            ],
          })
        );
      }),
      (Se = ({ values: e, setValues: t }) => {
        let r = i(),
          a = E(e),
          o = A(a.sourceContent) ?? O,
          s = k(o),
          c = _(r);
        return (0, M.jsx)(m, {
          screenReaderContent: (0, M.jsx)(n, {
            id: `learningBlock.parametrizedSurfaces.controlsDescription`,
            defaultMessage: `Adjust both parameters of the vector-valued surface. The selected point and the corresponding parameter curves update together.`,
          }),
          children: (0, M.jsx)(ue, {
            inputs: s.map(({ name: e, slot: n }) => {
              let i = v(e),
                o = r.formatMessage(
                  {
                    id: `learningBlock.parametrizedSurfaces.surfaceParameter`,
                    defaultMessage: `Surface parameter {parameter}`,
                  },
                  { parameter: e },
                );
              if (!y(e))
                return ce(n, n === `t` ? S : D, a, t, {
                  ...c,
                  ariaLabel: o,
                  variable: i,
                  variableFormat: `katex`,
                });
              let s = n === `t` ? S : D,
                l = a[n] / Math.PI;
              return {
                ...c,
                formatValueForInput: (e) => X(r, e),
                ariaLabel: o,
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.parametrizedSurfaces.angularParameterValuePluralized`,
                    defaultMessage: `{coefficient, plural, one {# pi radian} other {# pi radians}}`,
                  },
                  { coefficient: l },
                ),
                min: s.min / Math.PI,
                max: s.max / Math.PI,
                step: s.step,
                value: l,
                variable: i,
                variableFormat: `katex`,
                inlineUnit: !0,
                unit: `π`,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, [n]: e * Math.PI }),
                    u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              };
            }),
          }),
        });
      }),
      (Ce = ({ values: e }) => {
        let t = i(),
          n = E(e),
          r = A(n.sourceContent) ?? O,
          a = k(r),
          o = b(r, n);
        if (!o) return null;
        let s = r.declaredParameters
            .map((e) => {
              let r = a.find(({ name: t }) => t === e);
              return r
                ? y(r.name)
                  ? _e(t, n[r.slot])
                  : Z(t, n[r.slot])
                : v(e);
            })
            .join(`,`),
          c = o.map((e) => Z(t, e)).join(`,\\,`);
        return (0, M.jsx)(h, {
          reserveLines: 1,
          children: (0, M.jsx)(p, {
            className: `text-sm leading-6 sm:text-base`,
            format: `katex`,
            content: `${r.functionName}\\left(${s}\\right)=\\left[${c}\\right]`,
            noWrap: !0,
          }),
        });
      }),
      (we = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = (0, j.useRef)(null),
          a = (0, j.useRef)(null),
          o = Y(r),
          s = ge(r),
          c = (0, j.useMemo)(() => E(e), [e.s, e.sourceContent, e.t]),
          l = (0, j.useMemo)(() => A(c.sourceContent) ?? O, [c.sourceContent]),
          u = (0, j.useMemo)(() => k(l), [l]),
          d = b(l, c),
          f = t === `thumbnail`,
          p = n.formatMessage(q.surface),
          m = u
            .map(({ name: e, slot: t }) =>
              y(e) ? `${e} = ${X(n, c[t] / Math.PI)}π` : `${e} = ${X(n, c[t])}`,
            )
            .join(`, `),
          h = d
            ? d.map((e) => X(n, e)).join(`, `)
            : n.formatMessage({
                id: `learningBlock.parametrizedSurfaces.undefinedPoint`,
                defaultMessage: `undefined`,
              }),
          g = n.formatMessage(
            {
              id: `learningBlock.parametrizedSurfaces.visualizationDescription`,
              defaultMessage: `Three-dimensional parametrized {kind} with {parameters} and selected point ({point}).`,
            },
            { kind: p, parameters: m, point: h },
          );
        return (0, M.jsx)(`div`, {
          ref: r,
          "aria-label": g,
          "aria-description": f
            ? void 0
            : n.formatMessage(q.cameraInstructions),
          className: `text-token-text-primary relative w-full overflow-hidden ${f ? `h-full` : `h-[252px] sm:h-[270px]`}`,
          onKeyDown: f
            ? void 0
            : (e) => {
                let t = a.current;
                if (t) {
                  switch (e.key) {
                    case `ArrowLeft`:
                      t.setAzimuthalAngle(t.getAzimuthalAngle() + W);
                      break;
                    case `ArrowRight`:
                      t.setAzimuthalAngle(t.getAzimuthalAngle() - W);
                      break;
                    case `ArrowUp`:
                      t.setPolarAngle(t.getPolarAngle() - W);
                      break;
                    case `ArrowDown`:
                      t.setPolarAngle(t.getPolarAngle() + W);
                      break;
                    default:
                      return;
                  }
                  e.preventDefault();
                }
              },
          role: `img`,
          tabIndex: f ? void 0 : 0,
          children:
            o &&
            s &&
            (0, M.jsxs)(N, {
              "aria-hidden": `true`,
              camera: { fov: 43, position: G },
              dpr: [1, 1.5],
              frameloop: `demand`,
              gl: { alpha: !0, antialias: !0, powerPreference: `low-power` },
              style: {
                height: `100%`,
                touchAction: f ? `auto` : `none`,
                width: `100%`,
              },
              children: [
                (0, M.jsx)(L, { intensity: 1.5 }),
                (0, M.jsx)(R, { position: [4, 7, 5], intensity: 1.25 }),
                (0, M.jsx)(xe, {
                  colors: o,
                  isThumbnail: f,
                  parsed: l,
                  values: c,
                }),
                !f &&
                  (0, M.jsx)(I, {
                    ref: a,
                    enableDamping: !1,
                    enablePan: !1,
                    enableZoom: !1,
                    minPolarAngle: 0.18,
                    maxPolarAngle: Math.PI - 0.18,
                  }),
              ],
            }),
        });
      }));
  }))();
}
$();
export {
  Ce as ParametrizedSurfacesCaption,
  Se as ParametrizedSurfacesControls,
  we as ParametrizedSurfacesVisualization,
};
//# sourceMappingURL=visualization-25d3c08585e9.js.map
