import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as n,
  Nin as r,
  Oin as i,
  Rin as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { t as c } from "./extends-df342f7c2e8b.js";
import {
  A as l,
  H as u,
  Ha as d,
  Hi as f,
  Jn as p,
  Na as m,
  Nt as h,
  Qn as g,
  Va as _,
  Zi as ee,
  ja as v,
  k as y,
  nn as b,
} from "./three.core-cb39b1271a0d.js";
import { r as x } from "./three.module-b65ff644899d.js";
import { n as S, s as C } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as w, r as te } from "./control-panel-8a714d48e044.js";
import { i as ne, r as re } from "./format-number-input-b026fe0339b2.js";
import {
  a as ie,
  i as ae,
  n as oe,
  o as se,
  r as ce,
  t as le,
  u as ue,
} from "./OrbitControls-164a04c813c2.js";
import { i as de, n as fe, r as T, t as pe } from "./Line-db23d1bfa65e.js";
import {
  a as me,
  i as he,
  r as ge,
  t as _e,
} from "./input-selector-group-c5ed3d8a8382.js";
import {
  _ as ve,
  a as E,
  c as D,
  d as ye,
  f as be,
  h as xe,
  i as Se,
  l as O,
  m as Ce,
  n as k,
  o as A,
  p as we,
  r as j,
  s as M,
  u as N,
  v as P,
} from "./content-cd9720b3fd21.js";
function Te(e, t = Math.PI / 3) {
  let n = Math.cos(t),
    r = (1 + 1e-10) * 100,
    i = [new d(), new d(), new d()],
    a = new d(),
    o = new d(),
    s = new d(),
    c = new d();
  function l(e) {
    return `${~~(e.x * r)},${~~(e.y * r)},${~~(e.z * r)}`;
  }
  let u = e.index ? e.toNonIndexed() : e,
    f = u.attributes.position,
    p = {};
  for (let e = 0, t = f.count / 3; e < t; e++) {
    let t = 3 * e,
      n = i[0].fromBufferAttribute(f, t + 0),
      r = i[1].fromBufferAttribute(f, t + 1),
      s = i[2].fromBufferAttribute(f, t + 2);
    (a.subVectors(s, r), o.subVectors(n, r));
    let c = new d().crossVectors(a, o).normalize();
    for (let e = 0; e < 3; e++) {
      let t = i[e],
        n = l(t);
      (n in p || (p[n] = []), p[n].push(c));
    }
  }
  let m = new Float32Array(f.count * 3),
    h = new y(m, 3, !1);
  for (let e = 0, t = f.count / 3; e < t; e++) {
    let t = 3 * e,
      r = i[0].fromBufferAttribute(f, t + 0),
      u = i[1].fromBufferAttribute(f, t + 1),
      d = i[2].fromBufferAttribute(f, t + 2);
    (a.subVectors(d, u), o.subVectors(r, u), s.crossVectors(a, o).normalize());
    for (let e = 0; e < 3; e++) {
      let r = i[e],
        a = p[l(r)];
      c.set(0, 0, 0);
      for (let e = 0, t = a.length; e < t; e++) {
        let t = a[e];
        s.dot(t) > n && c.add(t);
      }
      (c.normalize(), h.setXYZ(t + e, c.x, c.y, c.z));
    }
  }
  return (u.setAttribute(`normal`, h), u);
}
function F() {
  return (F = e(() => {
    x();
  }))();
}
function Ee(e, t, n, r) {
  var i = class extends f {
    constructor(i) {
      super({ vertexShader: t, fragmentShader: n, ...i });
      for (let t in e)
        ((this.uniforms[t] = new v(e[t])),
          Object.defineProperty(this, t, {
            get() {
              return this.uniforms[t].value;
            },
            set(e) {
              this.uniforms[t].value = e;
            },
          }));
      ((this.uniforms = m.clone(this.uniforms)), r?.(this));
    }
  };
  return ((i.key = p.generateUUID()), i);
}
function I() {
  return (I = e(() => {
    x();
  }))();
}
var De, Oe;
function ke() {
  return (ke = e(() => {
    (x(), (De = () => parseInt(`179`.replace(/\D+/g, ``))), (Oe = De()));
  }))();
}
function Ae({
  color: e = `black`,
  opacity: t = 1,
  transparent: n = !1,
  screenspace: r = !1,
  toneMapped: i = !0,
  polygonOffset: a = !1,
  polygonOffsetFactor: o = 0,
  renderOrder: s = 0,
  thickness: l = 0.05,
  angle: u = Math.PI,
  clippingPlanes: d,
  ...f
}) {
  let p = L.useRef(null),
    [m] = L.useState(() => new R({ side: 1 })),
    { gl: h } = ue(),
    v = h.getDrawingBufferSize(new _());
  L.useMemo(() => se({ OutlinesMaterial: R }), []);
  let y = L.useRef(0),
    x = L.useRef(null);
  return (
    L.useLayoutEffect(() => {
      let e = p.current;
      if (!e) return;
      let t = e.parent;
      if (t && t.geometry && (y.current !== u || x.current !== t.geometry)) {
        ((y.current = u), (x.current = t.geometry));
        let n = e.children?.[0];
        (n && (u && n.geometry.dispose(), e.remove(n)),
          t.skeleton
            ? ((n = new ee()),
              (n.material = m),
              n.bind(t.skeleton, t.bindMatrix),
              e.add(n))
            : t.isInstancedMesh
              ? ((n = new b(t.geometry, m, t.count)),
                (n.instanceMatrix = t.instanceMatrix),
                e.add(n))
              : ((n = new g()), (n.material = m), e.add(n)),
          (n.geometry = u ? Te(t.geometry, u) : t.geometry),
          (n.morphTargetInfluences = t.morphTargetInfluences),
          (n.morphTargetDictionary = t.morphTargetDictionary));
      }
    }),
    L.useLayoutEffect(() => {
      let c = p.current;
      if (!c) return;
      let u = c.children[0];
      if (u) {
        u.renderOrder = s;
        let f = c.parent;
        (ie(u, {
          morphTargetInfluences: f.morphTargetInfluences,
          morphTargetDictionary: f.morphTargetDictionary,
        }),
          ie(u.material, {
            transparent: n,
            thickness: l,
            color: e,
            opacity: t,
            size: v,
            screenspace: r,
            toneMapped: i,
            polygonOffset: a,
            polygonOffsetFactor: o,
            clippingPlanes: d,
            clipping: d && d.length > 0,
          }));
      }
    }),
    L.useEffect(
      () => () => {
        let e = p.current;
        if (!e) return;
        let t = e.children[0];
        t && (u && t.geometry.dispose(), e.remove(t));
      },
      [],
    ),
    L.createElement(`group`, c({ ref: p }, f))
  );
}
var L, R;
function je() {
  return (je = e(() => {
    (x(),
      (L = t(o())),
      I(),
      ae(),
      F(),
      ke(),
      (R = Ee(
        {
          screenspace: !1,
          color: new u(`black`),
          opacity: 1,
          thickness: 0.05,
          size: new _(),
        },
        `#include <common>
   #include <morphtarget_pars_vertex>
   #include <skinning_pars_vertex>
   #include <clipping_planes_pars_vertex>
   uniform float thickness;
   uniform bool screenspace;
   uniform vec2 size;
   void main() {
     #if defined (USE_SKINNING)
	     #include <beginnormal_vertex>
       #include <morphnormal_vertex>
       #include <skinbase_vertex>
       #include <skinnormal_vertex>
       #include <defaultnormal_vertex>
     #endif
     #include <begin_vertex>
	   #include <morphtarget_vertex>
	   #include <skinning_vertex>
     #include <project_vertex>
     #include <clipping_planes_vertex>
     vec4 tNormal = vec4(normal, 0.0);
     vec4 tPosition = vec4(transformed, 1.0);
     #ifdef USE_INSTANCING
       tNormal = instanceMatrix * tNormal;
       tPosition = instanceMatrix * tPosition;
     #endif
     if (screenspace) {
       vec3 newPosition = tPosition.xyz + tNormal.xyz * thickness;
       gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0); 
     } else {
       vec4 clipPosition = projectionMatrix * modelViewMatrix * tPosition;
       vec4 clipNormal = projectionMatrix * modelViewMatrix * tNormal;
       vec2 offset = normalize(clipNormal.xy) * thickness / size * clipPosition.w * 2.0;
       clipPosition.xy += offset;
       gl_Position = clipPosition;
     }
   }`,
        `uniform vec3 color;
   uniform float opacity;
   #include <clipping_planes_pars_fragment>
   void main(){
     #include <clipping_planes_fragment>
     gl_FragColor = vec4(color, opacity);
     #include <tonemapping_fragment>
     #include <${Oe >= 154 ? `colorspace_fragment` : `encodings_fragment`}>
   }`,
      )));
  }))();
}
var z, B, V, H, U, W, G, K, Me, q, Ne, Pe, J, Y, Fe, Ie, X, Z, Le, Q, Re, ze;
function $() {
  return ($ = e(() => {
    (de(),
      fe(),
      oe(),
      je(),
      ae(),
      C(),
      (z = o()),
      i(),
      x(),
      w(),
      me(),
      ge(),
      ne(),
      Se(),
      xe(),
      (B = s()),
      (V = 1e-6),
      (H = A.max + 0.45),
      (U = A.max + 0.72),
      (W = Math.PI / 18),
      (G = 0.16),
      (K = Math.PI - G),
      (Me = (e, t) =>
        e?.accent === t.accent &&
        e.companion === t.companion &&
        e.primary === t.primary &&
        e.secondary === t.secondary),
      (q = (e, t, n) => {
        let r = document.createElement(`span`);
        ((r.style.color = `var(${t})`),
          (r.style.position = `absolute`),
          (r.style.visibility = `hidden`),
          e.appendChild(r));
        let i = window.getComputedStyle(r).color || n;
        return (r.remove(), i);
      }),
      (Ne = (e) => {
        let [t, n] = (0, z.useState)(null);
        return (
          (0, z.useLayoutEffect)(() => {
            let t = e.current;
            if (!t) return;
            let r = () => {
              let e = window.getComputedStyle(t).color,
                r = {
                  accent: q(t, `--learning-block-accent`, e),
                  companion: q(t, `--learning-block-color-companion`, e),
                  primary: q(t, `--learning-block-color-primary`, e),
                  secondary: q(t, `--text-secondary`, e),
                };
              n((e) => (Me(e, r) ? e : r));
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
      (Pe = (e, t) => {
        let n = t ? [...e, ...t].map(P) : [[0, 0, 0], ...e].map(P),
          r = new l();
        return (
          r.setAttribute(`position`, new h(n.flat(), 3)),
          r.setIndex(
            Array.from({ length: Math.max(0, e.length - 1) }, (n, r) =>
              t
                ? [
                    r,
                    r + 1,
                    e.length + r,
                    r + 1,
                    e.length + r + 1,
                    e.length + r,
                  ]
                : [0, r + 1, r + 2],
            ).flat(),
          ),
          r.computeVertexNormals(),
          r
        );
      }),
      (J = ({ boundary: e, color: t, innerBoundary: n, opacity: r }) => {
        let i = (0, z.useMemo)(() => Pe(e, n), [e, n]);
        return (
          (0, z.useLayoutEffect)(() => () => i.dispose(), [i]),
          (0, B.jsx)(`mesh`, {
            geometry: i,
            renderOrder: 1,
            children: (0, B.jsx)(`meshBasicMaterial`, {
              color: t,
              transparent: !0,
              opacity: r,
              side: 2,
              depthWrite: !1,
            }),
          })
        );
      }),
      (Y = ({ color: e, opacity: t = 1, points: n, width: r = 1.6 }) =>
        (0, B.jsx)(pe, {
          color: e,
          depthWrite: !1,
          lineWidth: r,
          opacity: t,
          points: n.map(P),
          transparent: t < 1,
        })),
      (Fe = () =>
        (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsx)(T, {
              center: !0,
              position: [U, 0, 0],
              children: (0, B.jsx)(`span`, {
                className: `text-token-text-secondary text-xs`,
                children: `x`,
              }),
            }),
            (0, B.jsx)(T, {
              center: !0,
              position: [0, 0, U],
              children: (0, B.jsx)(`span`, {
                className: `text-token-text-secondary text-xs`,
                children: `y`,
              }),
            }),
            (0, B.jsx)(T, {
              center: !0,
              position: [0, U, 0],
              children: (0, B.jsx)(`span`, {
                className: `text-token-text-secondary text-xs`,
                children: `z`,
              }),
            }),
          ],
        })),
      (Ie = ({ colors: e, isThumbnail: t, values: n }) => {
        let {
            pStart: r,
            p: i,
            phiStart: a,
            phi: o,
            thetaStart: s,
            theta: c,
          } = n,
          l = o - a,
          u = c - s,
          d = (0, z.useMemo)(() => N(i, a, o, s), [i, a, o, s]),
          f = (0, z.useMemo)(() => N(i, a, o, c), [i, a, o, c]),
          p = (0, z.useMemo)(() => N(r, a, o, s), [r, a, o, s]),
          m = (0, z.useMemo)(() => N(r, a, o, c), [r, a, o, c]),
          h = (0, z.useMemo)(() => O(i, a, s, c), [i, a, s, c]),
          g = (0, z.useMemo)(() => O(i, o, s, c), [i, o, s, c]),
          _ = (0, z.useMemo)(() => O(r, a, s, c), [r, a, s, c]),
          ee = (0, z.useMemo)(() => O(r, o, s, c), [r, o, s, c]),
          v = (0, z.useMemo)(() => ye(A.max, `equatorial`), []),
          y = (0, z.useMemo)(() => ye(A.max, `meridian`), []),
          b = i - r > V && l > V && u > V,
          x = r > V,
          S = u < D.max - V,
          C = a > E.controlMin + V,
          w = o < E.max - V;
        return (0, B.jsxs)(`group`, {
          children: [
            !t &&
              (0, B.jsxs)(B.Fragment, {
                children: [
                  (0, B.jsx)(Y, {
                    color: e.secondary,
                    opacity: 0.22,
                    points: [
                      [-H, 0, 0],
                      [H, 0, 0],
                    ],
                    width: 1,
                  }),
                  (0, B.jsx)(Y, {
                    color: e.secondary,
                    opacity: 0.22,
                    points: [
                      [0, -H, 0],
                      [0, H, 0],
                    ],
                    width: 1,
                  }),
                  (0, B.jsx)(Y, {
                    color: e.secondary,
                    opacity: 0.22,
                    points: [
                      [0, 0, -H],
                      [0, 0, H],
                    ],
                    width: 1,
                  }),
                  (0, B.jsx)(Y, {
                    color: e.secondary,
                    opacity: 0.14,
                    points: v,
                    width: 1,
                  }),
                  (0, B.jsx)(Y, {
                    color: e.secondary,
                    opacity: 0.14,
                    points: y,
                    width: 1,
                  }),
                  (0, B.jsx)(Fe, {}),
                ],
              }),
            b &&
              (0, B.jsxs)(`mesh`, {
                renderOrder: 2,
                children: [
                  (0, B.jsx)(`sphereGeometry`, {
                    args: [i, 64, 40, be(c), u, a, l],
                  }),
                  (0, B.jsx)(`meshBasicMaterial`, {
                    color: e.primary,
                    transparent: !0,
                    opacity: 0.25,
                    side: 2,
                    depthWrite: !1,
                  }),
                  (0, B.jsx)(Ae, {
                    angle: 0,
                    color: e.primary,
                    opacity: 0.34,
                    renderOrder: 3,
                    thickness: 0.8,
                    transparent: !0,
                  }),
                ],
              }),
            b &&
              x &&
              (0, B.jsxs)(`mesh`, {
                renderOrder: 2,
                children: [
                  (0, B.jsx)(`sphereGeometry`, {
                    args: [r, 64, 40, be(c), u, a, l],
                  }),
                  (0, B.jsx)(`meshBasicMaterial`, {
                    color: e.companion,
                    transparent: !0,
                    opacity: 0.2,
                    side: 2,
                    depthWrite: !1,
                  }),
                  (0, B.jsx)(Ae, {
                    angle: 0,
                    color: e.companion,
                    opacity: 0.24,
                    renderOrder: 3,
                    thickness: 0.65,
                    transparent: !0,
                  }),
                ],
              }),
            b &&
              S &&
              (0, B.jsxs)(B.Fragment, {
                children: [
                  (0, B.jsx)(J, {
                    boundary: d,
                    color: e.companion,
                    innerBoundary: x ? p : void 0,
                    opacity: 0.14,
                  }),
                  (0, B.jsx)(J, {
                    boundary: f,
                    color: e.companion,
                    innerBoundary: x ? m : void 0,
                    opacity: 0.2,
                  }),
                ],
              }),
            b &&
              C &&
              (0, B.jsx)(J, {
                boundary: h,
                color: e.accent,
                innerBoundary: x ? _ : void 0,
                opacity: 0.13,
              }),
            b &&
              w &&
              (0, B.jsx)(J, {
                boundary: g,
                color: e.accent,
                innerBoundary: x ? ee : void 0,
                opacity: 0.18,
              }),
            b &&
              S &&
              (0, B.jsxs)(B.Fragment, {
                children: [
                  (0, B.jsx)(Y, {
                    color: e.primary,
                    opacity: 0.3,
                    points: d,
                    width: 1,
                  }),
                  (0, B.jsx)(Y, {
                    color: e.primary,
                    opacity: 0.3,
                    points: f,
                    width: 1,
                  }),
                ],
              }),
            b &&
              C &&
              (0, B.jsx)(Y, {
                color: e.primary,
                opacity: 0.3,
                points: h,
                width: 1,
              }),
            b &&
              w &&
              (0, B.jsx)(Y, {
                color: e.primary,
                opacity: 0.3,
                points: g,
                width: 1,
              }),
          ],
        });
      }),
      (X = n({
        sphere: {
          id: `learningBlock.sphericalCoordinates.shapeSphere`,
          defaultMessage: `Sphere`,
        },
        cone: {
          id: `learningBlock.sphericalCoordinates.shapeCone`,
          defaultMessage: `Cone`,
        },
        donut: {
          id: `learningBlock.sphericalCoordinates.shapeDonut`,
          defaultMessage: `Donut`,
        },
      })),
      (Z = n({
        radialStart: {
          id: `learningBlock.sphericalCoordinates.radialLowerBound`,
          defaultMessage: `Radial lower bound a`,
        },
        radialEnd: {
          id: `learningBlock.sphericalCoordinates.radialUpperBound`,
          defaultMessage: `Radial upper bound b`,
        },
        polarStart: {
          id: `learningBlock.sphericalCoordinates.polarLowerBound`,
          defaultMessage: `Polar-angle lower bound a`,
        },
        polarEnd: {
          id: `learningBlock.sphericalCoordinates.polarUpperBound`,
          defaultMessage: `Polar-angle upper bound b`,
        },
        azimuthalStart: {
          id: `learningBlock.sphericalCoordinates.azimuthalLowerBound`,
          defaultMessage: `Azimuthal-angle lower bound a`,
        },
        azimuthalEnd: {
          id: `learningBlock.sphericalCoordinates.azimuthalUpperBound`,
          defaultMessage: `Azimuthal-angle upper bound b`,
        },
      })),
      (Le = n({
        value: {
          id: `learningBlock.sphericalCoordinates.angularValuePluralized`,
          defaultMessage: `{quantity, plural, one {{multiple} pi radian} other {{multiple} pi radians}}`,
        },
      })),
      (Q = (e, t) =>
        e.formatMessage(Le.value, {
          quantity: t / Math.PI,
          multiple: j(e, t / Math.PI),
        })),
      (Re = ({ values: e, setValues: t }) => {
        let n = a(),
          i = ve(e),
          o = re(n),
          s = n.formatMessage({
            id: `learningBlock.sphericalCoordinates.shapeSelector`,
            defaultMessage: `Spherical-coordinate shape`,
          }),
          c = n.formatMessage(Z.radialStart),
          l = n.formatMessage(Z.radialEnd),
          u = n.formatMessage(Z.polarStart),
          d = n.formatMessage(Z.polarEnd),
          f = n.formatMessage(Z.azimuthalStart),
          p = n.formatMessage(Z.azimuthalEnd),
          m = he(M.map((e, t) => ({ value: t, label: n.formatMessage(X[e]) }))),
          h = (e, n, [r, i], a = 1) => {
            let o = i * a;
            t(
              (t) => ({ ...t, [e]: o > V ? (r * a) / o : 0, [n]: o }),
              S.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, B.jsx)(te, {
          screenReaderContent: (0, B.jsx)(r, {
            id: `learningBlock.sphericalCoordinates.controlsDescription`,
            defaultMessage: `Choose a sphere, cone, or donut preset, then adjust the a and b handles to set each radial, polar-angle, and azimuthal-angle interval.`,
          }),
          children: (0, B.jsx)(_e, {
            inputs: [
              {
                ariaLabel: s,
                min: 0,
                max: M.length - 1,
                step: 1,
                value: M.indexOf(i.shape),
                options: m,
                onChange: (e) => {
                  let n = M[e];
                  n && t(Ce(n), S.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
                },
              },
              {
                ...o,
                variable: `p`,
                min: A.controlMin,
                max: A.max,
                step: A.step,
                value: i.p,
                ariaLabel: l,
                ariaValueText: j(n, i.p),
                onChange: (e) =>
                  h(`radialInnerFraction`, `p`, [Math.min(i.pStart, e), e]),
                range: {
                  values: [i.pStart, i.p],
                  ariaLabels: [c, l],
                  ariaValueTexts: [j(n, i.pStart), j(n, i.p)],
                  displayValues: [j(n, i.pStart), j(n, i.p)],
                  onChange: (e) => h(`radialInnerFraction`, `p`, e),
                },
              },
              {
                ...o,
                variable: `\\phi`,
                min: E.controlMin / Math.PI,
                max: E.max / Math.PI,
                step: E.sliderStep,
                value: i.phi / Math.PI,
                ariaLabel: d,
                ariaValueText: Q(n, i.phi),
                onChange: (e) =>
                  h(
                    `polarLowerFraction`,
                    `phi`,
                    [Math.min(i.phiStart / Math.PI, e), e],
                    Math.PI,
                  ),
                range: {
                  values: [i.phiStart / Math.PI, i.phi / Math.PI],
                  ariaLabels: [u, d],
                  ariaValueTexts: [Q(n, i.phiStart), Q(n, i.phi)],
                  displayValues: [k(n, i.phiStart), k(n, i.phi)],
                  onChange: (e) => h(`polarLowerFraction`, `phi`, e, Math.PI),
                },
              },
              {
                ...o,
                variable: `\\theta`,
                min: D.controlMin / Math.PI,
                max: D.max / Math.PI,
                step: D.sliderStep,
                value: i.theta / Math.PI,
                ariaLabel: p,
                ariaValueText: Q(n, i.theta),
                onChange: (e) =>
                  h(
                    `azimuthalLowerFraction`,
                    `theta`,
                    [Math.min(i.thetaStart / Math.PI, e), e],
                    Math.PI,
                  ),
                range: {
                  values: [i.thetaStart / Math.PI, i.theta / Math.PI],
                  ariaLabels: [f, p],
                  ariaValueTexts: [Q(n, i.thetaStart), Q(n, i.theta)],
                  displayValues: [k(n, i.thetaStart), k(n, i.theta)],
                  onChange: (e) =>
                    h(`azimuthalLowerFraction`, `theta`, e, Math.PI),
                },
              },
            ],
          }),
        });
      }),
      (ze = ({ values: e, presentationMode: t }) => {
        let n = a(),
          r = (0, z.useRef)(null),
          i = (0, z.useRef)(null),
          o = Ne(r),
          s = ve(e),
          c = t === `thumbnail`,
          l = n.formatMessage(
            {
              id: `learningBlock.sphericalCoordinates.regionDescriptionWithLocalizedAngles`,
              defaultMessage: `{shape} with radial bounds {radiusStart} to {radiusEnd}, polar-angle bounds {polarStart} to {polarEnd}, and azimuthal-angle bounds {azimuthStart} to {azimuthEnd}. The transverse azimuthal radius is {transverseRadius}, equal to radial distance times the sine of the polar angle.`,
            },
            {
              shape: n.formatMessage(X[s.shape]),
              radiusStart: j(n, s.pStart),
              radiusEnd: j(n, s.p),
              polarStart: Q(n, s.phiStart),
              polarEnd: Q(n, s.phi),
              azimuthStart: Q(n, s.thetaStart),
              azimuthEnd: Q(n, s.theta),
              transverseRadius: j(
                n,
                we(s.p, Math.min(Math.max(Math.PI / 2, s.phiStart), s.phi)),
              ),
            },
          ),
          u = n.formatMessage({
            id: `learningBlock.sphericalCoordinates.keyboardCameraControls`,
            defaultMessage: `Use the arrow keys to rotate the three-dimensional view`,
          });
        return (0, B.jsx)(`div`, {
          ref: r,
          "aria-description": c ? void 0 : u,
          "aria-keyshortcuts": c
            ? void 0
            : `ArrowLeft ArrowRight ArrowUp ArrowDown`,
          "aria-label": l,
          className: `text-token-text-primary relative w-full overflow-hidden ${c ? `h-full` : `h-[252px]`}`,
          onKeyDown: c
            ? void 0
            : (e) => {
                let t = i.current;
                if (t) {
                  switch (e.key) {
                    case `ArrowLeft`:
                      t.setAzimuthalAngle(t.getAzimuthalAngle() + W);
                      break;
                    case `ArrowRight`:
                      t.setAzimuthalAngle(t.getAzimuthalAngle() - W);
                      break;
                    case `ArrowUp`:
                      t.setPolarAngle(Math.max(G, t.getPolarAngle() - W));
                      break;
                    case `ArrowDown`:
                      t.setPolarAngle(Math.min(K, t.getPolarAngle() + W));
                      break;
                    default:
                      return;
                  }
                  (e.preventDefault(), t.update());
                }
              },
          role: `img`,
          tabIndex: c ? void 0 : 0,
          children:
            o &&
            (0, B.jsxs)(ce, {
              "aria-hidden": !0,
              camera: { fov: c ? 45 : 47, position: [12, 9, 12] },
              dpr: [1, 1.5],
              frameloop: `demand`,
              gl: { alpha: !0, antialias: !0 },
              style: {
                height: `100%`,
                touchAction: c ? `auto` : `none`,
                width: `100%`,
              },
              children: [
                (0, B.jsx)(Ie, { colors: o, isThumbnail: c, values: s }),
                !c &&
                  (0, B.jsx)(le, {
                    ref: i,
                    enableDamping: !1,
                    enablePan: !1,
                    enableZoom: !1,
                    maxPolarAngle: K,
                    minPolarAngle: G,
                  }),
              ],
            }),
        });
      }));
  }))();
}
$();
export {
  Re as SphericalCoordinatesControls,
  ze as SphericalCoordinatesVisualization,
};
//# sourceMappingURL=visualization-dea55671b129.js.map
