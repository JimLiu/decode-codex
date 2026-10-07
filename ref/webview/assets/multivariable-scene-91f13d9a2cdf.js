import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  A as o,
  Cr as s,
  Ha as c,
  Lr as l,
  Nt as u,
  Oi as d,
  Va as f,
} from "./three.core-cb39b1271a0d.js";
import { r as p } from "./three.module-b65ff644899d.js";
import { n as m, t as h } from "./learning-block-katex-c3eca68090f3.js";
import { a as g, t as _ } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  i as v,
  n as y,
  r as b,
  t as ee,
  u as x,
} from "./OrbitControls-164a04c813c2.js";
import { i as te, n as ne, r as re, t as ie } from "./Line-db23d1bfa65e.js";
import {
  a as ae,
  i as oe,
  l as S,
  o as C,
  r as se,
  t as w,
} from "./multivariable-geometry-1d1450791b70.js";
var T,
  E,
  D,
  O,
  k,
  A,
  j,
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
  X,
  Z,
  Q,
  $,
  ce,
  le,
  ue;
function de() {
  return (de = e(() => {
    (te(),
      ne(),
      y(),
      v(),
      (T = i()),
      n(),
      p(),
      m(),
      g(),
      se(),
      (E = a()),
      (D = b),
      (O = re),
      (k = ie),
      (A = `ambientLight`),
      (j = `directionalLight`),
      (M = `group`),
      (N = `mesh`),
      (P = `cylinderGeometry`),
      (F = `coneGeometry`),
      (I = `sphereGeometry`),
      (L = `meshBasicMaterial`),
      (R = `meshStandardMaterial`),
      (z = Math.PI / 12),
      (B = t({
        cameraInstructions: {
          id: `learningBlock.multivariable.cameraInstructions`,
          defaultMessage: `Use the arrow keys to rotate the three-dimensional scene`,
        },
        pointInstructions: {
          id: `learningBlock.multivariable.pointInstructions`,
          defaultMessage: `Use the arrow keys to move horizontally or vertically, and Page Up or Page Down to move in depth`,
        },
        adjustPoint: {
          id: `learningBlock.multivariable.adjustPoint`,
          defaultMessage: `Adjust point`,
        },
      })),
      (V = {
        accent: `var(--learning-block-accent)`,
        primary: `var(--learning-block-color-primary)`,
        secondary: `var(--learning-block-color-secondary)`,
        third: `var(--learning-block-color-third)`,
        fourth: `var(--learning-block-color-fourth)`,
        neutral: `var(--text-secondary)`,
      }),
      (H = ({ x: e, y: t, z: n }) => [e, t, n]),
      (U = (e) => {
        let [t, n] = (0, T.useState)(null);
        return (
          (0, T.useEffect)(() => {
            let t = e.current;
            if (!t) return;
            let r = () => {
              let e = window.getComputedStyle(t),
                r = (t) => e.getPropertyValue(t).trim() || e.color,
                i = {
                  accent: r(`--learning-block-accent`),
                  primary: r(`--learning-block-color-primary`),
                  secondary: r(`--learning-block-color-secondary`),
                  third: r(`--learning-block-color-third`),
                  fourth: r(`--learning-block-color-fourth`),
                  neutral: r(`--text-secondary`),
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
      (W = (e) => {
        let [t, n] = (0, T.useState)(() => typeof IntersectionObserver > `u`);
        return (
          (0, T.useEffect)(() => {
            let t = e.current;
            if (!t || typeof IntersectionObserver > `u`) return;
            let r = new IntersectionObserver(([e]) => {
              n(e?.isIntersecting ?? !1);
            });
            return (r.observe(t), () => r.disconnect());
          }, [e]),
          t
        );
      }),
      (G = ({ position: e }) => {
        let t = x((e) => e.camera),
          n = x((e) => e.invalidate);
        return (
          (0, T.useEffect)(() => {
            (t.position.set(e[0], e[1], e[2]),
              t.lookAt(0, 0, 0),
              t.updateMatrixWorld(),
              n());
          }, [t, n, e[0], e[1], e[2]]),
          null
        );
      }),
      (K = ({ arrow: e, colors: t, showLabel: n }) => {
        let r = e.from ?? C(0, 0, 0),
          i = w(e.to, S(r, -1)),
          a = oe(i);
        if (a < 1e-5) return null;
        let o = ae(i),
          s = new l().setFromUnitVectors(new c(0, 1, 0), new c(o.x, o.y, o.z)),
          u = Math.min(e.headLength ?? (e.emphasis ? 0.32 : 0.24), a * 0.3),
          d = e.shaftRadius ?? (e.emphasis ? 0.046 : 0.034),
          f = e.headRadius ?? (e.emphasis ? 0.13 : 0.1),
          p = a - u,
          m = w(r, S(o, p / 2)),
          g = w(r, S(o, p + u / 2)),
          _ = t[e.role ?? `primary`];
        return (0, E.jsxs)(M, {
          children: [
            (0, E.jsxs)(N, {
              position: H(m),
              quaternion: s.toArray(),
              children: [
                (0, E.jsx)(P, { args: [d, d, p, 16] }),
                (0, E.jsx)(R, { color: _, roughness: 0.45 }),
              ],
            }),
            (0, E.jsxs)(N, {
              position: H(g),
              quaternion: s.toArray(),
              children: [
                (0, E.jsx)(F, { args: [f, u, 18] }),
                (0, E.jsx)(R, { color: _, roughness: 0.42 }),
              ],
            }),
            n && e.label
              ? (0, E.jsx)(O, {
                  center: !0,
                  position: H(w(e.to, S(o, 0.18))),
                  children: (0, E.jsx)(h, {
                    latex: e.label,
                    className: `pointer-events-none text-xs font-semibold whitespace-nowrap`,
                    style: { color: _ },
                  }),
                })
              : null,
          ],
        });
      }),
      (q = (e) => {
        let t = new o();
        return (
          t.setAttribute(
            `position`,
            new u(
              [0, 1, 2, 0, 2, 3].flatMap((t) => H(e[t])),
              3,
            ),
          ),
          t.computeVertexNormals(),
          t
        );
      }),
      (J = ({ patch: e, colors: t }) => {
        let n = (0, T.useMemo)(() => q(e.corners), [e.corners]);
        return (0, E.jsx)(N, {
          geometry: n,
          renderOrder: 1,
          children: (0, E.jsx)(L, {
            color: t[e.role ?? `secondary`],
            side: 2,
            transparent: !0,
            opacity: e.opacity ?? 0.16,
            depthWrite: !1,
          }),
        });
      }),
      (Y = (e, t) => {
        if (!t) return e.length > 1 ? [e] : [];
        let n = [],
          r = [];
        return (
          e.forEach((e, i) => {
            t[i] ? r.push(e) : (r.length > 1 && n.push(r), (r = []));
          }),
          r.length > 1 && n.push(r),
          n
        );
      }),
      (X = (0, T.memo)(function ({ surface: e, colors: t }) {
        let n = (0, T.useMemo)(() => {
            let t = [];
            for (let n = 0; n + 1 < e.grid.length; n += 1)
              for (let r = 0; r + 1 < e.grid[n].length; r += 1) {
                if (
                  e.validity &&
                  (!e.validity[n]?.[r] ||
                    !e.validity[n + 1]?.[r] ||
                    !e.validity[n + 1]?.[r + 1] ||
                    !e.validity[n]?.[r + 1])
                )
                  continue;
                let i = e.grid[n][r],
                  a = e.grid[n + 1][r],
                  o = e.grid[n + 1][r + 1],
                  s = e.grid[n][r + 1];
                (t.push(...H(i), ...H(a), ...H(o)),
                  t.push(...H(i), ...H(o), ...H(s)));
              }
            let n = new o();
            return (
              n.setAttribute(`position`, new u(t, 3)),
              n.computeVertexNormals(),
              n
            );
          }, [e.grid, e.validity]),
          r = t[e.role ?? `secondary`],
          i = e.grid[0]?.length ?? 0,
          a = (0, T.useMemo)(
            () =>
              e.grid.flatMap((t, n) =>
                Y(t, e.validity?.[n]).map((e, t) => ({
                  key: `row-${n}-${t}`,
                  points: e.map(H),
                })),
              ),
            [e.grid, e.validity],
          ),
          s = (0, T.useMemo)(
            () =>
              Array.from({ length: i }, (t, n) => ({
                points: e.grid.map((e) => e[n]),
                validity: e.validity?.map((e) => e[n]),
              })).flatMap(({ points: e, validity: t }, n) =>
                Y(e, t).map((e, t) => ({
                  key: `column-${n}-${t}`,
                  points: e.map(H),
                })),
              ),
            [i, e.grid, e.validity],
          );
        return (0, E.jsxs)(M, {
          children: [
            (0, E.jsx)(N, {
              geometry: n,
              renderOrder: 1,
              children: (0, E.jsx)(L, {
                color: r,
                side: 2,
                transparent: !0,
                opacity: e.opacity ?? 0.17,
                depthWrite: !1,
              }),
            }),
            a.map(({ key: t, points: n }) =>
              (0, E.jsx)(
                k,
                {
                  points: n,
                  color: r,
                  transparent: !0,
                  opacity: e.wireOpacity ?? 0.5,
                  lineWidth: 0.9,
                },
                t,
              ),
            ),
            s.map(({ key: t, points: n }) =>
              (0, E.jsx)(
                k,
                {
                  points: n,
                  color: r,
                  transparent: !0,
                  opacity: e.wireOpacity ?? 0.5,
                  lineWidth: 0.9,
                },
                t,
              ),
            ),
          ],
        });
      })),
      (Z = ({ curtain: e, colors: t }) => {
        let n = (0, T.useMemo)(() => {
          let t = [],
            n = Math.min(e.upper.length, e.lower.length);
          for (let r = 0; r + 1 < n; r += 1) {
            let n = e.upper[r],
              i = e.upper[r + 1],
              a = e.lower[r],
              o = e.lower[r + 1];
            t.push(...H(n), ...H(a), ...H(o), ...H(n), ...H(o), ...H(i));
          }
          let r = new o();
          return (
            r.setAttribute(`position`, new u(t, 3)),
            r.computeVertexNormals(),
            r
          );
        }, [e.lower, e.upper]);
        return (0, E.jsx)(N, {
          geometry: n,
          renderOrder: 1,
          children: (0, E.jsx)(L, {
            color: t[e.role ?? `primary`],
            side: 2,
            transparent: !0,
            opacity: e.opacity ?? 0.22,
            depthWrite: !1,
          }),
        });
      }),
      (Q = ({
        colors: e,
        extent: t,
        extents: n,
        labelScale: r = 1,
        labels: i = [`x`, `y`, `z`],
        showLabels: a,
      }) =>
        (0, E.jsx)(M, {
          children: [
            { endpoint: C(n?.[0] ?? t, 0, 0), label: i[0] },
            { endpoint: C(0, n?.[1] ?? t, 0), label: i[1] },
            { endpoint: C(0, 0, n?.[2] ?? t), label: i[2] },
          ].map(({ endpoint: t, label: n }) =>
            (0, E.jsxs)(
              M,
              {
                children: [
                  (0, E.jsx)(k, {
                    points: [H(S(t, -1)), H(t)],
                    color: e.neutral,
                    transparent: !0,
                    opacity: 0.32,
                    lineWidth: 0.85,
                  }),
                  a
                    ? (0, E.jsx)(O, {
                        center: !0,
                        position: H(S(t, r)),
                        children: (0, E.jsx)(h, {
                          latex: n,
                          className: `pointer-events-none text-xs whitespace-nowrap`,
                          style: { color: e.neutral },
                        }),
                      })
                    : null,
                ],
              },
              n,
            ),
          ),
        })),
      ($ = ({
        colors: e,
        coordinateGroupRef: t,
        index: n,
        interactive: r,
        onDragActiveChange: i,
        onDragPoint: a,
        point: o,
        showLabel: l,
      }) => {
        let u = (0, T.useRef)(null),
          p = (0, T.useRef)(new f()),
          m = (0, T.useRef)(null),
          g = r && o.draggable && a !== void 0,
          _ = (e, t) => {
            let n = e.nativeEvent.target;
            if (!(n instanceof HTMLElement)) return e.ray;
            let r = t ?? n.getBoundingClientRect();
            return r.width === 0 || r.height === 0
              ? e.ray
              : (p.current.set(
                  ((e.nativeEvent.clientX - r.left) / r.width) * 2 - 1,
                  -((e.nativeEvent.clientY - r.top) / r.height) * 2 + 1,
                ),
                (m.current ??= new d()),
                m.current.setFromCamera(p.current, e.camera),
                m.current.ray);
          },
          v = (e, t) => {
            let n = e.nativeEvent.target;
            n instanceof HTMLElement && (n.style.cursor = t);
          },
          y = (e) => {
            if (o.hitTolerancePixels === void 0) return !0;
            let n = e.nativeEvent.target,
              r = t.current;
            if (!(n instanceof HTMLElement) || !r) return !0;
            let i = n.getBoundingClientRect();
            if (i.width === 0 || i.height === 0) return !0;
            r.updateWorldMatrix(!0, !1);
            let a = (t) => {
                let n = r.localToWorld(new c(t.x, t.y, t.z)).project(e.camera);
                return {
                  x: i.left + ((n.x + 1) * i.width) / 2,
                  y: i.top + ((1 - n.y) * i.height) / 2,
                };
              },
              s = a(o.point),
              l = a(o.dragOrigin ?? o.point),
              u = s.x - l.x,
              d = s.y - l.y,
              f = u * u + d * d,
              p =
                f > 0
                  ? Math.min(
                      1,
                      Math.max(
                        0,
                        ((e.nativeEvent.clientX - l.x) * u +
                          (e.nativeEvent.clientY - l.y) * d) /
                          f,
                      ),
                    )
                  : 1,
              m = l.x + p * u,
              h = l.y + p * d,
              g =
                e.nativeEvent.pointerType === `touch`
                  ? Math.max(o.hitTolerancePixels, 22)
                  : o.hitTolerancePixels;
            return (
              Math.hypot(
                e.nativeEvent.clientX - m,
                e.nativeEvent.clientY - h,
              ) <= g
            );
          },
          b = (e) => {
            let t = u.current;
            if (t && t.pointerId === e.pointerId) {
              ((u.current = null), i(!1), v(e, `grab`));
              try {
                e.target.releasePointerCapture?.(e.pointerId);
              } catch {}
              e.stopPropagation();
            }
          };
        return (0, E.jsxs)(M, {
          position: H(o.point),
          onPointerDown: g
            ? (e) => {
                if (!g || !y(e)) return;
                let n = new c(o.point.x, o.point.y, o.point.z);
                (t.current?.updateWorldMatrix(!0, !1),
                  t.current?.localToWorld(n));
                let r = e.camera.getWorldDirection(new c()),
                  a = new s().setFromNormalAndCoplanarPoint(r, n),
                  l = _(e).intersectPlane(a, new c());
                if (!l) return;
                let d = e.nativeEvent.target;
                if (!(d instanceof HTMLElement)) return;
                let f = d.getBoundingClientRect();
                ((u.current = {
                  bounds: {
                    height: f.height,
                    left: f.left,
                    top: f.top,
                    width: f.width,
                  },
                  offset: n.sub(l),
                  plane: a,
                  pointerId: e.pointerId,
                }),
                  i(!0),
                  v(e, `grabbing`));
                try {
                  e.target.setPointerCapture?.(e.pointerId);
                } catch {}
                e.stopPropagation();
              }
            : void 0,
          onPointerMove: g
            ? (e) => {
                let r = u.current;
                if (!g) return;
                if (!r) {
                  v(e, y(e) ? `grab` : `auto`);
                  return;
                }
                if (r.pointerId !== e.pointerId) return;
                if (e.buttons === 0) {
                  b(e);
                  return;
                }
                let i = _(e, r.bounds).intersectPlane(r.plane, new c());
                if (!i) return;
                let o = i.add(r.offset);
                (t.current?.worldToLocal(o),
                  a(n, C(o.x, o.y, o.z)),
                  e.stopPropagation());
              }
            : void 0,
          onPointerUp: g ? b : void 0,
          onPointerCancel: g ? b : void 0,
          onLostPointerCapture: g ? b : void 0,
          onPointerOver: g ? (e) => v(e, y(e) ? `grab` : `auto`) : void 0,
          onPointerOut: g
            ? (e) => v(e, u.current ? `grabbing` : `auto`)
            : void 0,
          children: [
            g
              ? (0, E.jsxs)(N, {
                  children: [
                    (0, E.jsx)(I, { args: [o.hitRadius ?? 0.36, 16, 12] }),
                    (0, E.jsx)(L, {
                      transparent: !0,
                      opacity: 0,
                      depthWrite: !1,
                    }),
                  ],
                })
              : null,
            (0, E.jsxs)(N, {
              children: [
                (0, E.jsx)(I, { args: [o.radius ?? 0.085, 20, 16] }),
                (0, E.jsx)(R, { color: e[o.role ?? `accent`] }),
              ],
            }),
            l && o.label
              ? (0, E.jsx)(O, {
                  center: !0,
                  position: [0.18, 0.14, 0],
                  children: (0, E.jsx)(h, {
                    latex: o.label,
                    className: `pointer-events-none text-xs font-semibold whitespace-nowrap`,
                    style: { color: e[o.role ?? `accent`] },
                  }),
                })
              : null,
          ],
        });
      }),
      (ce = ({
        scene: e,
        ariaLabel: t,
        presentationMode: n,
        onDragPoint: i,
      }) => {
        let a = r(),
          o = (0, T.useRef)(null),
          s = (0, T.useRef)(null),
          c = (0, T.useRef)(null),
          l = U(o),
          u = W(o),
          d = n === `thumbnail`,
          f = !d && e.cameraControls !== `fixed`,
          [p, m] = (0, T.useState)(!1),
          h = e.extent ?? 2.8,
          g = e.camera ?? [h * 2.5, -h * 1.9, h * 2.7];
        return (0, E.jsxs)(E.Fragment, {
          children: [
            (0, E.jsx)(`div`, {
              ref: o,
              role: `img`,
              "aria-label": t,
              "aria-description": f
                ? a.formatMessage(B.cameraInstructions)
                : void 0,
              className: d
                ? `text-token-text-primary relative h-full w-full overflow-hidden`
                : `text-token-text-primary relative h-[246px] max-h-[270px] w-full overflow-hidden sm:h-[270px]`,
              onKeyDown: f
                ? (e) => {
                    let t = c.current;
                    if (t) {
                      switch (e.key) {
                        case `ArrowLeft`:
                          t.setAzimuthalAngle(t.getAzimuthalAngle() + z);
                          break;
                        case `ArrowRight`:
                          t.setAzimuthalAngle(t.getAzimuthalAngle() - z);
                          break;
                        case `ArrowUp`:
                          t.setPolarAngle(t.getPolarAngle() - z);
                          break;
                        case `ArrowDown`:
                          t.setPolarAngle(t.getPolarAngle() + z);
                          break;
                        default:
                          return;
                      }
                      e.preventDefault();
                    }
                  }
                : void 0,
              tabIndex: f ? 0 : void 0,
              children:
                l && u
                  ? (0, E.jsxs)(D, {
                      "aria-hidden": `true`,
                      camera: { position: g, fov: 38 },
                      dpr: [1, 1.5],
                      frameloop: `demand`,
                      gl: {
                        alpha: !0,
                        antialias: !0,
                        powerPreference: `low-power`,
                      },
                      style: {
                        height: `100%`,
                        touchAction: d ? `auto` : `none`,
                        width: `100%`,
                      },
                      children: [
                        (0, E.jsx)(G, { position: g }),
                        (0, E.jsx)(A, { intensity: 1.5 }),
                        (0, E.jsx)(j, { position: [5, 6, 8], intensity: 1.5 }),
                        (0, E.jsxs)(M, {
                          ref: s,
                          rotation:
                            e.upAxis === `y` ? void 0 : [-Math.PI / 2, 0, 0],
                          children: [
                            e.hideAxes
                              ? null
                              : (0, E.jsx)(Q, {
                                  colors: l,
                                  extent: h,
                                  extents: e.axisExtents,
                                  labelScale: e.axisLabelScale,
                                  labels: e.axisLabels,
                                  showLabels: !d,
                                }),
                            e.surfaces?.map((e, t) =>
                              (0, E.jsx)(
                                X,
                                { surface: e, colors: l },
                                `surface-${t}`,
                              ),
                            ),
                            e.patches?.map((e, t) =>
                              (0, E.jsx)(
                                J,
                                { patch: e, colors: l },
                                `patch-${t}`,
                              ),
                            ),
                            e.curtains?.map((e, t) =>
                              (0, E.jsx)(
                                Z,
                                { curtain: e, colors: l },
                                `curtain-${t}`,
                              ),
                            ),
                            e.lines?.map((e, t) =>
                              (0, E.jsx)(
                                k,
                                {
                                  points: e.points.map(H),
                                  color: l[e.role ?? `primary`],
                                  lineWidth: e.width ?? 1.7,
                                  transparent: !0,
                                  opacity: e.opacity ?? 0.9,
                                },
                                `line-${t}`,
                              ),
                            ),
                            e.spheres?.map((e, t) =>
                              (0, E.jsxs)(
                                M,
                                {
                                  position: H(e.center ?? C(0, 0, 0)),
                                  children: [
                                    (0, E.jsxs)(N, {
                                      children: [
                                        (0, E.jsx)(I, {
                                          args: [e.radius, 32, 24],
                                        }),
                                        (0, E.jsx)(L, {
                                          color: l[e.role ?? `secondary`],
                                          transparent: !0,
                                          opacity: e.opacity ?? 0.15,
                                          depthWrite: !1,
                                          side: 2,
                                        }),
                                      ],
                                    }),
                                    (0, E.jsxs)(N, {
                                      children: [
                                        (0, E.jsx)(I, {
                                          args: [e.radius, 18, 12],
                                        }),
                                        (0, E.jsx)(L, {
                                          color: l[e.role ?? `secondary`],
                                          transparent: !0,
                                          opacity: 0.28,
                                          wireframe: !0,
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                `sphere-${t}`,
                              ),
                            ),
                            e.arrows?.map((e, t) =>
                              (0, E.jsx)(
                                K,
                                { arrow: e, colors: l, showLabel: !d },
                                `arrow-${t}`,
                              ),
                            ),
                            e.points?.map((e, t) =>
                              (0, E.jsx)(
                                $,
                                {
                                  point: e,
                                  index: t,
                                  colors: l,
                                  coordinateGroupRef: s,
                                  interactive: !d,
                                  onDragActiveChange: m,
                                  onDragPoint: i,
                                  showLabel: !d,
                                },
                                `point-${t}`,
                              ),
                            ),
                          ],
                        }),
                        f
                          ? (0, E.jsx)(ee, {
                              ref: c,
                              enabled: !p,
                              enableDamping: !1,
                              enablePan: !1,
                              enableZoom: !1,
                              minPolarAngle: 0.18,
                              maxPolarAngle: Math.PI - 0.18,
                            })
                          : null,
                      ],
                    })
                  : null,
            }),
            !d && i
              ? e.points?.map((e, t) =>
                  e.draggable
                    ? (0, E.jsx)(
                        `button`,
                        {
                          type: `button`,
                          "aria-label": e.ariaLabel,
                          "aria-description": a.formatMessage(
                            B.pointInstructions,
                          ),
                          className: `bg-token-main-surface-primary sr-only start-3 bottom-3 z-10 rounded-md text-xs focus:not-sr-only`,
                          style: {
                            paddingBlock: `calc(var(--spacing) * 2)`,
                            paddingInline: `calc(var(--spacing) * 3)`,
                            position: `absolute`,
                          },
                          onKeyDown: (n) => {
                            let r = e.keyboardStep ?? 0.1,
                              a =
                                n.key === `ArrowLeft`
                                  ? C(-r, 0, 0)
                                  : n.key === `ArrowRight`
                                    ? C(r, 0, 0)
                                    : n.key === `ArrowDown`
                                      ? C(0, -r, 0)
                                      : n.key === `ArrowUp`
                                        ? C(0, r, 0)
                                        : n.key === `PageDown`
                                          ? C(0, 0, -r)
                                          : n.key === `PageUp`
                                            ? C(0, 0, r)
                                            : null;
                            a &&
                              (n.preventDefault(),
                              n.stopPropagation(),
                              i(t, w(e.point, a)));
                          },
                          children: a.formatMessage(B.adjustPoint),
                        },
                        `point-control-${t}`,
                      )
                    : null,
                )
              : null,
          ],
        });
      }),
      (le = ({
        scene: e,
        ariaLabel: t,
        presentationMode: n,
        onDragPoint: r,
      }) => {
        let i = e.segments?.map((e) => ({
            from: e.from,
            to: e.to,
            stroke: V[e.role ?? `primary`],
            strokeWidth: e.width ?? 2,
            opacity: e.opacity,
            strokeDasharray: e.dashed ? `5 4` : void 0,
            endMarker: e.arrow ? `arrow` : void 0,
          })),
          a = e.polygons?.map((e) => ({
            points: e.points,
            fill: V[e.role ?? `secondary`],
            opacity: e.opacity ?? 0.18,
          })),
          o = e.circles?.map((e) => ({
            center: e.center,
            radius: e.radius,
            stroke: V[e.role ?? `secondary`],
            strokeWidth: 1.6,
            opacity: e.opacity,
          })),
          s = e.points?.map((e) => ({
            x: e.point.x,
            y: e.point.y,
            label: n === `thumbnail` ? void 0 : e.label,
            labelStyle: `derived_pill`,
            draggable: n !== `thumbnail` && e.draggable,
            ariaLabel: e.ariaLabel,
            keyboardStep: e.keyboardStep,
            appearance: {
              fill: V[e.role ?? `accent`],
              stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              strokeWidth: 2,
              radius: 4,
            },
          })),
          c = e.curves?.map((e) => ({
            kind: `polyline`,
            points: e.points,
            closed: e.closed,
            stroke: V[e.role ?? `primary`],
            strokeWidth: e.width ?? 2,
            opacity: e.opacity,
          }));
        return (0, E.jsx)(_, {
          ariaLabel: t,
          presentationMode: n,
          canvasSize: { width: 360, height: 265, padding: 22 },
          viewport: { mode: `bounds`, bounds: e.bounds, paddingUnits: 0.18 },
          segments: i,
          polygons: a,
          circles: o,
          points: s,
          onDragPoint:
            n === `thumbnail` || !r
              ? void 0
              : (e, t, n) => r(e, C(n.x, n.y, 0)),
          series: c,
          xAxisLabel: `x`,
          yAxisLabel: `y`,
          showAxisLabels: n !== `thumbnail`,
          showCoordinateTooltip: e.showCoordinateTooltip,
        });
      }),
      (ue = ({
        scene: e,
        ariaLabel: t,
        presentationMode: n,
        onDragPoint: r,
      }) =>
        e.kind === `three`
          ? (0, E.jsx)(ce, {
              scene: e,
              ariaLabel: t,
              presentationMode: n,
              onDragPoint: r,
            })
          : (0, E.jsx)(le, {
              scene: e,
              ariaLabel: t,
              presentationMode: n,
              onDragPoint: r,
            })));
  }))();
}
export { de as n, ue as t };
//# sourceMappingURL=multivariable-scene-91f13d9a2cdf.js.map
