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
import { n as m, t as h } from "./learning-block-katex-c3eca68090f3.js";
import { i as g, r as _ } from "./format-number-input-b026fe0339b2.js";
import {
  i as v,
  n as y,
  r as b,
  t as x,
} from "./OrbitControls-164a04c813c2.js";
import { i as ee, n as te, r as S, t as C } from "./Line-db23d1bfa65e.js";
import { r as w, t as T } from "./input-selector-group-c5ed3d8a8382.js";
import { n as ne, t as E } from "./format-accessible-math-ec46e9de336d.js";
import {
  c as D,
  f as O,
  l as k,
  n as A,
  o as j,
  t as M,
  u as N,
} from "./model-f88a2dfbf407.js";
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (ee(),
      te(),
      y(),
      v(),
      d(),
      (P = a()),
      r(),
      l(),
      f(),
      w(),
      ne(),
      g(),
      m(),
      O(),
      j(),
      (F = o()),
      (I = t({
        lower: {
          id: `learningBlock.cartesianTripleIntegral.lowerBound`,
          defaultMessage: `Lower {axis} integration bound`,
        },
        upper: {
          id: `learningBlock.cartesianTripleIntegral.upperBound`,
          defaultMessage: `Upper {axis} integration bound`,
        },
      })),
      (L = (e) => {
        let [t, n] = (0, P.useState)(null);
        return (
          (0, P.useEffect)(() => {
            let t = e.current;
            if (!t) return;
            let r = () => {
              let e = window.getComputedStyle(t),
                r = (t) => e.getPropertyValue(t).trim() || e.color,
                i = {
                  accent: r(`--learning-block-accent`),
                  axis: r(`--text-tertiary`),
                  primary: r(`--learning-block-color-primary`),
                  secondary: r(`--learning-block-color-secondary`),
                };
              n((e) =>
                e && Object.keys(i).every((t) => e[t] === i[t]) ? e : i,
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
      (R = (e) => {
        let [t, n] = (0, P.useState)(() => typeof IntersectionObserver > `u`);
        return (
          (0, P.useEffect)(() => {
            let t = e.current;
            if (!t || typeof IntersectionObserver > `u`) return;
            let r = new IntersectionObserver(
              ([e]) => n(e?.isIntersecting ?? !1),
              { rootMargin: `48px 0px` },
            );
            return (r.observe(t), () => r.disconnect());
          }, [e]),
          t
        );
      }),
      (z = (e, t) =>
        e.formatNumber(Math.abs(t) < 1e-9 ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (B = (e, t) => z(e, t).replaceAll(`,`, `{,}`)),
      (V = (e) => [...D(e)]),
      (H = (e) => {
        let t = [];
        for (let n = 0; n + 1 < e.grid.length; n += 1)
          for (let r = 0; r + 1 < e.grid[n].length; r += 1) {
            let i = e.grid[n][r],
              a = e.grid[n + 1][r],
              o = e.grid[n + 1][r + 1],
              s = e.grid[n][r + 1];
            i &&
              a &&
              o &&
              s &&
              t.push(...D(i), ...D(a), ...D(o), ...D(i), ...D(o), ...D(s));
          }
        let n = new s();
        return (
          n.setAttribute(`position`, new c(t, 3)),
          n.computeVertexNormals(),
          n
        );
      }),
      (U = ({ active: e, colors: t, face: n }) => {
        let r = (0, P.useMemo)(() => H(n), [n]);
        return (
          (0, P.useEffect)(() => () => r.dispose(), [r]),
          (0, F.jsx)(`mesh`, {
            geometry: r,
            renderOrder: e ? 2 : 1,
            children: (0, F.jsx)(`meshBasicMaterial`, {
              color: e ? t.accent : t.secondary,
              depthWrite: !1,
              opacity: e ? (n.side === `upper` ? 0.24 : 0.14) : 0.085,
              side: 2,
              transparent: !0,
            }),
          })
        );
      }),
      (W = ({
        color: e,
        from: t,
        opacity: n = 1,
        points: r,
        to: i,
        width: a = 1.5,
      }) =>
        (0, F.jsx)(C, {
          color: e,
          depthWrite: !1,
          lineWidth: a,
          opacity: n,
          points: (r ?? (t && i ? [t, i] : [])).map(V),
          transparent: n < 1,
        })),
      (G = ({ color: e, extent: t, showLabels: n }) => {
        let r = [
          { axis: `x`, from: [-t, 0, 0], to: [t, 0, 0] },
          { axis: `y`, from: [0, -t, 0], to: [0, t, 0] },
          { axis: `z`, from: [0, 0, -t], to: [0, 0, t] },
        ];
        return (0, F.jsx)(`group`, {
          children: r.map(({ axis: t, from: r, to: i }) =>
            (0, F.jsxs)(
              `group`,
              {
                children: [
                  (0, F.jsx)(W, {
                    color: e,
                    from: r,
                    opacity: 0.46,
                    to: i,
                    width: 0.95,
                  }),
                  n
                    ? (0, F.jsx)(S, {
                        center: !0,
                        position: V(i),
                        children: (0, F.jsx)(h, {
                          latex: t,
                          className: `pointer-events-none text-xs whitespace-nowrap`,
                          style: { color: e },
                        }),
                      })
                    : null,
                ],
              },
              t,
            ),
          ),
        });
      }),
      (K = (e, t) => {
        let n = e.values.activeAxis,
          r = e.faces.find((e) => e.axis === n && e.side === t),
          i = r ? Math.floor(r.grid.length / 2) : 0,
          a = r?.grid[i] ? Math.floor(r.grid[i].length / 2) : 0,
          [o, s, c] = r?.grid[i]?.[a] ?? e.center,
          l = t === `lower` ? -0.35 : 0.35;
        return n === `x`
          ? [o + l, s, c]
          : n === `y`
            ? [o, s + l, c]
            : [o, s, c + l];
      }),
      (q = (e, t, n, r) =>
        N(
          e.parsed.expressions[t][n],
          e.parsed.bounds[t][n],
          e.bounds[t][n],
          (e) => B(r, e),
        )),
      (J = (e, t, n, r) =>
        E(
          r,
          N(
            e.parsed.expressions[t][n],
            e.parsed.bounds[t][n],
            e.bounds[t][n],
            (e) => z(r, e),
          ),
        )),
      (Y = ({ analysis: e, colors: t, intl: n, isThumbnail: r }) => {
        let i = e.values.activeAxis,
          a = e.bounds[i],
          o = a.lower === a.upper ? [`upper`] : [`lower`, `upper`];
        return (0, F.jsxs)(`group`, {
          children: [
            e.faces.map((e) =>
              (0, F.jsx)(
                U,
                { active: e.axis === i, colors: t, face: e },
                `${e.axis}:${e.side}`,
              ),
            ),
            e.edges.map((e, n) =>
              (0, F.jsx)(
                W,
                {
                  color: e.axis === i ? t.accent : t.primary,
                  opacity: e.axis === i ? 0.95 : 0.7,
                  points: e.points,
                  width: e.axis === i ? 2.45 : 1.35,
                },
                `${e.axis}:${n}`,
              ),
            ),
            r
              ? null
              : o.map((r) =>
                  (0, F.jsx)(
                    S,
                    {
                      center: !0,
                      position: V(K(e, r)),
                      children: (0, F.jsx)(h, {
                        latex: `${i}=${q(e, i, r, n)}`,
                        className: `pointer-events-none text-xs font-semibold whitespace-nowrap`,
                        style: { color: t.accent },
                      }),
                    },
                    r,
                  ),
                ),
          ],
        });
      }),
      (X = ({ values: e, setValues: t }) => {
        let r = i(),
          a = A(e),
          o = k.filter((e) => {
            let t = a.parsed.expressions[e];
            return (
              t.lower.dependencies.length === 0 &&
              t.upper.dependencies.length === 0
            );
          }),
          s = _(r),
          c = (e, [n, r]) => {
            t((t) => {
              let i = A({
                ...t,
                [`${e}Lower`]: n,
                [`${e}Upper`]: r,
                activeAxis: e,
              }).values;
              return i[`${e}Lower`] === n && i[`${e}Upper`] === r ? i : t;
            }, u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, F.jsx)(p, {
          screenReaderContent: (0, F.jsx)(n, {
            id: `learningBlock.cartesianTripleIntegral.controlsDescription`,
            defaultMessage: `Adjust the constant Cartesian integration bounds to reshape the three-dimensional region.`,
          }),
          children: (0, F.jsx)(T, {
            inputs: o.map((e) => {
              let n = r.formatMessage(I.lower, { axis: e }),
                i = r.formatMessage(I.upper, { axis: e }),
                o = a.bounds[e],
                l = o.lower > o.upper,
                d = l ? [o.upper, o.lower] : [o.lower, o.upper],
                f = l ? [i, n] : [n, i],
                p = l
                  ? [z(r, o.upper), z(r, o.lower)]
                  : [z(r, o.lower), z(r, o.upper)];
              return {
                ...s,
                variable: e,
                variableFormat: `katex`,
                min: -a.rangeLimit,
                max: a.rangeLimit,
                step: M,
                value: o.upper,
                ariaLabel: i,
                ariaValueText: z(r, o.upper),
                onChange: (t) =>
                  c(e, [l ? Math.max(o.lower, t) : Math.min(o.lower, t), t]),
                range: {
                  values: d,
                  ariaLabels: f,
                  ariaValueTexts: p,
                  displayValues: [z(r, o.lower), z(r, o.upper)],
                  onChange: (t) => c(e, l ? [t[1], t[0]] : t),
                },
                onActiveChange: (n) => {
                  n &&
                    a.values.activeAxis !== e &&
                    t(
                      (t) => ({ ...t, activeAxis: e }),
                      u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              };
            }),
          }),
        });
      }),
      (Z = ({
        analysis: e,
        ariaLabel: t,
        groundAxis: n = `z`,
        presentationMode: r,
      }) => {
        let a = i(),
          o = (0, P.useRef)(null),
          s = L(o),
          c = R(o),
          l = r === `thumbnail`,
          u = l
            ? Math.max(1.1, e.parsed.maxCoordinate + 0.25)
            : e.rangeLimit + 0.3,
          d = l
            ? Math.max(1.5, e.parsed.maxCoordinate + 0.55)
            : e.rangeLimit + 0.7;
        return (0, F.jsx)(`div`, {
          ref: o,
          "aria-label": t,
          className: `text-token-text-primary relative w-full overflow-hidden ${l ? `h-full` : `h-[246px] sm:h-[270px]`}`,
          role: `img`,
          children:
            s && c
              ? (0, F.jsxs)(b, {
                  "aria-hidden": `true`,
                  camera: {
                    fov: l ? 35 : 40,
                    position: [d * 1.65, d * 1.42, d * 1.7],
                  },
                  dpr: [1, 1.5],
                  frameloop: `demand`,
                  gl: {
                    alpha: !0,
                    antialias: !0,
                    powerPreference: `low-power`,
                  },
                  style: { height: `100%`, touchAction: `none`, width: `100%` },
                  children: [
                    (0, F.jsx)(`ambientLight`, { intensity: 1.45 }),
                    (0, F.jsx)(`directionalLight`, {
                      intensity: 1.3,
                      position: [4, 7, 5],
                    }),
                    l
                      ? null
                      : (0, F.jsx)(`gridHelper`, {
                          args: [e.rangeLimit * 2, 8, s.axis, s.axis],
                          "material-opacity": 0.13,
                          "material-transparent": !0,
                          rotation:
                            n === `x`
                              ? [0, 0, Math.PI / 2]
                              : n === `y`
                                ? [Math.PI / 2, 0, 0]
                                : [0, 0, 0],
                        }),
                    (0, F.jsx)(G, { color: s.axis, extent: u, showLabels: !l }),
                    (0, F.jsx)(Y, {
                      analysis: e,
                      colors: s,
                      intl: a,
                      isThumbnail: l,
                    }),
                    l
                      ? null
                      : (0, F.jsx)(x, {
                          enableDamping: !1,
                          enablePan: !1,
                          enableZoom: !1,
                          minPolarAngle: 0.18,
                          maxPolarAngle: Math.PI - 0.18,
                        }),
                  ],
                })
              : null,
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        let n = i(),
          r = (0, P.useMemo)(() => A(e), [e]),
          a = n.formatMessage(
            {
              id: `learningBlock.cartesianTripleIntegral.visualizationDescription`,
              defaultMessage: `Cartesian triple-integral region with x from {xLower} to {xUpper}, y from {yLower} to {yUpper}, and z from {zLower} to {zUpper}. The oriented bounds enclose approximately {volumeCount, plural, one {{volume} cubic unit} other {{volume} cubic units}} of signed volume.`,
            },
            {
              xLower: J(r, `x`, `lower`, n),
              xUpper: J(r, `x`, `upper`, n),
              yLower: J(r, `y`, `lower`, n),
              yUpper: J(r, `y`, `upper`, n),
              zLower: J(r, `z`, `lower`, n),
              zUpper: J(r, `z`, `upper`, n),
              volume: z(n, r.volume),
              volumeCount: r.volume,
            },
          );
        return (0, F.jsx)(Z, {
          analysis: r,
          ariaLabel: a,
          presentationMode: t,
        });
      }));
  }))();
}
export { $ as i, X as n, Q as r, Z as t };
//# sourceMappingURL=visualization-1187a04e005d.js.map
