import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { A as a, Ha as o, Nt as s } from "./three.core-cb39b1271a0d.js";
import { r as c } from "./three.module-b65ff644899d.js";
import {
  m as l,
  o as u,
  u as d,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { r as f, t as p } from "./format-coordinate-75e277cc4ffc.js";
import {
  i as m,
  n as h,
  r as g,
  t as ee,
} from "./OrbitControls-164a04c813c2.js";
import { i as _, n as te, r as v, t as y } from "./Line-db23d1bfa65e.js";
import {
  a as b,
  c as ne,
  d as re,
  f as ie,
  i as ae,
  o as oe,
  p as x,
  r as se,
  u as ce,
} from "./equation-bfe7e0998958.js";
import { i as le, t as S } from "./restrictions-8f659f4a298b.js";
var C, ue;
function de() {
  return (de = e(() => {
    (r(),
      (C = i()),
      (ue = (e) =>
        (0, C.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, C.jsx)(`path`, {
              d: `M9.99976 7.875C11.1734 7.875 12.1248 8.8264 12.1248 10C12.1248 11.1736 11.1734 12.125 9.99976 12.125C8.82626 12.1249 7.87476 11.1735 7.87476 10C7.87476 8.82648 8.82626 7.87513 9.99976 7.875Z`,
              fill: `currentColor`,
            }),
            (0, C.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `M9.99976 1.625C10.483 1.625 10.8748 2.01675 10.8748 2.5V4.95898H13.3337C14.2769 4.95925 15.0416 5.72382 15.0417 6.66699V9.12891H17.4958C17.9787 9.12917 18.3706 9.52104 18.3708 10.0039C18.3708 10.4868 17.9796 10.8784 17.4968 10.8789H15.0417V13.334C15.0415 14.2771 14.2768 15.0417 13.3337 15.042H10.8748V17.5C10.8748 17.9832 10.483 18.375 9.99976 18.375C9.51662 18.3749 9.12476 17.9832 9.12476 17.5V15.042H6.66675C5.72357 15.0418 4.959 14.2771 4.95874 13.334V10.8789H2.49585C2.01276 10.8789 1.62111 10.4879 1.62085 10.0049C1.62085 9.52163 2.0126 9.12891 2.49585 9.12891H4.95874V6.66699C4.95892 5.72376 5.72352 4.95916 6.66675 4.95898H9.12476V2.5C9.12476 2.01683 9.51662 1.62513 9.99976 1.625ZM6.70874 13.292H13.2917V6.70898H6.70874V13.292Z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
var w, fe;
function pe() {
  return (pe = e(() => {
    ((w = ([e, t, n]) => [e, n, -t]), (fe = ([e, t, n]) => [e, -n, t]));
  }))();
}
var T,
  E,
  D,
  me,
  he,
  ge,
  _e,
  ve,
  ye,
  be,
  xe,
  Se,
  O,
  k,
  Ce,
  we,
  Te,
  Ee,
  De,
  A,
  Oe,
  ke,
  Ae;
function je() {
  return (je = e(() => {
    (ce(),
      le(),
      pe(),
      (T = 48),
      (E = 24),
      (D = 96),
      (me = 1e-9),
      (he = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 1, 0],
        [1, 1, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 1],
        [1, 1, 1],
      ]),
      (ge = he.slice(0, 4)),
      (_e = [
        [0, 5, 1, 7],
        [0, 1, 3, 7],
        [0, 3, 2, 7],
        [0, 2, 6, 7],
        [0, 6, 4, 7],
        [0, 4, 5, 7],
      ]),
      (ve = [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 2],
        [1, 3],
        [2, 3],
      ]),
      (ye = [
        [0, 1, 3],
        [0, 3, 2],
      ]),
      (be = [
        [0, 1],
        [1, 2],
        [2, 0],
      ]),
      (xe = (e, t) => {
        let n = e.value - t.value,
          r = n === 0 ? 0.5 : e.value / n;
        return [
          e.point[0] + r * (t.point[0] - e.point[0]),
          e.point[1] + r * (t.point[1] - e.point[1]),
          e.point[2] + r * (t.point[2] - e.point[2]),
        ];
      }),
      (Se = (e, ...t) => {
        for (let n of t) e.push(...w(n));
      }),
      (O = (e, t) => [e[0] - t[0], e[1] - t[1], e[2] - t[2]]),
      (k = (e, t) => e[0] * t[0] + e[1] * t[1] + e[2] * t[2]),
      (Ce = (e, t) => [
        e[1] * t[2] - e[2] * t[1],
        e[2] * t[0] - e[0] * t[2],
        e[0] * t[1] - e[1] * t[0],
      ]),
      (we = (e) => {
        let t = Math.hypot(...e);
        return t === 0 ? [0, 0, 0] : [e[0] / t, e[1] / t, e[2] / t];
      }),
      (Te = (e) => {
        let t = e.reduce(
            (t, n) => [
              t[0] + n[0] / e.length,
              t[1] + n[1] / e.length,
              t[2] + n[2] / e.length,
            ],
            [0, 0, 0],
          ),
          n = we(O(e[0], t)),
          r = we(Ce(O(e[1], e[0]), O(e[2], e[0]))),
          i = Ce(r, n);
        return e.toSorted(
          (e, r) =>
            Math.atan2(k(O(e, t), i), k(O(e, t), n)) -
            Math.atan2(k(O(r, t), i), k(O(r, t), n)),
        );
      }),
      (Ee = (e, t) => {
        let n = [];
        for (let [e, r] of ve) {
          let i = t[e],
            a = t[r];
          i.value <= 0 != a.value <= 0 && n.push(xe(i, a));
        }
        if (n.length === 3) Se(e, ...n);
        else if (n.length === 4) {
          let t = Te(n);
          (Se(e, t[0], t[1], t[2]), Se(e, t[0], t[2], t[3]));
        }
      }),
      (De = (e, t) => {
        let n = [];
        for (let [e, r] of be) {
          let i = t[e],
            a = t[r];
          i.value <= 0 != a.value <= 0 && n.push(xe(i, a));
        }
        n.length === 2 &&
          Math.hypot(...O(n[0], n[1])) > me &&
          e.push([w(n[0]), w(n[1])]);
      }),
      (A = (e) => e.map((e) => Math.round(e / me)).join(`:`)),
      (Oe = (e) => {
        let t = new Map();
        for (let [n, r] of e.entries())
          for (let e of r) {
            let r = A(e),
              i = t.get(r);
            i ? i.push(n) : t.set(r, [n]);
          }
        let n = new Set(e.keys()),
          r = (r) => {
            let i = A(r),
              a = t.get(i)?.find((e) => n.has(e));
            if (a === void 0) return null;
            n.delete(a);
            let [o, s] = e[a];
            return A(o) === i ? s : o;
          },
          i = [];
        for (; n.size > 0; ) {
          let t = n.values().next().value;
          if (t === void 0) break;
          n.delete(t);
          let a = [...e[t]],
            o = r(a[a.length - 1]);
          for (; o; ) (a.push(o), (o = r(o)));
          let s = r(a[0]);
          for (; s; ) (a.unshift(s), (s = r(s)));
          i.push(a);
        }
        return i;
      }),
      (ke = ({
        constants: e,
        equation: t,
        resolveFunction: n,
        restrictions: r = [],
      }) => {
        let i = [];
        for (let a = 0; a <= D; a += 1) {
          let o = -10 + (20 * a) / D;
          for (let a = 0; a <= D; a += 1) {
            let s = -10 + (20 * a) / D;
            i.push({
              point: [s, o, 0],
              value: S(r, { x: s, y: o })
                ? ae({
                    constants: e,
                    equation: t,
                    resolveFunction: n,
                    x: s,
                    y: o,
                    z: 0,
                  })
                : NaN,
            });
          }
        }
        let a = (e, t) => i[t * 97 + e],
          o = [];
        for (let e = 0; e < D; e += 1)
          for (let t = 0; t < D; t += 1) {
            let n = ge.map(([n, r]) => a(t + n, e + r));
            if (!n.some((e) => !Number.isFinite(e.value)))
              for (let e of ye)
                De(
                  o,
                  e.map((e) => n[e]),
                );
          }
        return Oe(o);
      }),
      (Ae = ({
        constants: e,
        equation: t,
        resolveFunction: n,
        restrictions: r = [],
        zRange: i = { max: 10, min: -10 },
      }) => {
        let a = [],
          o = [];
        for (let a = 0; a <= E; a += 1) {
          let s = i.min + ((i.max - i.min) * a) / E;
          for (let i = 0; i <= T; i += 1) {
            let a = -10 + (20 * i) / T;
            for (let i = 0; i <= T; i += 1) {
              let c = -10 + (20 * i) / T;
              o.push(
                S(r, { x: c, y: a })
                  ? ae({
                      constants: e,
                      equation: t,
                      resolveFunction: n,
                      x: c,
                      y: a,
                      z: s,
                    })
                  : NaN,
              );
            }
          }
        }
        let s = (e, t, n) => o[n * 2401 + t * 49 + e];
        for (let e = 0; e < E; e += 1)
          for (let t = 0; t < T; t += 1)
            for (let n = 0; n < T; n += 1) {
              let r = he.map(([r, a, o]) => ({
                point: [
                  -10 + (20 * (n + r)) / T,
                  -10 + (20 * (t + a)) / T,
                  i.min + ((i.max - i.min) * (e + o)) / E,
                ],
                value: s(n + r, t + a, e + o),
              }));
              if (!r.some((e) => !Number.isFinite(e.value))) {
                for (let e of _e)
                  if (
                    (Ee(
                      a,
                      e.map((e) => r[e]),
                    ),
                    a.length / 9 >= 7e4)
                  )
                    return a;
              }
            }
        return a;
      }));
  }))();
}
var j,
  M,
  N,
  P,
  Me,
  Ne,
  F,
  Pe,
  I,
  L,
  R,
  Fe,
  Ie,
  Le,
  z,
  Re,
  ze,
  Be,
  Ve,
  He,
  Ue,
  B,
  We,
  Ge,
  Ke,
  qe,
  V,
  H,
  Je,
  Ye,
  Xe,
  Ze,
  Qe,
  $e,
  et,
  tt,
  nt,
  U,
  rt,
  it,
  at,
  ot,
  W,
  G,
  st,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  K,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  q,
  J,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Y,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  X,
  Rt,
  zt,
  Bt,
  Vt,
  Z,
  Q,
  $,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn;
function rn() {
  return (rn = e(() => {
    (_(),
      te(),
      h(),
      m(),
      (j = r()),
      t(),
      c(),
      f(),
      d(),
      de(),
      ce(),
      le(),
      pe(),
      je(),
      (M = i()),
      (N = 10),
      (P = 96),
      (Me = 24),
      (Ne = 320),
      (F = 10),
      (Pe = [-F, -5, 0, 5, F]),
      (I = Pe.filter((e) => e !== 0)),
      (L = 0.38),
      (R = 10),
      (Fe = `#9298a0`),
      (Ie = `#a8adb4`),
      (Le = 15),
      (z = 2),
      (Re = [11, 9, 11]),
      (ze = [0, 28, 0.001]),
      (Be = 3),
      (Ve = Math.max(30, 2.5 * Math.max(F, Le))),
      (He = Math.hypot(...Re)),
      (Ue = Re.map((e) => (e * Ve) / He)),
      (B = 1e-6),
      (We = 0.01),
      (Ge = 0.31),
      (Ke = 0.31),
      (qe = 0.82),
      (V = 48),
      (H = 24),
      (Je = { max: Le, min: -15 }),
      (Ye = (e, { max: t, min: n }) => Math.max(n, Math.min(t, e))),
      (Xe = (e, { max: t, min: n }) => e >= n - B && e <= t + B),
      (Ze = g),
      (Qe = v),
      ($e = ee),
      (et = `ambientLight`),
      (tt = `directionalLight`),
      (nt = `gridHelper`),
      (U = `mesh`),
      (rt = `meshBasicMaterial`),
      (it = `meshStandardMaterial`),
      (at = `coneGeometry`),
      (ot = `sphereGeometry`),
      (W = y),
      (G = (e, t) => {
        let n = new a();
        return (
          n.setAttribute(`position`, new s(e, 3)),
          n.setIndex(t),
          n.computeVertexNormals(),
          n
        );
      }),
      (st = (e, t) => (e.length > 0 ? G(e, t) : void 0)),
      (ct = (e) => ({ geometry: e })),
      (lt = {
        color: `var(--text-tertiary)`,
        fontSize: `clamp(7px, 1.5cqw, 10px)`,
        fontWeight: 400,
        pointerEvents: `none`,
        userSelect: `none`,
        whiteSpace: `nowrap`,
      }),
      (ut = {
        ...lt,
        color: `var(--text-secondary)`,
        fontSize: 13,
        fontWeight: 600,
      }),
      (dt = {
        bottom: 12,
        display: `flex`,
        gap: 6,
        position: `absolute`,
        right: 12,
      }),
      (ft = {
        alignItems: `center`,
        border: `1px solid var(--border-light)`,
        borderRadius: 9999,
        background: `var(--bg-primary)`,
        boxShadow: `0 2px 8px rgb(0 0 0 / 8%)`,
        color: `var(--text-primary)`,
        cursor: `pointer`,
        display: `inline-flex`,
        height: 32,
        justifyContent: `center`,
        padding: 0,
        width: 32,
      }),
      (pt = {
        alignItems: `center`,
        background: `var(--bg-primary)`,
        border: `1px solid var(--border-light)`,
        borderRadius: 9999,
        bottom: 12,
        boxShadow: `0 2px 8px rgb(0 0 0 / 8%)`,
        color: `var(--text-primary)`,
        display: `inline-flex`,
        height: 32,
        justifyContent: `center`,
        left: 12,
        padding: 0,
        position: `absolute`,
        transition: `opacity 160ms ease, transform 160ms ease`,
        width: 32,
        zIndex: 2,
      }),
      (mt = {
        pointerEvents: `none`,
        transform: `translate3d(-50%, -100%, 0) scale(0.65)`,
        transformOrigin: `bottom center`,
      }),
      (ht = new o()),
      (gt = (e, t, n) => {
        let r = t.userData.graphContainer,
          i = r?.clientWidth || n.width,
          a = r?.clientHeight || n.height;
        return (
          ht.setFromMatrixPosition(e.matrixWorld).project(t),
          [((ht.x + 1) * i) / 2, ((1 - ht.y) * a) / 2]
        );
      }),
      (K = ({ children: e, position: t, style: n = lt }) =>
        (0, M.jsx)(Qe, {
          calculatePosition: gt,
          center: !0,
          position: t,
          style: { pointerEvents: `none` },
          children: (0, M.jsx)(`span`, {
            "data-graph-axis-position": t.join(`,`),
            style: n,
            children: e,
          }),
        })),
      (_t = () =>
        (0, M.jsxs)(M.Fragment, {
          children: [
            (0, M.jsx)(K, {
              position: [F + 0.75, 0, 0],
              style: ut,
              children: `x`,
            }),
            (0, M.jsx)(K, {
              position: [0, 0, -F - 0.75],
              style: ut,
              children: `y`,
            }),
            (0, M.jsx)(K, {
              position: [0, F + 0.75, 0],
              style: ut,
              children: `z`,
            }),
            Pe.map((e) =>
              (0, M.jsx)(K, { position: [e, 0, 0.42], children: e }, `x-${e}`),
            ),
            I.map((e) =>
              (0, M.jsx)(K, { position: [0.42, 0, -e], children: e }, `y-${e}`),
            ),
            I.map((e) =>
              (0, M.jsx)(
                K,
                { position: [0.48, e, 0], children: p(e, z) },
                `z-${e}`,
              ),
            ),
          ],
        })),
      (vt = ({ color: e, points: t, rotation: n }) =>
        (0, M.jsxs)(M.Fragment, {
          children: [
            (0, M.jsx)(W, {
              color: e,
              depthTest: !1,
              lineWidth: 1.75,
              points: t,
              renderOrder: R,
            }),
            (0, M.jsxs)(U, {
              position: t[1],
              raycast: () => null,
              renderOrder: R,
              rotation: n,
              children: [
                (0, M.jsx)(at, { args: [0.12, L, 12] }),
                (0, M.jsx)(rt, { color: e, depthTest: !1, depthWrite: !1 }),
              ],
            }),
          ],
        })),
      (yt = ({ color: e }) =>
        (0, M.jsxs)(M.Fragment, {
          children: [
            (0, M.jsx)(vt, {
              color: e,
              points: [
                [-F, 0, 0],
                [F + L / 2, 0, 0],
              ],
              rotation: [0, 0, -Math.PI / 2],
            }),
            (0, M.jsx)(vt, {
              color: e,
              points: [
                [0, 0, F],
                [0, 0, -F - L / 2],
              ],
              rotation: [-Math.PI / 2, 0, 0],
            }),
            (0, M.jsx)(vt, {
              color: e,
              points: [
                [0, -F, 0],
                [0, F + L / 2, 0],
              ],
            }),
            I.map((t) =>
              (0, M.jsx)(
                W,
                {
                  color: e,
                  depthTest: !1,
                  lineWidth: 1,
                  points: [
                    [-0.16, t, 0],
                    [0.16, t, 0],
                  ],
                  renderOrder: R,
                },
                `z-tick-${t}`,
              ),
            ),
          ],
        })),
      (bt = ({ color: e, point: [t, n, r] }) => {
        let i = `(${p(t, z)}, ${p(n, z)}, ${p(r, z)})`;
        return (0, M.jsx)(Qe, {
          position: [0, 0, 0],
          style: mt,
          children: (0, M.jsx)(u, {
            "aria-hidden": !0,
            bodyWidth: l(i),
            contentClassName: `text-[var(--learning-block-tooltip-text)] font-semibold`,
            fill: e,
            pointerSide: `bottom`,
            stroke: `var(--bg-primary)`,
            strokeWidth: 2,
            children: i,
          }),
        });
      }),
      (xt = ({ columnSteps: e, getPoint: t, rowSteps: n }) => {
        let r = [],
          i = [],
          a = [];
        for (let i = 0; i <= n; i += 1)
          for (let n = 0; n <= e; n += 1) {
            let e = t(n, i);
            (a.push(e != null), r.push(...w(e ?? [0, 0, 0])));
          }
        let o = e + 1;
        for (let t = 0; t < n; t += 1)
          for (let n = 0; n < e; n += 1) {
            let e = t * o + n,
              r = e + 1,
              s = e + o,
              c = s + 1;
            a[e] && a[r] && a[s] && a[c] && (i.push(e, s, r), i.push(r, s, c));
          }
        return G(r, i);
      }),
      (St = (e, t, n, r, i) =>
        xt({
          columnSteps: P,
          getPoint: (a, o) => {
            let s = -N + (2 * N * a) / P,
              c = -N + (2 * N * o) / P,
              l = b({
                constants: t,
                tokens: e,
                x: s,
                y: c,
                resolveFunction: i,
              });
            return Number.isFinite(l) && Xe(l, r) && S(n, { x: s, y: c })
              ? [s, c, l]
              : null;
          },
          rowSteps: P,
        })),
      (Ct = (e) => {
        if (e.some(({ value: e }) => !Number.isFinite(e))) return [];
        let t = [];
        for (let n = 0; n < e.length; n += 1) {
          let r = e[n],
            i = e[(n + 1) % e.length],
            a = r.value >= 0,
            o = i.value >= 0;
          if ((a && t.push(r), a !== o)) {
            let e = r.value / (r.value - i.value);
            t.push({
              value: 0,
              x: r.x + (i.x - r.x) * e,
              y: r.y + (i.y - r.y) * e,
            });
          }
        }
        return t;
      }),
      (wt = (e, t, n, r, i) => {
        let a = [],
          o = [],
          s = new Map(),
          c = [];
        for (let n = 0; n <= P; n += 1) {
          let r = -N + (2 * N * n) / P;
          for (let n = 0; n <= P; n += 1) {
            let a = -N + (2 * N * n) / P;
            c.push({
              value: b({
                constants: t,
                tokens: e,
                x: a,
                y: r,
                resolveFunction: i,
              }),
              x: a,
              y: r,
            });
          }
        }
        let l = (e) => {
            let t = w(e),
              n = t.map((e) => e.toFixed(10)).join(`:`),
              r = s.get(n);
            if (r != null) return r;
            let i = a.length / 3;
            return (s.set(n, i), a.push(...t), i);
          },
          u = (e, t) => {
            for (let i = 1; i < e.length - 1; i += 1) {
              let a = [e[0], e[i], e[i + 1]].map(({ value: e, x: n, y: r }) => [
                n,
                r,
                t * Math.sqrt(Math.max(0, e)),
              ]);
              if (!a.every(([e, t, i]) => Xe(i, r) && S(n, { x: e, y: t })))
                continue;
              let s = a.map(l);
              o.push(...(t === 1 ? s : [s[0], s[2], s[1]]));
            }
          },
          d = (e, t) => c[t * 97 + e];
        for (let e = 0; e < P; e += 1)
          for (let t = 0; t < P; t += 1) {
            let n = d(t, e),
              r = d(t + 1, e),
              i = d(t, e + 1),
              a = d(t + 1, e + 1);
            for (let e of [
              [n, i, r],
              [r, i, a],
            ]) {
              let t = Ct(e);
              t.length < 3 || (u(t, 1), u(t, -1));
            }
          }
        return G(a, o);
      }),
      (Tt = (e, t, n, r, i) => {
        let a = Array.from({ length: 97 }, (n, r) => {
          let a = -N + (2 * N * r) / P;
          return b({ constants: t, tokens: e, x: a, resolveFunction: i });
        });
        return xt({
          columnSteps: P,
          getPoint: (e, t) => {
            let i = -N + (2 * N * e) / P,
              o = a[e],
              s = r.min + ((r.max - r.min) * t) / Me;
            return Number.isFinite(o) &&
              Math.abs(o) <= N &&
              S(n, { x: i, y: o })
              ? [i, o, s]
              : null;
          },
          rowSteps: Me,
        });
      }),
      (Et = (e) =>
        (e.kind === `explicit-2d` ||
          e.kind === `implicit-2d` ||
          e.kind === `compound-2d-inequality`) &&
        x(e.relation)),
      (q = (e) =>
        (e.kind === `explicit-3d` ||
          e.kind === `implicit-3d` ||
          e.kind === `compound-3d-inequality`) &&
        x(e.relation)),
      (J = (e) => e === `<=` || e === `>=`),
      (Dt = (e) => ({ ...e, relation: `=` })),
      (Ot = (e) => e === `<` || e === `>`),
      (kt = (e, t, n, r) =>
        xt({
          columnSteps: P,
          getPoint: (i, a) => {
            let o = -N + (2 * N * i) / P,
              s = -N + (2 * N * a) / P;
            return oe({
              constants: t,
              equation: e,
              resolveFunction: r,
              x: o,
              y: s,
            }) && S(n, { x: o, y: s })
              ? [o, s, We]
              : null;
          },
          rowSteps: P,
        })),
      (At = (e, t, ...n) => {
        let r = e.length / 3;
        for (let t of n) e.push(...w(t));
        (t.push(r, r + 1, r + 2), t.push(r, r + 2, r + 3));
      }),
      (jt = (e, t, n) => {
        if (n.length < 3) return;
        let r = e.length / 3;
        for (let t of n) e.push(...w(t));
        for (let e = 1; e < n.length - 1; e += 1) t.push(r, r + e, r + e + 1);
      }),
      (Mt = (e, t) => e.some((e) => e.type === `identifier` && e.value === t)),
      (Y = (e, t, n) => e + (t - e) * n),
      (Nt = (e, t) => {
        let n = Ye(e.lower, t),
          r = Ye(e.upper, t);
        return {
          lower: n,
          lowerInclusive: n === e.lower && e.lowerInclusive,
          restrictionZ: (n + r) / 2,
          upper: r,
          upperInclusive: r === e.upper && e.upperInclusive,
        };
      }),
      (Pt = (e, t) =>
        Number.isFinite(e) && (t === `<` || t === `<=` ? e <= 0 : e >= 0)),
      (Ft = (e, t, n) => ({
        lower: Y(e.lower, t.lower, n),
        lowerInclusive: e.lowerInclusive || t.lowerInclusive,
        restrictionZ: Y(e.restrictionZ, t.restrictionZ, n),
        upper: Y(e.upper, t.upper, n),
        upperInclusive: e.upperInclusive || t.upperInclusive,
        x: Y(e.x, t.x, n),
        y: Y(e.y, t.y, n),
      })),
      (It = (e, { relation: t, valueAt: n }) => {
        if (e.length < 3) return [];
        let r = [];
        for (let i = 0; i < e.length; i += 1) {
          let a = e[i],
            o = e[(i + 1) % e.length],
            s = n(a),
            c = n(o),
            l = Pt(s, t),
            u = Pt(c, t);
          if (l && u) {
            r.push(o);
            continue;
          }
          if (!l && !u) continue;
          let d =
              Number.isFinite(s) && Number.isFinite(c) && s !== c
                ? Math.max(0, Math.min(1, s / (s - c)))
                : 0.5,
            f = Ft(a, o, d);
          (r.push(f), !l && u && r.push(o));
        }
        return r;
      }),
      (Lt = (e, t, n) =>
        (re(e) ? e.comparisons : [e]).map((e) => ({
          inclusive: J(e.relation),
          relation: e.relation,
          valueAt: ({ x: r, y: i }) =>
            se({ constants: t, equation: e, resolveFunction: n, x: r, y: i }),
        }))),
      (X = (e, t) => Math.abs(e - t) <= B),
      (Rt = (e, t, n, r, i, a) =>
        (X(e.x, n) && X(t.x, n)) ||
        (X(e.x, r) && X(t.x, r)) ||
        (X(e.y, i) && X(t.y, i)) ||
        (X(e.y, a) && X(t.y, a))),
      (zt = (e, t) =>
        (X(e.x, -N) && X(t.x, -N)) ||
        (X(e.x, N) && X(t.x, N)) ||
        (X(e.y, -N) && X(t.y, -N)) ||
        (X(e.y, N) && X(t.y, N))),
      (Bt = (e, t, n) => {
        let r = Ft(e, t, 0.5);
        return n.some(({ valueAt: e }) => {
          let t = e(r);
          return Number.isFinite(t) && Math.abs(t) <= 1e-5;
        });
      }),
      (Vt = (e, t, n) => {
        let r = Ft(e, t, 0.5);
        return n.some(({ inclusive: e, valueAt: t }) => {
          let n = t(r);
          return e && Number.isFinite(n) && Math.abs(n) <= 1e-5;
        });
      }),
      (Z = ({ upper: e, x: t, y: n }) => [t, n, e]),
      (Q = ({ lower: e, x: t, y: n }) => [t, n, e]),
      ($ = ({
        clippingInequalities: e,
        constants: t,
        getRange: n,
        restrictions: r,
        resolveFunction: i,
      }) => {
        let a = [],
          o = [],
          s = [],
          c = [],
          l = (...e) => {
            At(a, o, ...e);
          },
          u = (e) => {
            jt(a, o, e);
          },
          d = (...e) => {
            At(s, c, ...e);
          },
          f = (e) => {
            jt(s, c, e);
          },
          p = (e, t) => {
            let i = n(e, t);
            return !i ||
              !Number.isFinite(i.lower) ||
              !Number.isFinite(i.upper) ||
              i.lower >= i.upper ||
              !S(r, { x: e, y: t })
              ? null
              : { ...i, x: e, y: t };
          },
          m = [],
          h = (e, t) => {
            let n = t * 49 + e;
            if (m[n] !== void 0) return m[n];
            let r = -N + (2 * N * e) / V,
              i = -N + (2 * N * t) / V,
              a = p(r, i);
            return ((m[n] = a), a);
          };
        for (let t = 0; t < V; t += 1) {
          let n = -N + (2 * N * t) / V,
            r = -N + (2 * N * (t + 1)) / V;
          for (let i = 0; i < V; i += 1) {
            let a = -N + (2 * N * i) / V,
              o = -N + (2 * N * (i + 1)) / V,
              s = [h(i, t), h(i + 1, t), h(i + 1, t + 1), h(i, t + 1)];
            if (s.some((e) => e == null)) continue;
            let c = s;
            for (let t of e) if (((c = It(c, t)), c.length < 3)) break;
            if (c.length < 3) continue;
            let p = c.map(Z),
              m = [...c].reverse().map(Q);
            (u(p),
              u(m),
              c.some((e) => e.upperInclusive) && f(p),
              c.some((e) => e.lowerInclusive) && f(m));
            for (let t = 0; t < c.length; t += 1) {
              let i = c[t],
                s = c[(t + 1) % c.length];
              (!Rt(i, s, a, o, n, r) || zt(i, s) || Bt(i, s, e)) &&
                (l(Q(i), Z(i), Z(s), Q(s)),
                Vt(i, s, e) && d(Q(i), Z(i), Z(s), Q(s)));
            }
          }
        }
        return { geometry: G(a, o), inclusiveBoundaryGeometry: st(s, c) };
      }),
      (Ht = (e, t, n, r, i) =>
        $({
          clippingInequalities: Lt(e, t, i),
          constants: t,
          getRange: () => ({ lower: r.min, restrictionZ: 0, upper: r.max }),
          resolveFunction: i,
          restrictions: n,
        })),
      (Ut = (e, t, n, r, i, a) => {
        let o = t === `<` || t === `<=`;
        return $({
          clippingInequalities: [],
          constants: n,
          getRange: (t, r) => {
            let s = b({
              constants: n,
              tokens: e,
              resolveFunction: a,
              x: t,
              y: r,
            });
            if (!Number.isFinite(s)) return null;
            let c = o ? i.min : s,
              l = o ? s : i.max;
            return Nt({ lower: c, restrictionZ: s, upper: l }, i);
          },
          resolveFunction: a,
          restrictions: r,
        });
      }),
      (Wt = (e, t, n, r, i) =>
        $({
          clippingInequalities: [],
          constants: t,
          getRange: (n, a) => {
            let o = -1 / 0,
              s = !1,
              c = 1 / 0,
              l = !1;
            for (let r of e) {
              let e = b({
                constants: t,
                tokens: r.expression,
                resolveFunction: i,
                x: n,
                y: a,
              });
              if (!Number.isFinite(e)) return null;
              r.relation === `<` || r.relation === `<=`
                ? e < c && ((c = e), (l = J(r.relation)))
                : e > o && ((o = e), (s = J(r.relation)));
            }
            return Nt(
              {
                lower: o,
                lowerInclusive: s,
                restrictionZ: (o + c) / 2,
                upper: c,
                upperInclusive: l,
              },
              r,
            );
          },
          resolveFunction: i,
          restrictions: n,
        })),
      (Gt = (e, t, n, r, i, a) =>
        $({
          clippingInequalities: t.map((e) => ({
            inclusive: J(e.relation),
            relation: e.relation,
            valueAt: ({ restrictionZ: t, x: r, y: i }) =>
              ae({
                constants: n,
                equation: e,
                resolveFunction: a,
                x: r,
                y: i,
                z: t,
              }),
          })),
          constants: n,
          getRange: (t, r) => {
            let o = -1 / 0,
              s = !1,
              c = 1 / 0,
              l = !1;
            for (let i of e) {
              let e = b({
                constants: n,
                tokens: i.expression,
                resolveFunction: a,
                x: t,
                y: r,
              });
              if (!Number.isFinite(e)) return null;
              i.relation === `<` || i.relation === `<=`
                ? e < c && ((c = e), (l = J(i.relation)))
                : e > o && ((o = e), (s = J(i.relation)));
            }
            return Nt(
              {
                lower: o,
                lowerInclusive: s,
                restrictionZ: (o + c) / 2,
                upper: c,
                upperInclusive: l,
              },
              i,
            );
          },
          resolveFunction: a,
          restrictions: r,
        })),
      (Kt = (e, t, n, r, i) => {
        let a = [],
          o = [],
          s = [],
          c = [],
          l = (r, a, o) =>
            oe({
              constants: t,
              equation: e,
              resolveFunction: i,
              x: r,
              y: a,
              z: o,
            }) && S(n, { x: r, y: a });
        for (let e = 0; e <= H; e += 1) {
          let t = r.min + ((r.max - r.min) * e) / H;
          for (let e = 0; e <= V; e += 1) {
            let n = -N + (2 * N * e) / V;
            for (let e = 0; e <= V; e += 1) {
              let r = -N + (2 * N * e) / V;
              s.push(l(r, n, t));
            }
          }
        }
        let u = (e, t, n) => n * 2401 + t * 49 + e,
          d = (e, t, n) => n * V * V + t * V + e;
        for (let e = 0; e < H; e += 1)
          for (let t = 0; t < V; t += 1)
            for (let n = 0; n < V; n += 1) {
              let i = [
                  s[u(n, t, e)],
                  s[u(n + 1, t, e)],
                  s[u(n, t + 1, e)],
                  s[u(n + 1, t + 1, e)],
                  s[u(n, t, e + 1)],
                  s[u(n + 1, t, e + 1)],
                  s[u(n, t + 1, e + 1)],
                  s[u(n + 1, t + 1, e + 1)],
                ],
                a = -N + (2 * N * (n + 0.5)) / V,
                o = -N + (2 * N * (t + 0.5)) / V,
                f = r.min + ((r.max - r.min) * (e + 0.5)) / H;
              c[d(n, t, e)] = i.some(Boolean) || l(a, o, f);
            }
        let f = (...e) => {
            At(a, o, ...e);
          },
          p = (e, t, n) =>
            e >= 0 &&
            e < V &&
            t >= 0 &&
            t < V &&
            n >= 0 &&
            n < H &&
            c[d(e, t, n)];
        for (let e = 0; e < H; e += 1) {
          let t = r.min + ((r.max - r.min) * e) / H,
            n = r.min + ((r.max - r.min) * (e + 1)) / H;
          for (let r = 0; r < V; r += 1) {
            let i = -N + (2 * N * r) / V,
              a = -N + (2 * N * (r + 1)) / V;
            for (let o = 0; o < V; o += 1) {
              if (!p(o, r, e)) continue;
              let s = -N + (2 * N * o) / V,
                c = -N + (2 * N * (o + 1)) / V;
              (p(o, r, e - 1) || f([s, a, t], [c, a, t], [c, i, t], [s, i, t]),
                p(o, r, e + 1) || f([s, i, n], [c, i, n], [c, a, n], [s, a, n]),
                p(o - 1, r, e) || f([s, i, t], [s, i, n], [s, a, n], [s, a, t]),
                p(o + 1, r, e) || f([c, a, t], [c, a, n], [c, i, n], [c, i, t]),
                p(o, r - 1, e) || f([c, i, t], [c, i, n], [s, i, n], [s, i, t]),
                p(o, r + 1, e) ||
                  f([s, a, t], [s, a, n], [c, a, n], [c, a, t]));
            }
          }
        }
        return G(a, o);
      }),
      (qt = ({
        constants: e,
        equation: t,
        resolveFunction: n,
        restrictions: r,
        zRange: i,
      }) => {
        let o = new a();
        return (
          o.setAttribute(
            `position`,
            new s(
              Ae({
                constants: e,
                equation: t,
                resolveFunction: n,
                restrictions: r,
                zRange: i,
              }),
              3,
            ),
          ),
          o.computeVertexNormals(),
          o
        );
      }),
      (Jt = (e) =>
        ie(e) && e.comparisons.every((e) => e.kind === `explicit-3d`)
          ? e.comparisons
          : null),
      (Yt = (e) =>
        e.kind === `implicit-3d` && (Mt(e.left, `z`) || Mt(e.right, `z`))),
      (Xt = (e) => {
        if (!ie(e)) return null;
        let t = [],
          n = [];
        for (let r of e.comparisons)
          if (r.kind === `explicit-3d`) t.push(r);
          else if (!Yt(r)) n.push(r);
          else return null;
        return t.length > 0 && n.length > 0
          ? { xyComparisons: n, zComparisons: t }
          : null;
      }),
      (Zt = (e, t) =>
        t.kind === `explicit` &&
        t.dependentVariable === `z` &&
        q(e) &&
        t.relation !== e.relation
          ? { ...e, relation: t.relation }
          : e),
      (Qt = (e, t, n, r, i, a, o, s, c) => {
        if (q(e)) {
          let n = Jt(e),
            i = Xt(e);
          return n
            ? Wt(n, a, o, s, c)
            : i
              ? Gt(i.zComparisons, i.xyComparisons, a, o, s, c)
              : t && r === `z`
                ? Ut(t, e.relation, a, o, s, c)
                : ct(Kt(e, a, o, s, c));
        }
        return Et(e)
          ? i === `prism-2d-inequality`
            ? Ht(e, a, o, s, c)
            : ct(kt(e, a, o, c))
          : ct(
              n
                ? wt(n, a, o, s, c)
                : t && r
                  ? r === `z`
                    ? St(t, a, o, s, c)
                    : Tt(t, a, o, s, c)
                  : qt({
                      constants: a,
                      equation: e,
                      resolveFunction: c,
                      restrictions: o,
                      zRange: s,
                    }),
            );
      }),
      ($t = ({
        color: e,
        constants: t,
        dependentVariable: n,
        equation: r,
        expression: i,
        interactive: a,
        mirroredRadicand: o,
        resolveFunction: s,
        restrictions: c,
        surfaceStyle: l,
        zRange: u,
      }) => {
        "use forget";
        let [d, f] = (0, j.useState)(null),
          p = x(r.relation),
          m = q(r),
          h = (0, j.useDeferredValue)(t),
          g = (0, j.useDeferredValue)(r),
          ee = (0, j.useDeferredValue)(c),
          _ = !(o != null || (i != null && n != null)),
          te = _ ? h : t,
          v = _ ? g : r,
          y = _ ? ee : c,
          b = (0, j.useMemo)(
            () => Qt(v, i, o, n, l, te, y, u, s),
            [n, i, o, te, v, y, s, l, u],
          );
        return (
          (0, j.useEffect)(
            () => () => {
              (b.geometry.dispose(), b.inclusiveBoundaryGeometry?.dispose());
            },
            [b],
          ),
          (0, M.jsxs)(M.Fragment, {
            children: [
              (0, M.jsxs)(U, {
                geometry: b.geometry,
                onPointerMove: a
                  ? (e) => {
                      e.stopPropagation();
                      let t = fe([e.point.x, e.point.y, e.point.z]);
                      f(t);
                    }
                  : void 0,
                onPointerOut: a ? () => f(null) : void 0,
                children: [
                  (0, M.jsx)(it, {
                    color: e,
                    depthWrite: !p,
                    metalness: 0.05,
                    opacity: m ? Ke : p ? Ge : qe,
                    roughness: 0.7,
                    side: 2,
                    transparent: !0,
                  }),
                  d
                    ? (0, M.jsxs)(U, {
                        position: w(d),
                        raycast: () => null,
                        children: [
                          (0, M.jsx)(ot, { args: [0.14, 16, 16] }),
                          (0, M.jsx)(rt, { color: e }),
                          (0, M.jsx)(bt, { color: e, point: d }),
                        ],
                      })
                    : null,
                ],
              }),
              b.inclusiveBoundaryGeometry
                ? (0, M.jsx)(U, {
                    geometry: b.inclusiveBoundaryGeometry,
                    raycast: () => null,
                    children: (0, M.jsx)(it, {
                      color: e,
                      depthWrite: !1,
                      metalness: 0.05,
                      opacity: qe,
                      roughness: 0.7,
                      side: 2,
                      transparent: !0,
                    }),
                  })
                : null,
            ],
          })
        );
      }),
      (en = ({
        color: e,
        constants: t,
        equation: n,
        renderPlan: r,
        resolveFunction: i,
        restrictions: a,
      }) => {
        let o = x(n.relation) && Ot(n.relation),
          s = (0, j.useMemo)(() => {
            if (r.kind === `implicit`)
              return n.kind === `implicit-2d`
                ? ke({
                    constants: t,
                    equation: n,
                    resolveFunction: i,
                    restrictions: a,
                  })
                : [];
            let e = [];
            for (let n of r.expressions) {
              let r = [];
              for (let o = 0; o <= Ne; o += 1) {
                let s = -10 + (20 * o) / Ne,
                  c = b({ constants: t, tokens: n, resolveFunction: i, x: s });
                if (
                  !Number.isFinite(c) ||
                  Math.abs(c) > 10 ||
                  !S(a, { x: s, y: c })
                ) {
                  (r.length > 1 && e.push(r), (r = []));
                  continue;
                }
                r.push(w([s, c, 0]));
              }
              r.length > 1 && e.push(r);
            }
            return e;
          }, [t, n, r, i, a]);
        return (0, M.jsx)(M.Fragment, {
          children: s.map((t, n) =>
            (0, M.jsx)(
              W,
              {
                color: e,
                dashSize: 0.3,
                dashed: o,
                gapSize: 0.16,
                lineWidth: 2,
                points: t,
              },
              `${t[0].join(`:`)}:${n}`,
            ),
          ),
        });
      }),
      (tn = ({ color: e, connectPoints: t, interactive: n, points: r }) => {
        let [i, a] = (0, j.useState)(null),
          o = n
            ? (e) => {
                e.stopPropagation();
                let t = fe([e.point.x, e.point.y, e.point.z]),
                  n = 0,
                  i = 1 / 0;
                for (let [e, a] of r.entries()) {
                  let r = a.reduce((e, n, r) => e + (n - t[r]) ** 2, 0);
                  r < i && ((i = r), (n = e));
                }
                a(n);
              }
            : void 0,
          s = n ? () => a(null) : void 0;
        return (0, M.jsxs)(M.Fragment, {
          children: [
            t && r.length > 1
              ? (0, M.jsx)(W, {
                  color: e,
                  lineWidth: 2,
                  onPointerMove: o,
                  onPointerOut: s,
                  points: r.map(w),
                })
              : null,
            r.map((t, n) =>
              (0, M.jsxs)(
                U,
                {
                  onPointerMove: o,
                  onPointerOut: s,
                  position: w(t),
                  children: [
                    (0, M.jsx)(ot, { args: [0.16, 16, 16] }),
                    (0, M.jsx)(rt, { color: e }),
                    i === n ? (0, M.jsx)(bt, { color: e, point: t }) : null,
                  ],
                },
                `${t.join(`:`)}:${n}`,
              ),
            ),
          ],
        });
      }),
      (nn = ({
        ariaLabel: e,
        constants: t,
        interactive: r,
        onViewportPan: i,
        onViewportReset: a,
        plots: s,
        resolveFunction: c,
      }) => {
        "use forget";
        let l = n(),
          u = (0, j.useRef)(null),
          d = (0, j.useRef)(null),
          f = (0, j.useRef)(null),
          [p, m] = (0, j.useState)(Fe),
          [h, g] = (0, j.useState)(!1),
          ee = l.formatMessage({
            id: `learning_blocks.graphing_calculator.viewport.reset`,
            defaultMessage: `Reset viewport`,
          }),
          _ = l.formatMessage({
            id: `learning_blocks.graphing_calculator.viewport.xy_orientation`,
            defaultMessage: `XY orientation`,
          }),
          te = Je;
        (0, j.useEffect)(() => {
          let e = d.current;
          if (!e) return;
          let t = () => {
            let t = getComputedStyle(e).colorScheme === `dark`;
            m(t ? Ie : Fe);
          };
          t();
          let n = new MutationObserver(t);
          n.observe(document.documentElement, {
            attributeFilter: [`class`, `style`],
            attributes: !0,
          });
          let r = new ResizeObserver(([t]) => {
            let n = u.current,
              { height: r, width: i } = t.contentRect;
            if (!n || !r || !i) return;
            ((n.aspect = i / r), n.updateProjectionMatrix());
            let a = new o();
            for (let t of e.querySelectorAll(`[data-graph-axis-position]`)) {
              let e = t.parentElement?.parentElement;
              if (!e) continue;
              let [o, s, c] = t.dataset.graphAxisPosition
                .split(`,`)
                .map(Number);
              (a.set(o, s, c).project(n),
                (e.style.transform = `translate3d(${((a.x + 1) * i) / 2}px, ${((1 - a.y) * r) / 2}px, 0) scale(1)`));
            }
          });
          return (
            r.observe(e),
            () => {
              (n.disconnect(), r.disconnect());
            }
          );
        }, []);
        let v = (e) => {
            let t = f.current;
            t &&
              (t.object.position.set(...e), t.target.set(0, 0, 0), t.update());
          },
          y = () => {
            let e = f.current;
            e &&
              g(
                Ue.some(
                  (t, n) => Math.abs(t - e.object.position.getComponent(n)) > B,
                ) || e.target.lengthSq() > B ** 2,
              );
          };
        return (0, M.jsxs)(`div`, {
          className: `relative aspect-[4/3] w-full min-w-0${r ? `` : ` pointer-events-none`}`,
          ref: d,
          style: { containerType: `inline-size` },
          children: [
            (0, M.jsxs)(Ze, {
              "aria-label": e,
              camera: { fov: 42, position: Ue },
              frameloop: `demand`,
              onCreated: ({ camera: e, gl: t }) => {
                ((u.current = e),
                  (e.userData.graphContainer = d.current),
                  t.domElement.classList.add(`size-full!`));
              },
              role: `img`,
              children: [
                (0, M.jsx)(et, { intensity: 1.1 }),
                (0, M.jsx)(tt, { intensity: 1.4, position: [6, 10, 8] }),
                (0, M.jsx)(nt, { args: [20, 20, `#d1d5db`, `#e5e7eb`] }),
                (0, M.jsx)(yt, { color: p }),
                (0, M.jsx)(_t, {}),
                s.map((e) => {
                  if (e.kind === `curve`)
                    return (0, M.jsx)(
                      en,
                      {
                        color: e.color,
                        constants: t,
                        equation: e.equation,
                        renderPlan: e.renderPlan,
                        resolveFunction: c,
                        restrictions: e.restrictions,
                      },
                      e.id,
                    );
                  if (e.kind === `table`)
                    return (0, M.jsx)(
                      tn,
                      {
                        color: e.color,
                        connectPoints: e.connectPoints,
                        interactive: r,
                        points: e.points,
                      },
                      e.id,
                    );
                  let n = {
                      color: e.color,
                      constants: t,
                      interactive: r,
                      resolveFunction: c,
                      restrictions: e.restrictions,
                      zRange: te,
                    },
                    i = ({
                      equation: t,
                      keyPrefix: r,
                      renderPlan: i,
                      surfaceStyle: a,
                    }) => {
                      let o = i ?? e.renderPlan,
                        s = Zt(t, o);
                      return o.kind === `explicit`
                        ? o.dependentVariable === `z` &&
                          o.expressions.length === 2 &&
                          o.mirroredRadicand
                          ? [
                              (0, M.jsx)(
                                $t,
                                {
                                  dependentVariable: `z`,
                                  equation: s,
                                  expression: null,
                                  mirroredRadicand: o.mirroredRadicand,
                                  surfaceStyle: a,
                                  ...n,
                                },
                                `${r}:mirrored`,
                              ),
                            ]
                          : o.expressions.map((e, t) =>
                              (0, M.jsx)(
                                $t,
                                {
                                  dependentVariable: o.dependentVariable,
                                  equation: s,
                                  expression: e,
                                  mirroredRadicand: null,
                                  surfaceStyle: a,
                                  ...n,
                                },
                                `${r}:${t}`,
                              ),
                            )
                        : [
                            (0, M.jsx)(
                              $t,
                              {
                                dependentVariable: null,
                                equation: s,
                                expression: null,
                                mirroredRadicand: null,
                                surfaceStyle: a,
                                ...n,
                              },
                              r,
                            ),
                          ];
                    },
                    a = (n, r, i) =>
                      (0, M.jsx)(
                        en,
                        {
                          color: e.color,
                          constants: t,
                          equation: n,
                          renderPlan: r,
                          resolveFunction: c,
                          restrictions: e.restrictions,
                        },
                        i,
                      ),
                    o = Et(e.equation)
                      ? re(e.equation)
                        ? e.equation.comparisons.map((n, r) =>
                            a(
                              n,
                              ne(n, { constants: t, resolveFunction: c }),
                              `${e.id}:boundary:${r}`,
                            ),
                          )
                        : [a(e.equation, e.renderPlan, `${e.id}:boundary`)]
                      : [],
                    s = (e, n, r) => {
                      e.push(
                        ...i({
                          equation: n,
                          keyPrefix: r,
                          renderPlan: ne(n, {
                            constants: t,
                            resolveFunction: c,
                          }),
                        }),
                      );
                    },
                    l = (t, n) => {
                      n &&
                        (ie(e.equation) ||
                          e.equation.kind === `compound-2d-inequality` ||
                          (J(e.equation.relation) &&
                            s(t, Dt(e.equation), `${e.id}:equality`)));
                    };
                  if (o.length > 0) {
                    let t = i({
                      equation: e.equation,
                      keyPrefix: e.id,
                      surfaceStyle: e.surfaceStyle,
                    });
                    return (
                      l(t, e.surfaceStyle === `prism-2d-inequality`),
                      t.push(...o),
                      t
                    );
                  }
                  let u = i({
                    equation: e.equation,
                    keyPrefix: e.id,
                    surfaceStyle: e.surfaceStyle,
                  });
                  return (l(u, q(e.equation)), u);
                }),
                (0, M.jsx)($e, {
                  enablePan: r,
                  enableRotate: r,
                  enableZoom: r,
                  makeDefault: !0,
                  maxDistance: Ve,
                  minDistance: Be,
                  onEnd: () => {
                    (y(), i?.());
                  },
                  ref: f,
                  target: [0, 0, 0],
                }),
              ],
            }),
            r
              ? (0, M.jsxs)(M.Fragment, {
                  children: [
                    (0, M.jsx)(`button`, {
                      "aria-label": ee,
                      onClick: () => {
                        (v(Ue), a?.(), g(!1));
                      },
                      style: {
                        ...pt,
                        opacity: +!!h,
                        pointerEvents: h ? `auto` : `none`,
                        transform: h ? `translateY(0)` : `translateY(6px)`,
                      },
                      title: ee,
                      type: `button`,
                      children: (0, M.jsxs)(`svg`, {
                        width: `16`,
                        height: `16`,
                        viewBox: `0 0 20 20`,
                        fill: `none`,
                        stroke: `currentColor`,
                        strokeLinecap: `round`,
                        strokeLinejoin: `round`,
                        strokeWidth: `1.5`,
                        "aria-hidden": `true`,
                        children: [
                          (0, M.jsx)(`path`, {
                            d: `M16 10a6 6 0 1 1-1.76-4.24`,
                          }),
                          (0, M.jsx)(`path`, { d: `M16 4v4h-4` }),
                        ],
                      }),
                    }),
                    (0, M.jsx)(`div`, {
                      style: dt,
                      children: (0, M.jsx)(`button`, {
                        "aria-label": _,
                        onClick: () => {
                          (v(ze), y(), i?.());
                        },
                        style: ft,
                        title: _,
                        type: `button`,
                        children: (0, M.jsx)(ue, { "aria-hidden": `true` }),
                      }),
                    }),
                  ],
                })
              : null,
          ],
        });
      }));
  }))();
}
rn();
export { nn as Three3DRenderer };
//# sourceMappingURL=three-3d-renderer-1543216f910d.js.map
