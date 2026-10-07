import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as n,
  Orn as r,
  Rin as i,
  cfn as a,
  eln as o,
  krn as s,
} from "./app-shared-122c56612a72.js";
import {
  A as c,
  Fa as l,
  H as u,
  Ha as d,
  Hi as f,
  Jn as p,
  Kn as m,
  Ln as h,
  Pa as g,
  Pt as _,
  Qn as v,
  Sr as y,
  Ua as b,
  Va as x,
  Vi as S,
  Wt as ee,
  Za as C,
  _t as te,
  b as w,
  br as ne,
  gt as re,
  ir as ie,
  ja as T,
  jn as ae,
  k as oe,
  kt as se,
  ur as ce,
  va as le,
  ya as ue,
  zi as E,
} from "./three.core-cb39b1271a0d.js";
import { r as de } from "./three.module-b65ff644899d.js";
import {
  a as fe,
  c as pe,
  d as me,
  f as he,
  i as ge,
  l as _e,
  m as ve,
  n as ye,
  o as be,
  p as xe,
  r as Se,
  s as Ce,
  t as we,
  u as Te,
} from "./proxy-c521b200fc0e.js";
import { i as Ee, n as De } from "./visualization-animations-af8398eaaec2.js";
import {
  c as Oe,
  i as ke,
  l as Ae,
  n as je,
  o as Me,
  r as Ne,
  t as Pe,
  u as D,
} from "./OrbitControls-164a04c813c2.js";
function Fe(e, t) {
  if (typeof e == `function`) return e(t);
  e != null && (e.current = t);
}
function Ie(...e) {
  return (t) => {
    let n = !1,
      r = e.map((e) => {
        let r = Fe(e, t);
        return (!n && typeof r == `function` && (n = !0), r);
      });
    if (n)
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          typeof n == `function` ? n() : Fe(e[t], null);
        }
      };
  };
}
function Le(...e) {
  return Re.useCallback(Ie(...e), e);
}
var Re;
function ze() {
  return (ze = e(() => {
    Re = t(a(), 1);
  }))();
}
function Be({ children: e, isPresent: t, anchorX: n, anchorY: r, root: i }) {
  let a = (0, O.useId)(),
    o = (0, O.useRef)(null),
    s = (0, O.useRef)({
      width: 0,
      height: 0,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    }),
    { nonce: c } = (0, O.useContext)(fe),
    l = Le(o, e.props?.ref ?? e?.ref);
  return (
    (0, O.useInsertionEffect)(() => {
      let {
        width: e,
        height: l,
        top: u,
        left: d,
        right: f,
        bottom: p,
      } = s.current;
      if (t || !o.current || !e || !l) return;
      let m = n === `left` ? `left: ${d}` : `right: ${f}`,
        h = r === `bottom` ? `bottom: ${p}` : `top: ${u}`;
      o.current.dataset.motionPopId = a;
      let g = document.createElement(`style`);
      c && (g.nonce = c);
      let _ = i ?? document.head;
      return (
        _.appendChild(g),
        g.sheet &&
          g.sheet.insertRule(`
          [data-motion-pop-id="${a}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${l}px !important;
            ${m}px !important;
            ${h}px !important;
          }
        `),
        () => {
          _.contains(g) && _.removeChild(g);
        }
      );
    }, [t]),
    (0, Ve.jsx)(Ue, {
      isPresent: t,
      childRef: o,
      sizeRef: s,
      children: He.cloneElement(e, { ref: l }),
    })
  );
}
var Ve, He, O, Ue;
function We() {
  return (We = e(() => {
    ((Ve = o()),
      r(),
      (He = t(a(), 1)),
      (O = a()),
      be(),
      ze(),
      (Ue = class extends He.Component {
        getSnapshotBeforeUpdate(e) {
          let t = this.props.childRef.current;
          if (t && e.isPresent && !this.props.isPresent) {
            let e = t.offsetParent,
              n = (s(e) && e.offsetWidth) || 0,
              r = (s(e) && e.offsetHeight) || 0,
              i = this.props.sizeRef.current;
            ((i.height = t.offsetHeight || 0),
              (i.width = t.offsetWidth || 0),
              (i.top = t.offsetTop),
              (i.left = t.offsetLeft),
              (i.right = n - i.width - i.left),
              (i.bottom = r - i.height - i.top));
          }
          return null;
        }
        componentDidUpdate() {}
        render() {
          return this.props.children;
        }
      }));
  }))();
}
function Ge() {
  return new Map();
}
var Ke, qe, k, Je;
function Ye() {
  return (Ye = e(() => {
    ((Ke = o()),
      (qe = t(a(), 1)),
      (k = a()),
      pe(),
      me(),
      We(),
      (Je = ({
        children: e,
        initial: t,
        isPresent: n,
        onExitComplete: r,
        custom: i,
        presenceAffectsLayout: a,
        mode: o,
        anchorX: s,
        anchorY: c,
        root: l,
      }) => {
        let u = he(Ge),
          d = (0, k.useId)(),
          f = !0,
          p = (0, k.useMemo)(
            () => (
              (f = !1),
              {
                id: d,
                initial: t,
                isPresent: n,
                custom: i,
                onExitComplete: (e) => {
                  u.set(e, !0);
                  for (let e of u.values()) if (!e) return;
                  r && r();
                },
                register: (e) => (u.set(e, !1), () => u.delete(e)),
              }
            ),
            [n, u, r],
          );
        return (
          a && f && (p = { ...p }),
          (0, k.useMemo)(() => {
            u.forEach((e, t) => u.set(t, !1));
          }, [n]),
          qe.useEffect(() => {
            !n && !u.size && r && r();
          }, [n]),
          o === `popLayout` &&
            (e = (0, Ke.jsx)(Be, {
              isPresent: n,
              anchorX: s,
              anchorY: c,
              root: l,
              children: e,
            })),
          (0, Ke.jsx)(Ce.Provider, { value: p, children: e })
        );
      }));
  }))();
}
function Xe(e) {
  let t = [];
  return (
    Ze.Children.forEach(e, (e) => {
      (0, Ze.isValidElement)(e) && t.push(e);
    }),
    t
  );
}
var Ze, A;
function Qe() {
  return (Qe = e(() => {
    ((Ze = a()), (A = (e) => e.key || ``));
  }))();
}
var $e, j, et;
function tt() {
  return (tt = e(() => {
    (($e = o()),
      (j = a()),
      ve(),
      me(),
      _e(),
      Ye(),
      Se(),
      Qe(),
      (et = ({
        children: e,
        custom: t,
        initial: n = !0,
        onExitComplete: r,
        presenceAffectsLayout: i = !0,
        mode: a = `sync`,
        propagate: o = !1,
        anchorX: s = `left`,
        anchorY: c = `top`,
        root: l,
      }) => {
        let [u, d] = ge(o),
          f = (0, j.useMemo)(() => Xe(e), [e]),
          p = o && !u ? [] : f.map(A),
          m = (0, j.useRef)(!0),
          h = (0, j.useRef)(f),
          g = he(() => new Map()),
          _ = (0, j.useRef)(new Set()),
          [v, y] = (0, j.useState)(f),
          [b, x] = (0, j.useState)(f);
        Te(() => {
          ((m.current = !1), (h.current = f));
          for (let e = 0; e < b.length; e++) {
            let t = A(b[e]);
            p.includes(t)
              ? (g.delete(t), _.current.delete(t))
              : g.get(t) !== !0 && g.set(t, !1);
          }
        }, [b, p.length, p.join(`-`)]);
        let S = [];
        if (f !== v) {
          let e = [...f];
          for (let t = 0; t < b.length; t++) {
            let n = b[t],
              r = A(n);
            p.includes(r) || (e.splice(t, 0, n), S.push(n));
          }
          return (a === `wait` && S.length && (e = S), x(Xe(e)), y(f), null);
        }
        let { forceRender: ee } = (0, j.useContext)(xe);
        return (0, $e.jsx)($e.Fragment, {
          children: b.map((e) => {
            let v = A(e),
              y = o && !u ? !1 : f === b || p.includes(v);
            return (0, $e.jsx)(
              Je,
              {
                isPresent: y,
                initial: !m.current || n ? void 0 : !1,
                custom: t,
                presenceAffectsLayout: i,
                mode: a,
                root: l,
                onExitComplete: y
                  ? void 0
                  : () => {
                      if (_.current.has(v)) return;
                      if ((_.current.add(v), g.has(v))) g.set(v, !0);
                      else return;
                      let e = !0;
                      (g.forEach((t) => {
                        t || (e = !1);
                      }),
                        e && (ee?.(), x(h.current), o && d?.(), r && r()));
                    },
                anchorX: s,
                anchorY: c,
                children: e,
              },
              v,
            );
          }),
        });
      }));
  }))();
}
function nt(e, t, n) {
  for (let r of t) {
    let t = `$1` + e + r.charAt(0).toUpperCase() + r.slice(1),
      i = RegExp(`([^\\.])(\\b` + r + `\\b)`, `g`);
    for (let e of n.entries()) e[1] !== null && n.set(e[0], e[1].replace(i, t));
  }
}
function rt(e, t, n) {
  let r = t.getFragmentShader(),
    i = t.getVertexShader(),
    a = r !== void 0 && /mainImage/.test(r),
    o = r !== void 0 && /mainUv/.test(r);
  if (((n.attributes |= t.getAttributes()), r === void 0))
    throw Error(`Missing fragment shader (${t.name})`);
  if (o && (n.attributes & F.CONVOLUTION) !== 0)
    throw Error(
      `Effects that transform UVs are incompatible with convolution effects (${t.name})`,
    );
  if (!a && !o)
    throw Error(`Could not find mainImage or mainUv function (${t.name})`);
  {
    let s = /\w+\s+(\w+)\([\w\s,]*\)\s*{/g,
      c = n.shaderParts,
      l = c.get(I.FRAGMENT_HEAD) || ``,
      u = c.get(I.FRAGMENT_MAIN_UV) || ``,
      d = c.get(I.FRAGMENT_MAIN_IMAGE) || ``,
      f = c.get(I.VERTEX_HEAD) || ``,
      p = c.get(I.VERTEX_MAIN_SUPPORT) || ``,
      m = new Set(),
      h = new Set();
    if (
      (o &&
        ((u += `	${e}MainUv(UV);
`),
        (n.uvTransformation = !0)),
      i !== null && /mainSupport/.test(i))
    ) {
      let t = /mainSupport *\([\w\s]*?uv\s*?\)/.test(i);
      ((p += `	${e}MainSupport(`),
        (p += t
          ? `vUv);
`
          : `);
`));
      for (let e of i.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))
        for (let t of e[1].split(/\s*,\s*/))
          (n.varyings.add(t), m.add(t), h.add(t));
      for (let e of i.matchAll(s)) h.add(e[1]);
    }
    for (let e of r.matchAll(s)) h.add(e[1]);
    for (let e of t.defines.keys()) h.add(e.replace(/\([\w\s,]*\)/g, ``));
    for (let e of t.uniforms.keys()) h.add(e);
    (h.delete(`while`),
      h.delete(`for`),
      h.delete(`if`),
      t.uniforms.forEach((t, r) =>
        n.uniforms.set(e + r.charAt(0).toUpperCase() + r.slice(1), t),
      ),
      t.defines.forEach((t, r) =>
        n.defines.set(e + r.charAt(0).toUpperCase() + r.slice(1), t),
      ));
    let g = new Map([
      [`fragment`, r],
      [`vertex`, i],
    ]);
    (nt(e, h, n.defines),
      nt(e, h, g),
      (r = g.get(`fragment`)),
      (i = g.get(`vertex`)));
    let _ = t.blendMode;
    if ((n.blendModes.set(_.blendFunction, _), a)) {
      (t.inputColorSpace !== null &&
        t.inputColorSpace !== n.colorSpace &&
        (d +=
          t.inputColorSpace === `srgb`
            ? `color0 = sRGBTransferOETF(color0);
	`
            : `color0 = sRGBToLinear(color0);
	`),
        t.outputColorSpace === ``
          ? t.inputColorSpace !== null && (n.colorSpace = t.inputColorSpace)
          : (n.colorSpace = t.outputColorSpace),
        (d += `${e}MainImage(color0, UV, `),
        (n.attributes & F.DEPTH) !== 0 &&
          /MainImage *\([\w\s,]*?depth[\w\s,]*?\)/.test(r) &&
          ((d += `depth, `), (n.readDepth = !0)),
        (d += `color1);
	`));
      let i = e + `BlendOpacity`;
      (n.uniforms.set(i, _.opacity),
        (d += `color0 = blend${_.blendFunction}(color0, color1, ${i});

	`),
        (l += `uniform float ${i};

`));
    }
    if (
      ((l +=
        r +
        `
`),
      i !== null &&
        (f +=
          i +
          `
`),
      c.set(I.FRAGMENT_HEAD, l),
      c.set(I.FRAGMENT_MAIN_UV, u),
      c.set(I.FRAGMENT_MAIN_IMAGE, d),
      c.set(I.VERTEX_HEAD, f),
      c.set(I.VERTEX_MAIN_SUPPORT, p),
      t.extensions !== null)
    )
      for (let e of t.extensions) n.extensions.add(e);
  }
}
function it(e, t, n) {
  return e + (t - e) * n;
}
function M(e, t, n, r) {
  return it(it(e, t, 0.75), it(n, r, 0.75), 0.875);
}
var at,
  N,
  ot,
  st,
  P,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  F,
  I,
  _t,
  vt,
  yt,
  L,
  R,
  z,
  bt,
  xt,
  B,
  V,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  H,
  Ht,
  Ut,
  Wt,
  Gt,
  U,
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
  nn,
  W,
  rn,
  an;
function on() {
  return (on = e(() => {
    (de(),
      (at = (() => {
        let e = new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]),
          t = new Float32Array([0, 0, 2, 0, 0, 2]),
          n = new c();
        return (
          n.setAttribute(`position`, new oe(e, 3)),
          n.setAttribute(`uv`, new oe(t, 2)),
          n
        );
      })()),
      (N = class e {
        static get fullscreenGeometry() {
          return at;
        }
        constructor(e = `Pass`, t = new S(), n = new ne()) {
          ((this.name = e),
            (this.renderer = null),
            (this.scene = t),
            (this.camera = n),
            (this.screen = null),
            (this.rtt = !0),
            (this.needsSwap = !0),
            (this.needsDepthBlit = !1),
            (this.needsDepthTexture = !1),
            (this.enabled = !0));
        }
        get renderToScreen() {
          return !this.rtt;
        }
        set renderToScreen(e) {
          if (this.rtt === e) {
            let t = this.fullscreenMaterial;
            (t !== null && (t.needsUpdate = !0), (this.rtt = !e));
          }
        }
        set mainScene(e) {}
        set mainCamera(e) {}
        setRenderer(e) {
          this.renderer = e;
        }
        isEnabled() {
          return this.enabled;
        }
        setEnabled(e) {
          this.enabled = e;
        }
        get fullscreenMaterial() {
          return this.screen === null ? null : this.screen.material;
        }
        set fullscreenMaterial(t) {
          let n = this.screen;
          n === null
            ? ((n = new v(e.fullscreenGeometry, t)),
              (n.frustumCulled = !1),
              this.scene === null && (this.scene = new S()),
              this.scene.add(n),
              (this.screen = n))
            : (n.material = t);
        }
        getFullscreenMaterial() {
          return this.fullscreenMaterial;
        }
        setFullscreenMaterial(e) {
          this.fullscreenMaterial = e;
        }
        getDepthTexture() {
          return null;
        }
        setDepthTexture(e, t = w) {}
        render(e, t, n, r, i) {
          throw Error(`Render method not implemented!`);
        }
        setSize(e, t) {}
        initialize(e, t, n) {}
        dispose() {
          for (let t of Object.keys(this)) {
            let n = this[t];
            (n instanceof C ||
              n instanceof m ||
              n instanceof le ||
              n instanceof e) &&
              this[t].dispose();
          }
          this.fullscreenMaterial !== null && this.fullscreenMaterial.dispose();
        }
      }),
      (ot = class extends N {
        constructor() {
          (super(`ClearMaskPass`, null, null), (this.needsSwap = !1));
        }
        render(e, t, n, r, i) {
          let a = e.state.buffers.stencil;
          (a.setLocked(!1), a.setTest(!1));
        }
      }),
      (st = `#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`),
      (P = `varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}`),
      (ct = class extends f {
        constructor() {
          (super({
            name: `CopyMaterial`,
            defines: {
              COLOR_SPACE_CONVERSION: `1`,
              DEPTH_PACKING: `0`,
              COLOR_WRITE: `1`,
            },
            uniforms: {
              inputBuffer: new T(null),
              depthBuffer: new T(null),
              channelWeights: new T(null),
              opacity: new T(1),
            },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            fragmentShader: st,
            vertexShader: P,
          }),
            (this.depthFunc = 1));
        }
        get inputBuffer() {
          return this.uniforms.inputBuffer.value;
        }
        set inputBuffer(e) {
          let t = e !== null;
          (this.colorWrite !== t &&
            (t
              ? (this.defines.COLOR_WRITE = !0)
              : delete this.defines.COLOR_WRITE,
            (this.colorWrite = t),
            (this.needsUpdate = !0)),
            (this.uniforms.inputBuffer.value = e));
        }
        get depthBuffer() {
          return this.uniforms.depthBuffer.value;
        }
        set depthBuffer(e) {
          let t = e !== null;
          (this.depthWrite !== t &&
            (t
              ? (this.defines.DEPTH_WRITE = !0)
              : delete this.defines.DEPTH_WRITE,
            (this.depthTest = t),
            (this.depthWrite = t),
            (this.needsUpdate = !0)),
            (this.uniforms.depthBuffer.value = e));
        }
        set depthPacking(e) {
          ((this.defines.DEPTH_PACKING = e.toFixed(0)),
            (this.needsUpdate = !0));
        }
        get colorSpaceConversion() {
          return this.defines.COLOR_SPACE_CONVERSION !== void 0;
        }
        set colorSpaceConversion(e) {
          this.colorSpaceConversion !== e &&
            (e
              ? (this.defines.COLOR_SPACE_CONVERSION = !0)
              : delete this.defines.COLOR_SPACE_CONVERSION,
            (this.needsUpdate = !0));
        }
        get channelWeights() {
          return this.uniforms.channelWeights.value;
        }
        set channelWeights(e) {
          (e === null
            ? delete this.defines.USE_WEIGHTS
            : ((this.defines.USE_WEIGHTS = `1`),
              (this.uniforms.channelWeights.value = e)),
            (this.needsUpdate = !0));
        }
        setInputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        getOpacity(e) {
          return this.uniforms.opacity.value;
        }
        setOpacity(e) {
          this.uniforms.opacity.value = e;
        }
      }),
      (lt = class extends N {
        constructor(e, t = !0) {
          (super(`CopyPass`),
            (this.fullscreenMaterial = new ct()),
            (this.needsSwap = !1),
            (this.renderTarget = e),
            e === void 0 &&
              ((this.renderTarget = new C(1, 1, {
                minFilter: ae,
                magFilter: ae,
                stencilBuffer: !1,
                depthBuffer: !1,
              })),
              (this.renderTarget.texture.name = `CopyPass.Target`)),
            (this.autoResize = t));
        }
        get resize() {
          return this.autoResize;
        }
        set resize(e) {
          this.autoResize = e;
        }
        get texture() {
          return this.renderTarget.texture;
        }
        getTexture() {
          return this.renderTarget.texture;
        }
        setAutoResizeEnabled(e) {
          this.autoResize = e;
        }
        render(e, t, n, r, i) {
          ((this.fullscreenMaterial.inputBuffer = t.texture),
            e.setRenderTarget(this.renderToScreen ? null : this.renderTarget),
            e.render(this.scene, this.camera));
        }
        setSize(e, t) {
          this.autoResize && this.renderTarget.setSize(e, t);
        }
        initialize(e, t, n) {
          n !== void 0 &&
            ((this.renderTarget.texture.type = n),
            n === 1009
              ? e !== null &&
                e.outputColorSpace === `srgb` &&
                (this.renderTarget.texture.colorSpace = E)
              : (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = `1`));
        }
      }),
      (ut = new u()),
      (dt = class extends N {
        constructor(e = !0, t = !0, n = !1) {
          (super(`ClearPass`, null, null),
            (this.needsSwap = !1),
            (this.color = e),
            (this.depth = t),
            (this.stencil = n),
            (this.overrideClearColor = null),
            (this.overrideClearAlpha = -1));
        }
        setClearFlags(e, t, n) {
          ((this.color = e), (this.depth = t), (this.stencil = n));
        }
        getOverrideClearColor() {
          return this.overrideClearColor;
        }
        setOverrideClearColor(e) {
          this.overrideClearColor = e;
        }
        getOverrideClearAlpha() {
          return this.overrideClearAlpha;
        }
        setOverrideClearAlpha(e) {
          this.overrideClearAlpha = e;
        }
        render(e, t, n, r, i) {
          let a = this.overrideClearColor,
            o = this.overrideClearAlpha,
            s = e.getClearAlpha(),
            c = a !== null,
            l = o >= 0;
          (c
            ? (e.getClearColor(ut), e.setClearColor(a, l ? o : s))
            : l && e.setClearAlpha(o),
            e.setRenderTarget(this.renderToScreen ? null : t),
            e.clear(this.color, this.depth, this.stencil),
            c ? e.setClearColor(ut, s) : l && e.setClearAlpha(s));
        }
      }),
      (ft = class extends N {
        constructor(e, t) {
          (super(`MaskPass`, e, t),
            (this.needsSwap = !1),
            (this.clearPass = new dt(!1, !1, !0)),
            (this.inverse = !1));
        }
        set mainScene(e) {
          this.scene = e;
        }
        set mainCamera(e) {
          this.camera = e;
        }
        get inverted() {
          return this.inverse;
        }
        set inverted(e) {
          this.inverse = e;
        }
        get clear() {
          return this.clearPass.enabled;
        }
        set clear(e) {
          this.clearPass.enabled = e;
        }
        getClearPass() {
          return this.clearPass;
        }
        isInverted() {
          return this.inverted;
        }
        setInverted(e) {
          this.inverted = e;
        }
        render(e, t, n, r, i) {
          let a = e.getContext(),
            o = e.state.buffers,
            s = this.scene,
            c = this.camera,
            l = this.clearPass,
            u = +!this.inverted,
            d = 1 - u;
          (o.color.setMask(!1),
            o.depth.setMask(!1),
            o.color.setLocked(!0),
            o.depth.setLocked(!0),
            o.stencil.setTest(!0),
            o.stencil.setOp(a.REPLACE, a.REPLACE, a.REPLACE),
            o.stencil.setFunc(a.ALWAYS, u, 4294967295),
            o.stencil.setClear(d),
            o.stencil.setLocked(!0),
            this.clearPass.enabled &&
              (this.renderToScreen
                ? l.render(e, null)
                : (l.render(e, t), l.render(e, n))),
            this.renderToScreen
              ? (e.setRenderTarget(null), e.render(s, c))
              : (e.setRenderTarget(t),
                e.render(s, c),
                e.setRenderTarget(n),
                e.render(s, c)),
            o.color.setLocked(!1),
            o.depth.setLocked(!1),
            o.stencil.setLocked(!1),
            o.stencil.setFunc(a.EQUAL, 1, 4294967295),
            o.stencil.setOp(a.KEEP, a.KEEP, a.KEEP),
            o.stencil.setLocked(!0));
        }
      }),
      (pt = 1 / 1e3),
      (mt = 1e3),
      (ht = class {
        constructor() {
          ((this.startTime = performance.now()),
            (this.previousTime = 0),
            (this.currentTime = 0),
            (this._delta = 0),
            (this._elapsed = 0),
            (this._fixedDelta = 1e3 / 60),
            (this.timescale = 1),
            (this.useFixedDelta = !1),
            (this._autoReset = !1));
        }
        get autoReset() {
          return this._autoReset;
        }
        set autoReset(e) {
          typeof document < `u` &&
            document.hidden !== void 0 &&
            (e
              ? document.addEventListener(`visibilitychange`, this)
              : document.removeEventListener(`visibilitychange`, this),
            (this._autoReset = e));
        }
        get delta() {
          return this._delta * pt;
        }
        get fixedDelta() {
          return this._fixedDelta * pt;
        }
        set fixedDelta(e) {
          this._fixedDelta = e * mt;
        }
        get elapsed() {
          return this._elapsed * pt;
        }
        update(e) {
          (this.useFixedDelta
            ? (this._delta = this.fixedDelta)
            : ((this.previousTime = this.currentTime),
              (this.currentTime =
                (e === void 0 ? performance.now() : e) - this.startTime),
              (this._delta = this.currentTime - this.previousTime)),
            (this._delta *= this.timescale),
            (this._elapsed += this._delta));
        }
        reset() {
          ((this._delta = 0),
            (this._elapsed = 0),
            (this.currentTime = performance.now() - this.startTime));
        }
        getDelta() {
          return this.delta;
        }
        getElapsed() {
          return this.elapsed;
        }
        handleEvent(e) {
          document.hidden ||
            (this.currentTime = performance.now() - this.startTime);
        }
        dispose() {
          this.autoReset = !1;
        }
      }),
      (gt = class {
        constructor(
          e = null,
          {
            depthBuffer: t = !0,
            stencilBuffer: n = !1,
            multisampling: r = 0,
            frameBufferType: i,
          } = {},
        ) {
          ((this.renderer = null),
            (this.inputBuffer = this.createBuffer(t, n, i, r)),
            (this.outputBuffer = this.inputBuffer.clone()),
            (this.copyPass = new lt()),
            (this.depthRenderTarget = null),
            (this.passes = []),
            (this.timer = new ht()),
            (this.autoRenderToScreen = !0),
            this.setRenderer(e));
        }
        get stableDepthTexture() {
          return this.depthRenderTarget === null
            ? null
            : this.depthRenderTarget.depthTexture;
        }
        get multisampling() {
          return this.inputBuffer.samples;
        }
        set multisampling(e) {
          this.multisampling !== e &&
            ((this.inputBuffer.samples = e),
            (this.outputBuffer.samples = e),
            this.inputBuffer.dispose(),
            this.outputBuffer.dispose());
        }
        getTimer() {
          return this.timer;
        }
        getRenderer() {
          return this.renderer;
        }
        setRenderer(e) {
          if (((this.renderer = e), e !== null)) {
            let t = e.getSize(new x()),
              n = e.getContext().getContextAttributes().alpha,
              r = this.inputBuffer.texture.type;
            (r === 1009 &&
              e.outputColorSpace === `srgb` &&
              ((this.inputBuffer.texture.colorSpace = E),
              (this.outputBuffer.texture.colorSpace = E),
              this.inputBuffer.dispose(),
              this.outputBuffer.dispose()),
              (e.autoClear = !1),
              this.setSize(t.width, t.height));
            for (let t of this.passes) t.initialize(e, n, r);
          }
        }
        replaceRenderer(e, t = !0) {
          let n = this.renderer,
            r = n.domElement.parentNode;
          return (
            this.setRenderer(e),
            t &&
              r !== null &&
              (r.removeChild(n.domElement), r.appendChild(e.domElement)),
            n
          );
        }
        createDepthTexture() {
          let e = new te();
          ((e.name = `EffectComposer.InputDepth`),
            this.inputBuffer.stencilBuffer
              ? ((e.format = re), (e.type = l))
              : (e.type = _));
          let t = e.clone();
          t.name = `EffectComposer.OutputDepth`;
          let n = e.clone();
          ((n.name = `EffectComposer.StableDepth`),
            (this.inputBuffer.depthTexture = e),
            (this.outputBuffer.depthTexture = t),
            this.inputBuffer.dispose(),
            this.outputBuffer.dispose());
          let { width: r, height: i } = this.inputBuffer;
          this.depthRenderTarget = new C(r, i, {
            depthBuffer: !0,
            stencilBuffer: this.inputBuffer.stencilBuffer,
            depthTexture: n,
          });
        }
        blitDepthBuffer(e) {
          let t = this.renderer,
            n = this.depthRenderTarget,
            r = t.properties,
            i = t.getContext();
          t.setRenderTarget(n);
          let a = r.get(e).__webglFramebuffer,
            o = r.get(n).__webglFramebuffer,
            s = e.stencilBuffer
              ? i.DEPTH_BUFFER_BIT | i.STENCIL_BUFFER_BIT
              : i.DEPTH_BUFFER_BIT;
          (i.bindFramebuffer(i.READ_FRAMEBUFFER, a),
            i.bindFramebuffer(i.DRAW_FRAMEBUFFER, o),
            i.blitFramebuffer(
              0,
              0,
              e.width,
              e.height,
              0,
              0,
              n.width,
              n.height,
              s,
              i.NEAREST,
            ),
            i.bindFramebuffer(i.READ_FRAMEBUFFER, null),
            i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null),
            t.setRenderTarget(null));
        }
        deleteDepthTexture() {
          let e = this.stableDepthTexture;
          for (let t of this.passes)
            t.getDepthTexture() === e && t.setDepthTexture(null);
          (this.depthRenderTarget !== null &&
            (this.depthRenderTarget.dispose(), (this.depthRenderTarget = null)),
            this.inputBuffer.depthTexture !== null &&
              (this.inputBuffer.depthTexture.dispose(),
              (this.inputBuffer.depthTexture = null)),
            this.outputBuffer.depthTexture !== null &&
              (this.outputBuffer.depthTexture.dispose(),
              (this.outputBuffer.depthTexture = null)));
        }
        createBuffer(e, t, n, r) {
          let i = this.renderer,
            a = i === null ? new x() : i.getDrawingBufferSize(new x()),
            o = new C(a.width, a.height, {
              minFilter: ae,
              magFilter: ae,
              samples: r,
              stencilBuffer: t,
              depthBuffer: e,
              type: n,
            });
          return (
            n === 1009 &&
              i !== null &&
              i.outputColorSpace === `srgb` &&
              (o.texture.colorSpace = E),
            (o.texture.name = `EffectComposer.Buffer`),
            (o.texture.generateMipmaps = !1),
            o
          );
        }
        setMainScene(e) {
          for (let t of this.passes) t.mainScene = e;
        }
        setMainCamera(e) {
          for (let t of this.passes) t.mainCamera = e;
        }
        addPass(e, t) {
          let n = this.passes,
            r = this.renderer,
            i = r.getDrawingBufferSize(new x()),
            a = r.getContext().getContextAttributes().alpha,
            o = this.inputBuffer.texture.type;
          if (
            ((e.renderer = r),
            e.setSize(i.width, i.height),
            e.initialize(r, a, o),
            this.autoRenderToScreen &&
              (n.length > 0 && (n[n.length - 1].renderToScreen = !1),
              e.renderToScreen && (this.autoRenderToScreen = !1)),
            t === void 0 ? n.push(e) : n.splice(t, 0, e),
            this.autoRenderToScreen && (n[n.length - 1].renderToScreen = !0),
            e.needsDepthTexture || this.depthRenderTarget !== null)
          ) {
            if (this.depthRenderTarget === null) {
              this.createDepthTexture();
              for (let e of n) e.setDepthTexture(this.stableDepthTexture);
            } else e.setDepthTexture(this.stableDepthTexture);
          }
        }
        removePass(e) {
          let t = this.passes,
            n = t.indexOf(e);
          if (n !== -1 && t.splice(n, 1).length > 0) {
            let r = this.stableDepthTexture;
            (r !== null &&
              (t.reduce((e, t) => e || t.needsDepthTexture, !1) ||
                (e.getDepthTexture() === r && e.setDepthTexture(null),
                this.deleteDepthTexture())),
              this.autoRenderToScreen &&
                n === t.length &&
                ((e.renderToScreen = !1),
                t.length > 0 && (t[t.length - 1].renderToScreen = !0)));
          }
        }
        removeAllPasses() {
          let e = this.passes;
          (this.deleteDepthTexture(),
            e.length > 0 &&
              (this.autoRenderToScreen && (e[e.length - 1].renderToScreen = !1),
              (this.passes = [])));
        }
        render(e) {
          let t = this.renderer,
            n = this.copyPass,
            r = this.inputBuffer,
            i = this.outputBuffer,
            a,
            o = !1;
          e === void 0 && (this.timer.update(), (e = this.timer.getDelta()));
          for (let s of this.passes)
            if (s.enabled) {
              if (
                (s.render(t, r, i, e, o),
                s.needsDepthBlit &&
                  this.depthRenderTarget !== null &&
                  this.blitDepthBuffer(r),
                s.needsSwap)
              ) {
                if (o) {
                  n.renderToScreen = s.renderToScreen;
                  let a = t.getContext(),
                    c = t.state.buffers.stencil;
                  (c.setFunc(a.NOTEQUAL, 1, 4294967295),
                    n.render(t, r, i, e, o),
                    c.setFunc(a.EQUAL, 1, 4294967295));
                }
                ((a = r), (r = i), (i = a));
              }
              s instanceof ft ? (o = !0) : s instanceof ot && (o = !1);
            }
        }
        setSize(e, t, n) {
          let r = this.renderer,
            i = r.getSize(new x());
          ((e === void 0 || t === void 0) && ((e = i.width), (t = i.height)),
            (i.width !== e || i.height !== t) && r.setSize(e, t, n));
          let a = r.getDrawingBufferSize(new x());
          (this.inputBuffer.setSize(a.width, a.height),
            this.outputBuffer.setSize(a.width, a.height),
            this.depthRenderTarget !== null &&
              this.depthRenderTarget.setSize(a.width, a.height));
          for (let e of this.passes) e.setSize(a.width, a.height);
        }
        reset() {
          (this.dispose(), (this.autoRenderToScreen = !0));
        }
        dispose() {
          for (let e of this.passes) e.dispose();
          (this.deleteDepthTexture(),
            this.inputBuffer.dispose(),
            this.outputBuffer.dispose(),
            this.copyPass.dispose(),
            this.timer.dispose(),
            (this.passes = []),
            N.fullscreenGeometry.dispose());
        }
      }),
      (F = { NONE: 0, DEPTH: 1, CONVOLUTION: 2 }),
      (I = {
        FRAGMENT_HEAD: `FRAGMENT_HEAD`,
        FRAGMENT_MAIN_UV: `FRAGMENT_MAIN_UV`,
        FRAGMENT_MAIN_IMAGE: `FRAGMENT_MAIN_IMAGE`,
        VERTEX_HEAD: `VERTEX_HEAD`,
        VERTEX_MAIN_SUPPORT: `VERTEX_MAIN_SUPPORT`,
      }),
      (_t = class {
        constructor() {
          ((this.shaderParts = new Map([
            [I.FRAGMENT_HEAD, null],
            [I.FRAGMENT_MAIN_UV, null],
            [I.FRAGMENT_MAIN_IMAGE, null],
            [I.VERTEX_HEAD, null],
            [I.VERTEX_MAIN_SUPPORT, null],
          ])),
            (this.defines = new Map()),
            (this.uniforms = new Map()),
            (this.blendModes = new Map()),
            (this.extensions = new Set()),
            (this.attributes = F.NONE),
            (this.varyings = new Set()),
            (this.uvTransformation = !1),
            (this.readDepth = !1),
            (this.colorSpace = h));
        }
      }),
      (vt = !1),
      (yt = class {
        constructor(e = null) {
          ((this.originalMaterials = new Map()),
            (this.material = null),
            (this.materials = null),
            (this.materialsBackSide = null),
            (this.materialsDoubleSide = null),
            (this.materialsFlatShaded = null),
            (this.materialsFlatShadedBackSide = null),
            (this.materialsFlatShadedDoubleSide = null),
            this.setMaterial(e),
            (this.meshCount = 0),
            (this.replaceMaterial = (e) => {
              if (e.isMesh) {
                let t;
                if (e.material.flatShading)
                  switch (e.material.side) {
                    case 2:
                      t = this.materialsFlatShadedDoubleSide;
                      break;
                    case 1:
                      t = this.materialsFlatShadedBackSide;
                      break;
                    default:
                      t = this.materialsFlatShaded;
                  }
                else
                  switch (e.material.side) {
                    case 2:
                      t = this.materialsDoubleSide;
                      break;
                    case 1:
                      t = this.materialsBackSide;
                      break;
                    default:
                      t = this.materials;
                  }
                (this.originalMaterials.set(e, e.material),
                  (e.material = e.isSkinnedMesh
                    ? t[2]
                    : e.isInstancedMesh
                      ? t[1]
                      : t[0]),
                  ++this.meshCount);
              }
            }));
        }
        cloneMaterial(e) {
          if (!(e instanceof f)) return e.clone();
          let t = e.uniforms,
            n = new Map();
          for (let e in t) {
            let r = t[e].value;
            r.isRenderTargetTexture && ((t[e].value = null), n.set(e, r));
          }
          let r = e.clone();
          for (let e of n)
            ((t[e[0]].value = e[1]), (r.uniforms[e[0]].value = e[1]));
          return r;
        }
        setMaterial(e) {
          if ((this.disposeMaterials(), (this.material = e), e !== null)) {
            let t = (this.materials = [
              this.cloneMaterial(e),
              this.cloneMaterial(e),
              this.cloneMaterial(e),
            ]);
            for (let n of t)
              ((n.uniforms = Object.assign({}, e.uniforms)), (n.side = 0));
            ((t[2].skinning = !0),
              (this.materialsBackSide = t.map((t) => {
                let n = this.cloneMaterial(t);
                return (
                  (n.uniforms = Object.assign({}, e.uniforms)),
                  (n.side = 1),
                  n
                );
              })),
              (this.materialsDoubleSide = t.map((t) => {
                let n = this.cloneMaterial(t);
                return (
                  (n.uniforms = Object.assign({}, e.uniforms)),
                  (n.side = 2),
                  n
                );
              })),
              (this.materialsFlatShaded = t.map((t) => {
                let n = this.cloneMaterial(t);
                return (
                  (n.uniforms = Object.assign({}, e.uniforms)),
                  (n.flatShading = !0),
                  n
                );
              })),
              (this.materialsFlatShadedBackSide = t.map((t) => {
                let n = this.cloneMaterial(t);
                return (
                  (n.uniforms = Object.assign({}, e.uniforms)),
                  (n.flatShading = !0),
                  (n.side = 1),
                  n
                );
              })),
              (this.materialsFlatShadedDoubleSide = t.map((t) => {
                let n = this.cloneMaterial(t);
                return (
                  (n.uniforms = Object.assign({}, e.uniforms)),
                  (n.flatShading = !0),
                  (n.side = 2),
                  n
                );
              })));
          }
        }
        render(e, t, n) {
          let r = e.shadowMap.enabled;
          if (((e.shadowMap.enabled = !1), vt)) {
            let r = this.originalMaterials;
            ((this.meshCount = 0),
              t.traverse(this.replaceMaterial),
              e.render(t, n));
            for (let e of r) e[0].material = e[1];
            this.meshCount !== r.size && r.clear();
          } else {
            let r = t.overrideMaterial;
            ((t.overrideMaterial = this.material),
              e.render(t, n),
              (t.overrideMaterial = r));
          }
          e.shadowMap.enabled = r;
        }
        disposeMaterials() {
          if (this.material !== null) {
            let e = this.materials
              .concat(this.materialsBackSide)
              .concat(this.materialsDoubleSide)
              .concat(this.materialsFlatShaded)
              .concat(this.materialsFlatShadedBackSide)
              .concat(this.materialsFlatShadedDoubleSide);
            for (let t of e) t.dispose();
          }
        }
        dispose() {
          (this.originalMaterials.clear(), this.disposeMaterials());
        }
        static get workaroundEnabled() {
          return vt;
        }
        static set workaroundEnabled(e) {
          vt = e;
        }
      }),
      (L = -1),
      (R = class extends se {
        constructor(e = null, t = L, n = L, r = 1) {
          (super(),
            e !== null &&
              this.addEventListener(`change`, () =>
                e.setSize(this.baseSize.width, this.baseSize.height),
              ),
            (this.baseSize = new x(1, 1)),
            (this.preferredSize = new x(t, n)),
            (this.target = this.preferredSize),
            (this.s = r),
            (this.effectiveSize = new x()),
            this.addEventListener(`change`, () => this.updateEffectiveSize()),
            this.updateEffectiveSize());
        }
        updateEffectiveSize() {
          let e = this.baseSize,
            t = this.preferredSize,
            n = this.effectiveSize,
            r = this.scale;
          ((n.width =
            t.width === L
              ? t.height === L
                ? Math.round(e.width * r)
                : Math.round(t.height * (e.width / Math.max(e.height, 1)))
              : t.width),
            (n.height =
              t.height === L
                ? t.width === L
                  ? Math.round(e.height * r)
                  : Math.round(
                      t.width / Math.max(e.width / Math.max(e.height, 1), 1),
                    )
                : t.height));
        }
        get width() {
          return this.effectiveSize.width;
        }
        set width(e) {
          this.preferredWidth = e;
        }
        get height() {
          return this.effectiveSize.height;
        }
        set height(e) {
          this.preferredHeight = e;
        }
        getWidth() {
          return this.width;
        }
        getHeight() {
          return this.height;
        }
        get scale() {
          return this.s;
        }
        set scale(e) {
          this.s !== e &&
            ((this.s = e),
            this.preferredSize.setScalar(L),
            this.dispatchEvent({ type: `change` }));
        }
        getScale() {
          return this.scale;
        }
        setScale(e) {
          this.scale = e;
        }
        get baseWidth() {
          return this.baseSize.width;
        }
        set baseWidth(e) {
          this.baseSize.width !== e &&
            ((this.baseSize.width = e), this.dispatchEvent({ type: `change` }));
        }
        getBaseWidth() {
          return this.baseWidth;
        }
        setBaseWidth(e) {
          this.baseWidth = e;
        }
        get baseHeight() {
          return this.baseSize.height;
        }
        set baseHeight(e) {
          this.baseSize.height !== e &&
            ((this.baseSize.height = e),
            this.dispatchEvent({ type: `change` }));
        }
        getBaseHeight() {
          return this.baseHeight;
        }
        setBaseHeight(e) {
          this.baseHeight = e;
        }
        setBaseSize(e, t) {
          (this.baseSize.width !== e || this.baseSize.height !== t) &&
            (this.baseSize.set(e, t), this.dispatchEvent({ type: `change` }));
        }
        get preferredWidth() {
          return this.preferredSize.width;
        }
        set preferredWidth(e) {
          this.preferredSize.width !== e &&
            ((this.preferredSize.width = e),
            this.dispatchEvent({ type: `change` }));
        }
        getPreferredWidth() {
          return this.preferredWidth;
        }
        setPreferredWidth(e) {
          this.preferredWidth = e;
        }
        get preferredHeight() {
          return this.preferredSize.height;
        }
        set preferredHeight(e) {
          this.preferredSize.height !== e &&
            ((this.preferredSize.height = e),
            this.dispatchEvent({ type: `change` }));
        }
        getPreferredHeight() {
          return this.preferredHeight;
        }
        setPreferredHeight(e) {
          this.preferredHeight = e;
        }
        setPreferredSize(e, t) {
          (this.preferredSize.width !== e || this.preferredSize.height !== t) &&
            (this.preferredSize.set(e, t),
            this.dispatchEvent({ type: `change` }));
        }
        copy(e) {
          ((this.s = e.scale),
            this.baseSize.set(e.baseWidth, e.baseHeight),
            this.preferredSize.set(e.preferredWidth, e.preferredHeight),
            this.dispatchEvent({ type: `change` }));
        }
        static get AUTO_SIZE() {
          return L;
        }
      }),
      (z = {
        SKIP: 9,
        SET: 30,
        ADD: 0,
        ALPHA: 1,
        AVERAGE: 2,
        COLOR: 3,
        COLOR_BURN: 4,
        COLOR_DODGE: 5,
        DARKEN: 6,
        DIFFERENCE: 7,
        DIVIDE: 8,
        DST: 9,
        EXCLUSION: 10,
        HARD_LIGHT: 11,
        HARD_MIX: 12,
        HUE: 13,
        INVERT: 14,
        INVERT_RGB: 15,
        LIGHTEN: 16,
        LINEAR_BURN: 17,
        LINEAR_DODGE: 18,
        LINEAR_LIGHT: 19,
        LUMINOSITY: 20,
        MULTIPLY: 21,
        NEGATION: 22,
        NORMAL: 23,
        OVERLAY: 24,
        PIN_LIGHT: 25,
        REFLECT: 26,
        SATURATION: 27,
        SCREEN: 28,
        SOFT_LIGHT: 29,
        SRC: 30,
        SUBTRACT: 31,
        VIVID_LIGHT: 32,
      }),
      (bt = new Map([
        [
          z.ADD,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.ALPHA,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}`,
        ],
        [
          z.AVERAGE,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.COLOR,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.COLOR_BURN,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.COLOR_DODGE,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.DARKEN,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.DIFFERENCE,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.DIVIDE,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [z.DST, null],
        [
          z.EXCLUSION,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.HARD_LIGHT,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.HARD_MIX,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.HUE,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.INVERT,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.INVERT_RGB,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.LIGHTEN,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.LINEAR_BURN,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.LINEAR_DODGE,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.LINEAR_LIGHT,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.LUMINOSITY,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.MULTIPLY,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.NEGATION,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.NORMAL,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}`,
        ],
        [
          z.OVERLAY,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.PIN_LIGHT,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.REFLECT,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.SATURATION,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.SCREEN,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.SOFT_LIGHT,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.SRC,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}`,
        ],
        [
          z.SUBTRACT,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
        [
          z.VIVID_LIGHT,
          `vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`,
        ],
      ])),
      (xt = class extends se {
        constructor(e, t = 1) {
          (super(), (this._blendFunction = e), (this.opacity = new T(t)));
        }
        getOpacity() {
          return this.opacity.value;
        }
        setOpacity(e) {
          this.opacity.value = e;
        }
        get blendFunction() {
          return this._blendFunction;
        }
        set blendFunction(e) {
          ((this._blendFunction = e), this.dispatchEvent({ type: `change` }));
        }
        getBlendFunction() {
          return this.blendFunction;
        }
        setBlendFunction(e) {
          this.blendFunction = e;
        }
        getShaderCode() {
          return bt.get(this.blendFunction);
        }
      }),
      (B = class extends se {
        constructor(
          e,
          t,
          {
            attributes: n = F.NONE,
            blendFunction: r = z.NORMAL,
            defines: i = new Map(),
            uniforms: a = new Map(),
            extensions: o = null,
            vertexShader: s = null,
          } = {},
        ) {
          (super(),
            (this.name = e),
            (this.renderer = null),
            (this.attributes = n),
            (this.fragmentShader = t),
            (this.vertexShader = s),
            (this.defines = i),
            (this.uniforms = a),
            (this.extensions = o),
            (this.blendMode = new xt(r)),
            this.blendMode.addEventListener(`change`, (e) => this.setChanged()),
            (this._inputColorSpace = h),
            (this._outputColorSpace = ``));
        }
        get inputColorSpace() {
          return this._inputColorSpace;
        }
        set inputColorSpace(e) {
          ((this._inputColorSpace = e), this.setChanged());
        }
        get outputColorSpace() {
          return this._outputColorSpace;
        }
        set outputColorSpace(e) {
          ((this._outputColorSpace = e), this.setChanged());
        }
        set mainScene(e) {}
        set mainCamera(e) {}
        getName() {
          return this.name;
        }
        setRenderer(e) {
          this.renderer = e;
        }
        getDefines() {
          return this.defines;
        }
        getUniforms() {
          return this.uniforms;
        }
        getExtensions() {
          return this.extensions;
        }
        getBlendMode() {
          return this.blendMode;
        }
        getAttributes() {
          return this.attributes;
        }
        setAttributes(e) {
          ((this.attributes = e), this.setChanged());
        }
        getFragmentShader() {
          return this.fragmentShader;
        }
        setFragmentShader(e) {
          ((this.fragmentShader = e), this.setChanged());
        }
        getVertexShader() {
          return this.vertexShader;
        }
        setVertexShader(e) {
          ((this.vertexShader = e), this.setChanged());
        }
        setChanged() {
          this.dispatchEvent({ type: `change` });
        }
        setDepthTexture(e, t = w) {}
        update(e, t, n) {}
        setSize(e, t) {}
        initialize(e, t, n) {}
        dispose() {
          for (let e of Object.keys(this)) {
            let t = this[e];
            (t instanceof C ||
              t instanceof m ||
              t instanceof le ||
              t instanceof N) &&
              this[e].dispose();
          }
        }
      }),
      (V = {
        VERY_SMALL: 0,
        SMALL: 1,
        MEDIUM: 2,
        LARGE: 3,
        VERY_LARGE: 4,
        HUGE: 5,
      }),
      (St = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`),
      (Ct = `uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}`),
      (wt = [
        new Float32Array([0, 0]),
        new Float32Array([0, 1, 1]),
        new Float32Array([0, 1, 1, 2]),
        new Float32Array([0, 1, 2, 2, 3]),
        new Float32Array([0, 1, 2, 3, 4, 4, 5]),
        new Float32Array([0, 1, 2, 3, 4, 5, 7, 8, 9, 10]),
      ]),
      (Tt = class extends f {
        constructor(e = new b()) {
          (super({
            name: `KawaseBlurMaterial`,
            uniforms: {
              inputBuffer: new T(null),
              texelSize: new T(new b()),
              scale: new T(1),
              kernel: new T(0),
            },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            fragmentShader: St,
            vertexShader: Ct,
          }),
            this.setTexelSize(e.x, e.y),
            (this.kernelSize = V.MEDIUM));
        }
        set inputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        setInputBuffer(e) {
          this.inputBuffer = e;
        }
        get kernelSequence() {
          return wt[this.kernelSize];
        }
        get scale() {
          return this.uniforms.scale.value;
        }
        set scale(e) {
          this.uniforms.scale.value = e;
        }
        getScale() {
          return this.uniforms.scale.value;
        }
        setScale(e) {
          this.uniforms.scale.value = e;
        }
        getKernel() {
          return null;
        }
        get kernel() {
          return this.uniforms.kernel.value;
        }
        set kernel(e) {
          this.uniforms.kernel.value = e;
        }
        setKernel(e) {
          this.kernel = e;
        }
        setTexelSize(e, t) {
          this.uniforms.texelSize.value.set(e, t, e * 0.5, t * 0.5);
        }
        setSize(e, t) {
          let n = 1 / e,
            r = 1 / t;
          this.uniforms.texelSize.value.set(n, r, n * 0.5, r * 0.5);
        }
      }),
      (Et = class extends N {
        constructor({
          kernelSize: e = V.MEDIUM,
          resolutionScale: t = 0.5,
          width: n = R.AUTO_SIZE,
          height: r = R.AUTO_SIZE,
          resolutionX: i = n,
          resolutionY: a = r,
        } = {}) {
          (super(`KawaseBlurPass`),
            (this.renderTargetA = new C(1, 1, { depthBuffer: !1 })),
            (this.renderTargetA.texture.name = `Blur.Target.A`),
            (this.renderTargetB = this.renderTargetA.clone()),
            (this.renderTargetB.texture.name = `Blur.Target.B`));
          let o = (this.resolution = new R(this, i, a, t));
          (o.addEventListener(`change`, (e) =>
            this.setSize(o.baseWidth, o.baseHeight),
          ),
            (this._blurMaterial = new Tt()),
            (this._blurMaterial.kernelSize = e),
            (this.copyMaterial = new ct()));
        }
        getResolution() {
          return this.resolution;
        }
        get blurMaterial() {
          return this._blurMaterial;
        }
        set blurMaterial(e) {
          this._blurMaterial = e;
        }
        get dithering() {
          return this.copyMaterial.dithering;
        }
        set dithering(e) {
          this.copyMaterial.dithering = e;
        }
        get kernelSize() {
          return this.blurMaterial.kernelSize;
        }
        set kernelSize(e) {
          this.blurMaterial.kernelSize = e;
        }
        get width() {
          return this.resolution.width;
        }
        set width(e) {
          this.resolution.preferredWidth = e;
        }
        get height() {
          return this.resolution.height;
        }
        set height(e) {
          this.resolution.preferredHeight = e;
        }
        get scale() {
          return this.blurMaterial.scale;
        }
        set scale(e) {
          this.blurMaterial.scale = e;
        }
        getScale() {
          return this.blurMaterial.scale;
        }
        setScale(e) {
          this.blurMaterial.scale = e;
        }
        getKernelSize() {
          return this.kernelSize;
        }
        setKernelSize(e) {
          this.kernelSize = e;
        }
        getResolutionScale() {
          return this.resolution.scale;
        }
        setResolutionScale(e) {
          this.resolution.scale = e;
        }
        render(e, t, n, r, i) {
          let a = this.scene,
            o = this.camera,
            s = this.renderTargetA,
            c = this.renderTargetB,
            l = this.blurMaterial,
            u = l.kernelSequence,
            d = t;
          this.fullscreenMaterial = l;
          for (let t = 0, n = u.length; t < n; ++t) {
            let n = t & 1 ? c : s;
            ((l.kernel = u[t]),
              (l.inputBuffer = d.texture),
              e.setRenderTarget(n),
              e.render(a, o),
              (d = n));
          }
          ((this.fullscreenMaterial = this.copyMaterial),
            (this.copyMaterial.inputBuffer = d.texture),
            e.setRenderTarget(this.renderToScreen ? null : n),
            e.render(a, o));
        }
        setSize(e, t) {
          let n = this.resolution;
          n.setBaseSize(e, t);
          let r = n.width,
            i = n.height;
          (this.renderTargetA.setSize(r, i),
            this.renderTargetB.setSize(r, i),
            this.blurMaterial.setSize(e, t));
        }
        initialize(e, t, n) {
          n !== void 0 &&
            ((this.renderTargetA.texture.type = n),
            (this.renderTargetB.texture.type = n),
            n === 1009
              ? e !== null &&
                e.outputColorSpace === `srgb` &&
                ((this.renderTargetA.texture.colorSpace = E),
                (this.renderTargetB.texture.colorSpace = E))
              : ((this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = `1`),
                (this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = `1`)));
        }
        static get AUTO_SIZE() {
          return R.AUTO_SIZE;
        }
      }),
      (Dt = `#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`),
      (Ot = class extends f {
        constructor(e = !1, t = null) {
          (super({
            name: `LuminanceMaterial`,
            defines: { THREE_REVISION: `179`.replace(/\D+/g, ``) },
            uniforms: {
              inputBuffer: new T(null),
              threshold: new T(0),
              smoothing: new T(1),
              range: new T(null),
            },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            fragmentShader: Dt,
            vertexShader: P,
          }),
            (this.colorOutput = e),
            (this.luminanceRange = t));
        }
        set inputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        setInputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        get threshold() {
          return this.uniforms.threshold.value;
        }
        set threshold(e) {
          (this.smoothing > 0 || e > 0
            ? (this.defines.THRESHOLD = `1`)
            : delete this.defines.THRESHOLD,
            (this.uniforms.threshold.value = e));
        }
        getThreshold() {
          return this.threshold;
        }
        setThreshold(e) {
          this.threshold = e;
        }
        get smoothing() {
          return this.uniforms.smoothing.value;
        }
        set smoothing(e) {
          (this.threshold > 0 || e > 0
            ? (this.defines.THRESHOLD = `1`)
            : delete this.defines.THRESHOLD,
            (this.uniforms.smoothing.value = e));
        }
        getSmoothingFactor() {
          return this.smoothing;
        }
        setSmoothingFactor(e) {
          this.smoothing = e;
        }
        get useThreshold() {
          return this.threshold > 0 || this.smoothing > 0;
        }
        set useThreshold(e) {}
        get colorOutput() {
          return this.defines.COLOR !== void 0;
        }
        set colorOutput(e) {
          (e ? (this.defines.COLOR = `1`) : delete this.defines.COLOR,
            (this.needsUpdate = !0));
        }
        isColorOutputEnabled(e) {
          return this.colorOutput;
        }
        setColorOutputEnabled(e) {
          this.colorOutput = e;
        }
        get useRange() {
          return this.luminanceRange !== null;
        }
        set useRange(e) {
          this.luminanceRange = null;
        }
        get luminanceRange() {
          return this.uniforms.range.value;
        }
        set luminanceRange(e) {
          (e === null ? delete this.defines.RANGE : (this.defines.RANGE = `1`),
            (this.uniforms.range.value = e),
            (this.needsUpdate = !0));
        }
        getLuminanceRange() {
          return this.luminanceRange;
        }
        setLuminanceRange(e) {
          this.luminanceRange = e;
        }
      }),
      (kt = class extends N {
        constructor({
          renderTarget: e,
          luminanceRange: t,
          colorOutput: n,
          resolutionScale: r = 1,
          width: i = R.AUTO_SIZE,
          height: a = R.AUTO_SIZE,
          resolutionX: o = i,
          resolutionY: s = a,
        } = {}) {
          (super(`LuminancePass`),
            (this.fullscreenMaterial = new Ot(n, t)),
            (this.needsSwap = !1),
            (this.renderTarget = e),
            this.renderTarget === void 0 &&
              ((this.renderTarget = new C(1, 1, { depthBuffer: !1 })),
              (this.renderTarget.texture.name = `LuminancePass.Target`)));
          let c = (this.resolution = new R(this, o, s, r));
          c.addEventListener(`change`, (e) =>
            this.setSize(c.baseWidth, c.baseHeight),
          );
        }
        get texture() {
          return this.renderTarget.texture;
        }
        getTexture() {
          return this.renderTarget.texture;
        }
        getResolution() {
          return this.resolution;
        }
        render(e, t, n, r, i) {
          let a = this.fullscreenMaterial;
          ((a.inputBuffer = t.texture),
            e.setRenderTarget(this.renderToScreen ? null : this.renderTarget),
            e.render(this.scene, this.camera));
        }
        setSize(e, t) {
          let n = this.resolution;
          (n.setBaseSize(e, t), this.renderTarget.setSize(n.width, n.height));
        }
        initialize(e, t, n) {
          n !== void 0 &&
            n !== 1009 &&
            ((this.renderTarget.texture.type = n),
            (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = `1`));
        }
      }),
      (At = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`),
      (jt = `uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}`),
      (Mt = class extends f {
        constructor() {
          super({
            name: `DownsamplingMaterial`,
            uniforms: { inputBuffer: new T(null), texelSize: new T(new x()) },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            fragmentShader: At,
            vertexShader: jt,
          });
        }
        set inputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        setSize(e, t) {
          this.uniforms.texelSize.value.set(1 / e, 1 / t);
        }
      }),
      (Nt = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`),
      (Pt = `uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}`),
      (Ft = class extends f {
        constructor() {
          super({
            name: `UpsamplingMaterial`,
            uniforms: {
              inputBuffer: new T(null),
              supportBuffer: new T(null),
              texelSize: new T(new x()),
              radius: new T(0.85),
            },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            fragmentShader: Nt,
            vertexShader: Pt,
          });
        }
        set inputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        set supportBuffer(e) {
          this.uniforms.supportBuffer.value = e;
        }
        get radius() {
          return this.uniforms.radius.value;
        }
        set radius(e) {
          this.uniforms.radius.value = e;
        }
        setSize(e, t) {
          this.uniforms.texelSize.value.set(1 / e, 1 / t);
        }
      }),
      (It = class extends N {
        constructor() {
          (super(`MipmapBlurPass`),
            (this.needsSwap = !1),
            (this.renderTarget = new C(1, 1, { depthBuffer: !1 })),
            (this.renderTarget.texture.name = `Upsampling.Mipmap0`),
            (this.downsamplingMipmaps = []),
            (this.upsamplingMipmaps = []),
            (this.downsamplingMaterial = new Mt()),
            (this.upsamplingMaterial = new Ft()),
            (this.resolution = new x()));
        }
        get texture() {
          return this.renderTarget.texture;
        }
        get levels() {
          return this.downsamplingMipmaps.length;
        }
        set levels(e) {
          if (this.levels !== e) {
            let t = this.renderTarget;
            (this.dispose(),
              (this.downsamplingMipmaps = []),
              (this.upsamplingMipmaps = []));
            for (let n = 0; n < e; ++n) {
              let e = t.clone();
              ((e.texture.name = `Downsampling.Mipmap` + n),
                this.downsamplingMipmaps.push(e));
            }
            this.upsamplingMipmaps.push(t);
            for (let n = 1, r = e - 1; n < r; ++n) {
              let e = t.clone();
              ((e.texture.name = `Upsampling.Mipmap` + n),
                this.upsamplingMipmaps.push(e));
            }
            this.setSize(this.resolution.x, this.resolution.y);
          }
        }
        get radius() {
          return this.upsamplingMaterial.radius;
        }
        set radius(e) {
          this.upsamplingMaterial.radius = e;
        }
        render(e, t, n, r, i) {
          let { scene: a, camera: o } = this,
            { downsamplingMaterial: s, upsamplingMaterial: c } = this,
            { downsamplingMipmaps: l, upsamplingMipmaps: u } = this,
            d = t;
          this.fullscreenMaterial = s;
          for (let t = 0, n = l.length; t < n; ++t) {
            let n = l[t];
            (s.setSize(d.width, d.height),
              (s.inputBuffer = d.texture),
              e.setRenderTarget(n),
              e.render(a, o),
              (d = n));
          }
          this.fullscreenMaterial = c;
          for (let t = u.length - 1; t >= 0; --t) {
            let n = u[t];
            (c.setSize(d.width, d.height),
              (c.inputBuffer = d.texture),
              (c.supportBuffer = l[t].texture),
              e.setRenderTarget(n),
              e.render(a, o),
              (d = n));
          }
        }
        setSize(e, t) {
          let n = this.resolution;
          n.set(e, t);
          let r = n.width,
            i = n.height;
          for (let e = 0, t = this.downsamplingMipmaps.length; e < t; ++e)
            ((r = Math.round(r * 0.5)),
              (i = Math.round(i * 0.5)),
              this.downsamplingMipmaps[e].setSize(r, i),
              e < this.upsamplingMipmaps.length &&
                this.upsamplingMipmaps[e].setSize(r, i));
        }
        initialize(e, t, n) {
          if (n !== void 0) {
            let t = this.downsamplingMipmaps.concat(this.upsamplingMipmaps);
            for (let e of t) e.texture.type = n;
            if (n !== 1009)
              ((this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = `1`),
                (this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = `1`));
            else if (e !== null && e.outputColorSpace === `srgb`)
              for (let e of t) e.texture.colorSpace = E;
          }
        }
        dispose() {
          super.dispose();
          for (let e of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))
            e.dispose();
        }
      }),
      (Lt = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`),
      (Rt = class extends B {
        constructor({
          blendFunction: e = z.SCREEN,
          luminanceThreshold: t = 1,
          luminanceSmoothing: n = 0.03,
          mipmapBlur: r = !0,
          intensity: i = 1,
          radius: a = 0.85,
          levels: o = 8,
          kernelSize: s = V.LARGE,
          resolutionScale: c = 0.5,
          width: l = R.AUTO_SIZE,
          height: u = R.AUTO_SIZE,
          resolutionX: d = l,
          resolutionY: f = u,
        } = {}) {
          (super(`BloomEffect`, Lt, {
            blendFunction: e,
            uniforms: new Map([
              [`map`, new T(null)],
              [`intensity`, new T(i)],
            ]),
          }),
            (this.renderTarget = new C(1, 1, { depthBuffer: !1 })),
            (this.renderTarget.texture.name = `Bloom.Target`),
            (this.blurPass = new Et({ kernelSize: s })),
            (this.luminancePass = new kt({ colorOutput: !0 })),
            (this.luminanceMaterial.threshold = t),
            (this.luminanceMaterial.smoothing = n),
            (this.mipmapBlurPass = new It()),
            (this.mipmapBlurPass.enabled = r),
            (this.mipmapBlurPass.radius = a),
            (this.mipmapBlurPass.levels = o),
            (this.uniforms.get(`map`).value = r
              ? this.mipmapBlurPass.texture
              : this.renderTarget.texture));
          let p = (this.resolution = new R(this, d, f, c));
          p.addEventListener(`change`, (e) =>
            this.setSize(p.baseWidth, p.baseHeight),
          );
        }
        get texture() {
          return this.mipmapBlurPass.enabled
            ? this.mipmapBlurPass.texture
            : this.renderTarget.texture;
        }
        getTexture() {
          return this.texture;
        }
        getResolution() {
          return this.resolution;
        }
        getBlurPass() {
          return this.blurPass;
        }
        getLuminancePass() {
          return this.luminancePass;
        }
        get luminanceMaterial() {
          return this.luminancePass.fullscreenMaterial;
        }
        getLuminanceMaterial() {
          return this.luminancePass.fullscreenMaterial;
        }
        get width() {
          return this.resolution.width;
        }
        set width(e) {
          this.resolution.preferredWidth = e;
        }
        get height() {
          return this.resolution.height;
        }
        set height(e) {
          this.resolution.preferredHeight = e;
        }
        get dithering() {
          return this.blurPass.dithering;
        }
        set dithering(e) {
          this.blurPass.dithering = e;
        }
        get kernelSize() {
          return this.blurPass.kernelSize;
        }
        set kernelSize(e) {
          this.blurPass.kernelSize = e;
        }
        get distinction() {
          return (console.warn(this.name, `distinction was removed`), 1);
        }
        set distinction(e) {
          console.warn(this.name, `distinction was removed`);
        }
        get intensity() {
          return this.uniforms.get(`intensity`).value;
        }
        set intensity(e) {
          this.uniforms.get(`intensity`).value = e;
        }
        getIntensity() {
          return this.intensity;
        }
        setIntensity(e) {
          this.intensity = e;
        }
        getResolutionScale() {
          return this.resolution.scale;
        }
        setResolutionScale(e) {
          this.resolution.scale = e;
        }
        update(e, t, n) {
          let r = this.renderTarget,
            i = this.luminancePass;
          i.enabled
            ? (i.render(e, t),
              this.mipmapBlurPass.enabled
                ? this.mipmapBlurPass.render(e, i.renderTarget)
                : this.blurPass.render(e, i.renderTarget, r))
            : this.mipmapBlurPass.enabled
              ? this.mipmapBlurPass.render(e, t)
              : this.blurPass.render(e, t, r);
        }
        setSize(e, t) {
          let n = this.resolution;
          (n.setBaseSize(e, t),
            this.renderTarget.setSize(n.width, n.height),
            this.blurPass.resolution.copy(n),
            this.luminancePass.setSize(e, t),
            this.mipmapBlurPass.setSize(e, t));
        }
        initialize(e, t, n) {
          (this.blurPass.initialize(e, t, n),
            this.luminancePass.initialize(e, t, n),
            this.mipmapBlurPass.initialize(e, t, n),
            n !== void 0 &&
              ((this.renderTarget.texture.type = n),
              e !== null &&
                e.outputColorSpace === `srgb` &&
                (this.renderTarget.texture.colorSpace = E)));
        }
      }),
      (zt = { RED: 0, GREEN: 1, BLUE: 2, ALPHA: 3 }),
      (Bt = {
        DISCARD: 0,
        MULTIPLY: 1,
        MULTIPLY_RGB_SET_ALPHA: 2,
        MULTIPLY_RGB: 3,
      }),
      (Vt = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if PASS == 1
uniform vec4 kernel64[32];
#else
uniform vec4 kernel16[8];
#endif
uniform lowp sampler2D cocBuffer;uniform vec2 texelSize;uniform float scale;varying vec2 vUv;void main(){
#ifdef FOREGROUND
vec2 cocNearFar=texture2D(cocBuffer,vUv).rg*scale;float coc=cocNearFar.x;
#else
float coc=texture2D(cocBuffer,vUv).g*scale;
#endif
if(coc==0.0){gl_FragColor=texture2D(inputBuffer,vUv);}else{
#ifdef FOREGROUND
vec2 step=texelSize*max(cocNearFar.x,cocNearFar.y);
#else
vec2 step=texelSize*coc;
#endif
#if PASS == 1
vec4 acc=vec4(0.0);for(int i=0;i<32;++i){vec4 kernel=kernel64[i];vec2 uv=step*kernel.xy+vUv;acc+=texture2D(inputBuffer,uv);uv=step*kernel.zw+vUv;acc+=texture2D(inputBuffer,uv);}gl_FragColor=acc/64.0;
#else
vec4 maxValue=texture2D(inputBuffer,vUv);for(int i=0;i<8;++i){vec4 kernel=kernel16[i];vec2 uv=step*kernel.xy+vUv;maxValue=max(texture2D(inputBuffer,uv),maxValue);uv=step*kernel.zw+vUv;maxValue=max(texture2D(inputBuffer,uv),maxValue);}gl_FragColor=maxValue;
#endif
}}`),
      (H = class extends f {
        constructor(e = !1, t = !1) {
          (super({
            name: `BokehMaterial`,
            defines: { PASS: e ? `2` : `1` },
            uniforms: {
              inputBuffer: new T(null),
              cocBuffer: new T(null),
              texelSize: new T(new x()),
              kernel64: new T(null),
              kernel16: new T(null),
              scale: new T(1),
            },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            fragmentShader: Vt,
            vertexShader: P,
          }),
            t && (this.defines.FOREGROUND = `1`),
            this.generateKernel());
        }
        set inputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        setInputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        set cocBuffer(e) {
          this.uniforms.cocBuffer.value = e;
        }
        setCoCBuffer(e) {
          this.uniforms.cocBuffer.value = e;
        }
        get scale() {
          return this.uniforms.scale.value;
        }
        set scale(e) {
          this.uniforms.scale.value = e;
        }
        getScale(e) {
          return this.scale;
        }
        setScale(e) {
          this.scale = e;
        }
        generateKernel() {
          let e = new Float64Array(128),
            t = new Float64Array(32),
            n = 0,
            r = 0;
          for (let i = 0, a = Math.sqrt(80); i < 80; ++i) {
            let o = i * 2.39996323,
              s = Math.sqrt(i) / a,
              c = s * Math.cos(o),
              l = s * Math.sin(o);
            i % 5 == 0
              ? ((t[r++] = c), (t[r++] = l))
              : ((e[n++] = c), (e[n++] = l));
          }
          ((this.uniforms.kernel64.value = e),
            (this.uniforms.kernel16.value = t));
        }
        setTexelSize(e, t) {
          this.uniforms.texelSize.value.set(e, t);
        }
        setSize(e, t) {
          this.uniforms.texelSize.value.set(1 / e, 1 / t);
        }
      }),
      (Ht = `#include <common>
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform mat4 projectionMatrix;uniform mat4 projectionMatrixInverse;uniform float cameraNear;uniform float cameraFar;uniform float focusDistance;uniform float focusRange;varying vec2 vUv;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}
#ifdef PERSPECTIVE_CAMERA
#define getViewZ(depth) perspectiveDepthToViewZ(depth, cameraNear, cameraFar)
#else
#define getViewZ(depth) orthographicDepthToViewZ(depth, cameraNear, cameraFar)
#endif
vec3 getViewPosition(const in vec2 screenPosition,const in float depth,const in float viewZ){vec4 clipPosition=vec4(vec3(screenPosition,depth)*2.0-1.0,1.0);float clipW=projectionMatrix[2][3]*viewZ+projectionMatrix[3][3];clipPosition*=clipW;return(projectionMatrixInverse*clipPosition).xyz;}vec3 getViewPosition(const in vec2 screenPosition,const in float depth){return getViewPosition(screenPosition,depth,getViewZ(depth));}
#define getDistance(viewPosition) length(viewPosition)
void main(){float depth=readDepth(vUv);vec3 viewPosition=getViewPosition(vUv,depth);float distance=getDistance(viewPosition);float signedDistance=distance-focusDistance;float magnitude=smoothstep(0.0,focusRange,abs(signedDistance));gl_FragColor.rg=magnitude*vec2(step(signedDistance,0.0),step(0.0,signedDistance));}`),
      (Ut = class extends f {
        constructor(e = null) {
          (super({
            name: `CircleOfConfusionMaterial`,
            defines: { DEPTH_PACKING: `0` },
            uniforms: {
              depthBuffer: new T(null),
              projectionMatrix: new T(null),
              projectionMatrixInverse: new T(null),
              cameraNear: new T(0.3),
              cameraFar: new T(1e3),
              focusDistance: new T(0),
              focusRange: new T(0),
            },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            fragmentShader: Ht,
            vertexShader: P,
          }),
            (this.uniforms.focalLength = this.uniforms.focusRange),
            e !== null && this.copyCameraSettings(e));
        }
        set depthBuffer(e) {
          this.uniforms.depthBuffer.value = e;
        }
        set depthPacking(e) {
          ((this.defines.DEPTH_PACKING = e.toFixed(0)),
            (this.needsUpdate = !0));
        }
        setDepthBuffer(e, t = w) {
          ((this.depthBuffer = e), (this.depthPacking = t));
        }
        get focusDistance() {
          return this.uniforms.focusDistance.value;
        }
        set focusDistance(e) {
          this.uniforms.focusDistance.value = e;
        }
        get worldFocusDistance() {
          return this.focusDistance;
        }
        set worldFocusDistance(e) {
          this.focusDistance = e;
        }
        getFocusDistance(e) {
          this.uniforms.focusDistance.value = e;
        }
        setFocusDistance(e) {
          this.uniforms.focusDistance.value = e;
        }
        get focalLength() {
          return this.focusRange;
        }
        set focalLength(e) {
          this.focusRange = e;
        }
        get focusRange() {
          return this.uniforms.focusRange.value;
        }
        set focusRange(e) {
          this.uniforms.focusRange.value = e;
        }
        get worldFocusRange() {
          return this.focusRange;
        }
        set worldFocusRange(e) {
          this.focusRange = e;
        }
        getFocalLength(e) {
          return this.focusRange;
        }
        setFocalLength(e) {
          this.focusRange = e;
        }
        adoptCameraSettings(e) {
          this.copyCameraSettings(e);
        }
        copyCameraSettings(e) {
          ((this.uniforms.projectionMatrix.value = e.projectionMatrix),
            (this.uniforms.projectionMatrixInverse.value =
              e.projectionMatrixInverse),
            (this.uniforms.cameraNear.value = e.near),
            (this.uniforms.cameraFar.value = e.far));
          let t = this.defines.PERSPECTIVE_CAMERA !== void 0;
          e instanceof y
            ? t ||
              ((this.defines.PERSPECTIVE_CAMERA = !0), (this.needsUpdate = !0))
            : t &&
              (delete this.defines.PERSPECTIVE_CAMERA, (this.needsUpdate = !0));
        }
      }),
      (Wt = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef MASK_PRECISION_HIGH
uniform mediump sampler2D maskTexture;
#else
uniform lowp sampler2D maskTexture;
#endif
#if MASK_FUNCTION != 0
uniform float strength;
#endif
varying vec2 vUv;void main(){
#if COLOR_CHANNEL == 0
float mask=texture2D(maskTexture,vUv).r;
#elif COLOR_CHANNEL == 1
float mask=texture2D(maskTexture,vUv).g;
#elif COLOR_CHANNEL == 2
float mask=texture2D(maskTexture,vUv).b;
#else
float mask=texture2D(maskTexture,vUv).a;
#endif
#if MASK_FUNCTION == 0
#ifdef INVERTED
mask=(mask>0.0)?0.0:1.0;
#else
mask=(mask>0.0)?1.0:0.0;
#endif
#else
mask=clamp(mask*strength,0.0,1.0);
#ifdef INVERTED
mask=1.0-mask;
#endif
#endif
#if MASK_FUNCTION == 3
vec4 texel=texture2D(inputBuffer,vUv);gl_FragColor=vec4(mask*texel.rgb,texel.a);
#elif MASK_FUNCTION == 2
gl_FragColor=vec4(mask*texture2D(inputBuffer,vUv).rgb,mask);
#else
gl_FragColor=mask*texture2D(inputBuffer,vUv);
#endif
}`),
      (Gt = class extends f {
        constructor(e = null) {
          (super({
            name: `MaskMaterial`,
            uniforms: {
              maskTexture: new T(e),
              inputBuffer: new T(null),
              strength: new T(1),
            },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            fragmentShader: Wt,
            vertexShader: P,
          }),
            (this.colorChannel = zt.RED),
            (this.maskFunction = Bt.DISCARD));
        }
        set inputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        setInputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        set maskTexture(e) {
          ((this.uniforms.maskTexture.value = e),
            delete this.defines.MASK_PRECISION_HIGH,
            e.type !== 1009 && (this.defines.MASK_PRECISION_HIGH = `1`),
            (this.needsUpdate = !0));
        }
        setMaskTexture(e) {
          this.maskTexture = e;
        }
        set colorChannel(e) {
          ((this.defines.COLOR_CHANNEL = e.toFixed(0)),
            (this.needsUpdate = !0));
        }
        setColorChannel(e) {
          this.colorChannel = e;
        }
        set maskFunction(e) {
          ((this.defines.MASK_FUNCTION = e.toFixed(0)),
            (this.needsUpdate = !0));
        }
        setMaskFunction(e) {
          this.maskFunction = e;
        }
        get inverted() {
          return this.defines.INVERTED !== void 0;
        }
        set inverted(e) {
          (this.inverted && !e
            ? delete this.defines.INVERTED
            : e && (this.defines.INVERTED = `1`),
            (this.needsUpdate = !0));
        }
        isInverted() {
          return this.inverted;
        }
        setInverted(e) {
          this.inverted = e;
        }
        get strength() {
          return this.uniforms.strength.value;
        }
        set strength(e) {
          this.uniforms.strength.value = e;
        }
        getStrength() {
          return this.strength;
        }
        setStrength(e) {
          this.strength = e;
        }
      }),
      (U = class extends N {
        constructor(e, t = `inputBuffer`) {
          (super(`ShaderPass`),
            (this.fullscreenMaterial = e),
            (this.input = t));
        }
        setInput(e) {
          this.input = e;
        }
        render(e, t, n, r, i) {
          let a = this.fullscreenMaterial.uniforms;
          (t !== null &&
            a !== void 0 &&
            a[this.input] !== void 0 &&
            (a[this.input].value = t.texture),
            e.setRenderTarget(this.renderToScreen ? null : n),
            e.render(this.scene, this.camera));
        }
        initialize(e, t, n) {
          n !== void 0 &&
            n !== 1009 &&
            (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = `1`);
        }
      }),
      (Kt = `#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D nearColorBuffer;uniform mediump sampler2D farColorBuffer;
#else
uniform lowp sampler2D nearColorBuffer;uniform lowp sampler2D farColorBuffer;
#endif
#if MASK_FUNCTION != 1 && MASK_FUNCTION != 2
uniform lowp sampler2D farCoCBuffer;
#endif
uniform lowp sampler2D nearCoCBuffer;uniform float scale;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec4 colorNear=texture2D(nearColorBuffer,uv);vec4 colorFar=texture2D(farColorBuffer,uv);
#if MASK_FUNCTION == 1 || MASK_FUNCTION == 2
vec2 cocNearFar=vec2(texture2D(nearCoCBuffer,uv).r,colorFar.a);cocNearFar.x=min(cocNearFar.x*scale,1.0);
#else
vec2 cocNearFar=vec2(texture2D(nearCoCBuffer,uv).r,texture2D(farCoCBuffer,uv).g);cocNearFar=min(cocNearFar*scale,1.0);colorFar.a*=cocNearFar.y;
#endif
vec4 result=inputColor*(1.0-cocNearFar.y)+colorFar;result=mix(result,colorNear,cocNearFar.x);outputColor=result;}`),
      (qt = new d()),
      (Jt = class extends B {
        constructor(
          e,
          {
            blendFunction: t,
            worldFocusDistance: n,
            worldFocusRange: r,
            focalLength: i,
            focusDistance: a = n || 3,
            focusRange: o = r || i || 2,
            bokehScale: s = 1,
            resolutionScale: c = 0.5,
            width: l,
            height: u,
            resolutionX: d = l || R.AUTO_SIZE,
            resolutionY: f = u || R.AUTO_SIZE,
          } = {},
        ) {
          (super(`DepthOfFieldEffect`, Kt, {
            blendFunction: t,
            attributes: F.DEPTH,
            uniforms: new Map([
              [`nearColorBuffer`, new T(null)],
              [`farColorBuffer`, new T(null)],
              [`nearCoCBuffer`, new T(null)],
              [`farCoCBuffer`, new T(null)],
              [`scale`, new T(1)],
            ]),
          }),
            (this.camera = e),
            (this.renderTarget = new C(1, 1, { depthBuffer: !1 })),
            (this.renderTarget.texture.name = `DoF.Intermediate`),
            (this.renderTargetMasked = this.renderTarget.clone()),
            (this.renderTargetMasked.texture.name = `DoF.Masked.Far`),
            (this.renderTargetNear = this.renderTarget.clone()),
            (this.renderTargetNear.texture.name = `DoF.Bokeh.Near`),
            (this.uniforms.get(`nearColorBuffer`).value =
              this.renderTargetNear.texture),
            (this.renderTargetFar = this.renderTarget.clone()),
            (this.renderTargetFar.texture.name = `DoF.Bokeh.Far`),
            (this.uniforms.get(`farColorBuffer`).value =
              this.renderTargetFar.texture),
            (this.renderTargetCoC = this.renderTarget.clone()),
            (this.renderTargetCoC.texture.name = `DoF.CoC`),
            (this.uniforms.get(`farCoCBuffer`).value =
              this.renderTargetCoC.texture),
            (this.renderTargetCoCBlurred = this.renderTargetCoC.clone()),
            (this.renderTargetCoCBlurred.texture.name = `DoF.CoC.Blurred`),
            (this.uniforms.get(`nearCoCBuffer`).value =
              this.renderTargetCoCBlurred.texture),
            (this.cocPass = new U(new Ut(e))));
          let p = this.cocMaterial;
          ((p.focusDistance = a),
            (p.focusRange = o),
            (this.blurPass = new Et({
              resolutionScale: c,
              resolutionX: d,
              resolutionY: f,
              kernelSize: V.MEDIUM,
            })),
            (this.maskPass = new U(new Gt(this.renderTargetCoC.texture))));
          let m = this.maskPass.fullscreenMaterial;
          ((m.colorChannel = zt.GREEN),
            (this.maskFunction = Bt.MULTIPLY_RGB),
            (this.bokehNearBasePass = new U(new H(!1, !0))),
            (this.bokehNearBasePass.fullscreenMaterial.cocBuffer =
              this.renderTargetCoCBlurred.texture),
            (this.bokehNearFillPass = new U(new H(!0, !0))),
            (this.bokehNearFillPass.fullscreenMaterial.cocBuffer =
              this.renderTargetCoCBlurred.texture),
            (this.bokehFarBasePass = new U(new H(!1, !1))),
            (this.bokehFarBasePass.fullscreenMaterial.cocBuffer =
              this.renderTargetCoC.texture),
            (this.bokehFarFillPass = new U(new H(!0, !1))),
            (this.bokehFarFillPass.fullscreenMaterial.cocBuffer =
              this.renderTargetCoC.texture),
            (this.target = null));
          let h = (this.resolution = new R(this, d, f, c));
          (h.addEventListener(`change`, (e) =>
            this.setSize(h.baseWidth, h.baseHeight),
          ),
            (this.bokehScale = s));
        }
        set mainCamera(e) {
          ((this.camera = e), this.cocMaterial.copyCameraSettings(e));
        }
        get cocTexture() {
          return this.renderTargetCoC.texture;
        }
        get maskFunction() {
          return this.maskPass.fullscreenMaterial.maskFunction;
        }
        set maskFunction(e) {
          this.maskFunction !== e &&
            (this.defines.set(`MASK_FUNCTION`, e.toFixed(0)),
            (this.maskPass.fullscreenMaterial.maskFunction = e),
            this.setChanged());
        }
        get cocMaterial() {
          return this.cocPass.fullscreenMaterial;
        }
        get circleOfConfusionMaterial() {
          return this.cocMaterial;
        }
        getCircleOfConfusionMaterial() {
          return this.cocMaterial;
        }
        getBlurPass() {
          return this.blurPass;
        }
        getResolution() {
          return this.resolution;
        }
        get bokehScale() {
          return this.uniforms.get(`scale`).value;
        }
        set bokehScale(e) {
          ((this.bokehNearBasePass.fullscreenMaterial.scale = e),
            (this.bokehNearFillPass.fullscreenMaterial.scale = e),
            (this.bokehFarBasePass.fullscreenMaterial.scale = e),
            (this.bokehFarFillPass.fullscreenMaterial.scale = e),
            (this.maskPass.fullscreenMaterial.strength = e),
            (this.uniforms.get(`scale`).value = e));
        }
        getBokehScale() {
          return this.bokehScale;
        }
        setBokehScale(e) {
          this.bokehScale = e;
        }
        getTarget() {
          return this.target;
        }
        setTarget(e) {
          this.target = e;
        }
        calculateFocusDistance(e) {
          return this.camera.getWorldPosition(qt).distanceTo(e);
        }
        setDepthTexture(e, t = w) {
          ((this.cocMaterial.depthBuffer = e),
            (this.cocMaterial.depthPacking = t));
        }
        update(e, t, n) {
          let r = this.renderTarget,
            i = this.renderTargetCoC,
            a = this.renderTargetCoCBlurred,
            o = this.renderTargetMasked;
          if (this.target !== null) {
            let e = this.calculateFocusDistance(this.target);
            this.cocMaterial.focusDistance = e;
          }
          (this.cocPass.render(e, null, i),
            this.blurPass.render(e, i, a),
            this.maskPass.render(e, t, o),
            this.bokehFarBasePass.render(e, o, r),
            this.bokehFarFillPass.render(e, r, this.renderTargetFar),
            this.bokehNearBasePass.render(e, t, r),
            this.bokehNearFillPass.render(e, r, this.renderTargetNear));
        }
        setSize(e, t) {
          let n = this.resolution;
          n.setBaseSize(e, t);
          let r = n.width,
            i = n.height;
          (this.cocPass.setSize(e, t),
            this.blurPass.setSize(e, t),
            this.maskPass.setSize(e, t),
            this.renderTargetFar.setSize(e, t),
            this.renderTargetCoC.setSize(e, t),
            this.renderTargetMasked.setSize(e, t),
            this.renderTarget.setSize(r, i),
            this.renderTargetNear.setSize(r, i),
            this.renderTargetCoCBlurred.setSize(r, i),
            this.bokehNearBasePass.fullscreenMaterial.setSize(e, t),
            this.bokehNearFillPass.fullscreenMaterial.setSize(e, t),
            this.bokehFarBasePass.fullscreenMaterial.setSize(e, t),
            this.bokehFarFillPass.fullscreenMaterial.setSize(e, t));
        }
        initialize(e, t, n) {
          (this.cocPass.initialize(e, t, n),
            this.maskPass.initialize(e, t, n),
            this.bokehNearBasePass.initialize(e, t, n),
            this.bokehNearFillPass.initialize(e, t, n),
            this.bokehFarBasePass.initialize(e, t, n),
            this.bokehFarFillPass.initialize(e, t, n),
            this.blurPass.initialize(e, t, g),
            e.capabilities.logarithmicDepthBuffer &&
              (this.cocPass.fullscreenMaterial.defines.LOG_DEPTH = `1`),
            n !== void 0 &&
              ((this.renderTarget.texture.type = n),
              (this.renderTargetNear.texture.type = n),
              (this.renderTargetFar.texture.type = n),
              (this.renderTargetMasked.texture.type = n),
              e !== null &&
                e.outputColorSpace === `srgb` &&
                ((this.renderTarget.texture.colorSpace = E),
                (this.renderTargetNear.texture.colorSpace = E),
                (this.renderTargetFar.texture.colorSpace = E),
                (this.renderTargetMasked.texture.colorSpace = E))));
        }
      }),
      (Yt = class extends N {
        constructor(e, t, n = null) {
          (super(`RenderPass`, e, t),
            (this.needsSwap = !1),
            (this.needsDepthBlit = !0),
            (this.clearPass = new dt()),
            (this.overrideMaterialManager = n === null ? null : new yt(n)),
            (this.ignoreBackground = !1),
            (this.skipShadowMapUpdate = !1),
            (this.selection = null));
        }
        set mainScene(e) {
          this.scene = e;
        }
        set mainCamera(e) {
          this.camera = e;
        }
        get renderToScreen() {
          return super.renderToScreen;
        }
        set renderToScreen(e) {
          ((super.renderToScreen = e), (this.clearPass.renderToScreen = e));
        }
        get overrideMaterial() {
          let e = this.overrideMaterialManager;
          return e === null ? null : e.material;
        }
        set overrideMaterial(e) {
          let t = this.overrideMaterialManager;
          e === null
            ? t !== null && (t.dispose(), (this.overrideMaterialManager = null))
            : t === null
              ? (this.overrideMaterialManager = new yt(e))
              : t.setMaterial(e);
        }
        getOverrideMaterial() {
          return this.overrideMaterial;
        }
        setOverrideMaterial(e) {
          this.overrideMaterial = e;
        }
        get clear() {
          return this.clearPass.enabled;
        }
        set clear(e) {
          this.clearPass.enabled = e;
        }
        getSelection() {
          return this.selection;
        }
        setSelection(e) {
          this.selection = e;
        }
        isBackgroundDisabled() {
          return this.ignoreBackground;
        }
        setBackgroundDisabled(e) {
          this.ignoreBackground = e;
        }
        isShadowMapDisabled() {
          return this.skipShadowMapUpdate;
        }
        setShadowMapDisabled(e) {
          this.skipShadowMapUpdate = e;
        }
        getClearPass() {
          return this.clearPass;
        }
        render(e, t, n, r, i) {
          let a = this.scene,
            o = this.camera,
            s = this.selection,
            c = o.layers.mask,
            l = a.background,
            u = e.shadowMap.autoUpdate,
            d = this.renderToScreen ? null : t;
          (s !== null && o.layers.set(s.getLayer()),
            this.skipShadowMapUpdate && (e.shadowMap.autoUpdate = !1),
            (this.ignoreBackground ||
              this.clearPass.overrideClearColor !== null) &&
              (a.background = null),
            this.clearPass.enabled && this.clearPass.render(e, t),
            e.setRenderTarget(d),
            this.overrideMaterialManager === null
              ? e.render(a, o)
              : this.overrideMaterialManager.render(e, a, o),
            (o.layers.mask = c),
            (a.background = l),
            (e.shadowMap.autoUpdate = u));
        }
      }),
      Math.PI * 0.5,
      (Xt = `#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
#ifdef DOWNSAMPLE_NORMALS
uniform lowp sampler2D normalBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}int findBestDepth(const in float samples[4]){float c=(samples[0]+samples[1]+samples[2]+samples[3])*0.25;float distances[4];distances[0]=abs(c-samples[0]);distances[1]=abs(c-samples[1]);distances[2]=abs(c-samples[2]);distances[3]=abs(c-samples[3]);float maxDistance=max(max(distances[0],distances[1]),max(distances[2],distances[3]));int remaining[3];int rejected[3];int i,j,k;for(i=0,j=0,k=0;i<4;++i){if(distances[i]<maxDistance){remaining[j++]=i;}else{rejected[k++]=i;}}for(;j<3;++j){remaining[j]=rejected[--k];}vec3 s=vec3(samples[remaining[0]],samples[remaining[1]],samples[remaining[2]]);c=(s.x+s.y+s.z)/3.0;distances[0]=abs(c-s.x);distances[1]=abs(c-s.y);distances[2]=abs(c-s.z);float minDistance=min(distances[0],min(distances[1],distances[2]));for(i=0;i<3;++i){if(distances[i]==minDistance){break;}}return remaining[i];}void main(){float d[4];d[0]=readDepth(vUv0);d[1]=readDepth(vUv1);d[2]=readDepth(vUv2);d[3]=readDepth(vUv3);int index=findBestDepth(d);
#ifdef DOWNSAMPLE_NORMALS
vec3 n[4];n[0]=texture2D(normalBuffer,vUv0).rgb;n[1]=texture2D(normalBuffer,vUv1).rgb;n[2]=texture2D(normalBuffer,vUv2).rgb;n[3]=texture2D(normalBuffer,vUv3).rgb;
#else
vec3 n[4];n[0]=vec3(0.0);n[1]=vec3(0.0);n[2]=vec3(0.0);n[3]=vec3(0.0);
#endif
gl_FragColor=vec4(n[index],d[index]);}`),
      (Zt = `uniform vec2 texelSize;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vUv0=uv;vUv1=vec2(uv.x,uv.y+texelSize.y);vUv2=vec2(uv.x+texelSize.x,uv.y);vUv3=uv+texelSize;gl_Position=vec4(position.xy,1.0,1.0);}`),
      (Qt = class extends f {
        constructor() {
          super({
            name: `DepthDownsamplingMaterial`,
            defines: { DEPTH_PACKING: `0` },
            uniforms: {
              depthBuffer: new T(null),
              normalBuffer: new T(null),
              texelSize: new T(new x()),
            },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            fragmentShader: Xt,
            vertexShader: Zt,
          });
        }
        set depthBuffer(e) {
          this.uniforms.depthBuffer.value = e;
        }
        set depthPacking(e) {
          ((this.defines.DEPTH_PACKING = e.toFixed(0)),
            (this.needsUpdate = !0));
        }
        setDepthBuffer(e, t = w) {
          ((this.depthBuffer = e), (this.depthPacking = t));
        }
        set normalBuffer(e) {
          ((this.uniforms.normalBuffer.value = e),
            e === null
              ? delete this.defines.DOWNSAMPLE_NORMALS
              : (this.defines.DOWNSAMPLE_NORMALS = `1`),
            (this.needsUpdate = !0));
        }
        setNormalBuffer(e) {
          this.normalBuffer = e;
        }
        setTexelSize(e, t) {
          this.uniforms.texelSize.value.set(e, t);
        }
        setSize(e, t) {
          this.uniforms.texelSize.value.set(1 / e, 1 / t);
        }
      }),
      ($t = class extends N {
        constructor({
          normalBuffer: e = null,
          resolutionScale: t = 0.5,
          width: n = R.AUTO_SIZE,
          height: r = R.AUTO_SIZE,
          resolutionX: i = n,
          resolutionY: a = r,
        } = {}) {
          super(`DepthDownsamplingPass`);
          let o = new Qt();
          ((o.normalBuffer = e),
            (this.fullscreenMaterial = o),
            (this.needsDepthTexture = !0),
            (this.needsSwap = !1),
            (this.renderTarget = new C(1, 1, {
              minFilter: ce,
              magFilter: ce,
              depthBuffer: !1,
              type: _,
            })),
            (this.renderTarget.texture.name = `DepthDownsamplingPass.Target`),
            (this.renderTarget.texture.generateMipmaps = !1));
          let s = (this.resolution = new R(this, i, a, t));
          s.addEventListener(`change`, (e) =>
            this.setSize(s.baseWidth, s.baseHeight),
          );
        }
        get texture() {
          return this.renderTarget.texture;
        }
        getTexture() {
          return this.renderTarget.texture;
        }
        getResolution() {
          return this.resolution;
        }
        setDepthTexture(e, t = w) {
          ((this.fullscreenMaterial.depthBuffer = e),
            (this.fullscreenMaterial.depthPacking = t));
        }
        render(e, t, n, r, i) {
          (e.setRenderTarget(this.renderToScreen ? null : this.renderTarget),
            e.render(this.scene, this.camera));
        }
        setSize(e, t) {
          let n = this.resolution;
          (n.setBaseSize(e, t),
            this.renderTarget.setSize(n.width, n.height),
            this.fullscreenMaterial.setSize(e, t));
        }
        initialize(e, t, n) {
          let r = e.getContext();
          if (
            !(
              r.getExtension(`EXT_color_buffer_float`) ||
              r.getExtension(`EXT_color_buffer_half_float`)
            )
          )
            throw Error(`Rendering to float texture is not supported.`);
        }
      }),
      (en = `#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`),
      (tn = `uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}`),
      (nn = class extends f {
        constructor(e, t, n, r, i = !1) {
          (super({
            name: `EffectMaterial`,
            defines: {
              THREE_REVISION: `179`.replace(/\D+/g, ``),
              DEPTH_PACKING: `0`,
              ENCODE_OUTPUT: `1`,
            },
            uniforms: {
              inputBuffer: new T(null),
              depthBuffer: new T(null),
              resolution: new T(new x()),
              texelSize: new T(new x()),
              cameraNear: new T(0.3),
              cameraFar: new T(1e3),
              aspect: new T(1),
              time: new T(0),
            },
            blending: 0,
            toneMapped: !1,
            depthWrite: !1,
            depthTest: !1,
            dithering: i,
          }),
            e && this.setShaderParts(e),
            t && this.setDefines(t),
            n && this.setUniforms(n),
            this.copyCameraSettings(r));
        }
        set inputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        setInputBuffer(e) {
          this.uniforms.inputBuffer.value = e;
        }
        get depthBuffer() {
          return this.uniforms.depthBuffer.value;
        }
        set depthBuffer(e) {
          this.uniforms.depthBuffer.value = e;
        }
        get depthPacking() {
          return Number(this.defines.DEPTH_PACKING);
        }
        set depthPacking(e) {
          ((this.defines.DEPTH_PACKING = e.toFixed(0)),
            (this.needsUpdate = !0));
        }
        setDepthBuffer(e, t = w) {
          ((this.depthBuffer = e), (this.depthPacking = t));
        }
        setShaderData(e) {
          (this.setShaderParts(e.shaderParts),
            this.setDefines(e.defines),
            this.setUniforms(e.uniforms),
            this.setExtensions(e.extensions));
        }
        setShaderParts(e) {
          return (
            (this.fragmentShader = en
              .replace(I.FRAGMENT_HEAD, e.get(I.FRAGMENT_HEAD) || ``)
              .replace(I.FRAGMENT_MAIN_UV, e.get(I.FRAGMENT_MAIN_UV) || ``)
              .replace(
                I.FRAGMENT_MAIN_IMAGE,
                e.get(I.FRAGMENT_MAIN_IMAGE) || ``,
              )),
            (this.vertexShader = tn
              .replace(I.VERTEX_HEAD, e.get(I.VERTEX_HEAD) || ``)
              .replace(
                I.VERTEX_MAIN_SUPPORT,
                e.get(I.VERTEX_MAIN_SUPPORT) || ``,
              )),
            (this.needsUpdate = !0),
            this
          );
        }
        setDefines(e) {
          for (let t of e.entries()) this.defines[t[0]] = t[1];
          return ((this.needsUpdate = !0), this);
        }
        setUniforms(e) {
          for (let t of e.entries()) this.uniforms[t[0]] = t[1];
          return this;
        }
        setExtensions(e) {
          this.extensions = {};
          for (let t of e) this.extensions[t] = !0;
          return this;
        }
        get encodeOutput() {
          return this.defines.ENCODE_OUTPUT !== void 0;
        }
        set encodeOutput(e) {
          this.encodeOutput !== e &&
            (e
              ? (this.defines.ENCODE_OUTPUT = `1`)
              : delete this.defines.ENCODE_OUTPUT,
            (this.needsUpdate = !0));
        }
        isOutputEncodingEnabled(e) {
          return this.encodeOutput;
        }
        setOutputEncodingEnabled(e) {
          this.encodeOutput = e;
        }
        get time() {
          return this.uniforms.time.value;
        }
        set time(e) {
          this.uniforms.time.value = e;
        }
        setDeltaTime(e) {
          this.uniforms.time.value += e;
        }
        adoptCameraSettings(e) {
          this.copyCameraSettings(e);
        }
        copyCameraSettings(e) {
          e &&
            ((this.uniforms.cameraNear.value = e.near),
            (this.uniforms.cameraFar.value = e.far),
            e instanceof y
              ? (this.defines.PERSPECTIVE_CAMERA = `1`)
              : delete this.defines.PERSPECTIVE_CAMERA,
            (this.needsUpdate = !0));
        }
        setSize(e, t) {
          let n = this.uniforms;
          (n.resolution.value.set(e, t),
            n.texelSize.value.set(1 / e, 1 / t),
            (n.aspect.value = e / t));
        }
        static get Section() {
          return I;
        }
      }),
      Number(`179`.replace(/\D+/g, ``)),
      (W = 255 / 256),
      new Float32Array([W / 256 ** 3, W / 256 ** 2, W / 256, W]),
      new Float32Array([W, W / 256, W / 256 ** 2, 1 / 256 ** 3]),
      (rn = class extends N {
        constructor(e, ...t) {
          (super(`EffectPass`),
            (this.fullscreenMaterial = new nn(null, null, null, e)),
            (this.listener = (e) => this.handleEvent(e)),
            (this.effects = []),
            this.setEffects(t),
            (this.skipRendering = !1),
            (this.minTime = 1),
            (this.maxTime = 1 / 0),
            (this.timeScale = 1));
        }
        set mainScene(e) {
          for (let t of this.effects) t.mainScene = e;
        }
        set mainCamera(e) {
          this.fullscreenMaterial.copyCameraSettings(e);
          for (let t of this.effects) t.mainCamera = e;
        }
        get encodeOutput() {
          return this.fullscreenMaterial.encodeOutput;
        }
        set encodeOutput(e) {
          this.fullscreenMaterial.encodeOutput = e;
        }
        get dithering() {
          return this.fullscreenMaterial.dithering;
        }
        set dithering(e) {
          let t = this.fullscreenMaterial;
          ((t.dithering = e), (t.needsUpdate = !0));
        }
        setEffects(e) {
          for (let e of this.effects)
            e.removeEventListener(`change`, this.listener);
          this.effects = e.sort((e, t) => t.attributes - e.attributes);
          for (let e of this.effects)
            e.addEventListener(`change`, this.listener);
        }
        updateMaterial() {
          let e = new _t(),
            t = 0;
          for (let n of this.effects)
            if (n.blendMode.blendFunction === z.DST)
              e.attributes |= n.getAttributes() & F.DEPTH;
            else if ((e.attributes & n.getAttributes() & F.CONVOLUTION) !== 0)
              throw Error(`Convolution effects cannot be merged (${n.name})`);
            else rt(`e` + t++, n, e);
          let n = e.shaderParts.get(I.FRAGMENT_HEAD),
            r = e.shaderParts.get(I.FRAGMENT_MAIN_IMAGE),
            i = e.shaderParts.get(I.FRAGMENT_MAIN_UV),
            a = /\bblend\b/g;
          for (let t of e.blendModes.values())
            n +=
              t.getShaderCode().replace(a, `blend${t.blendFunction}`) +
              `
`;
          ((e.attributes & F.DEPTH) === 0
            ? (this.needsDepthTexture = !1)
            : (e.readDepth &&
                (r =
                  `float depth = readDepth(UV);

	` + r),
              (this.needsDepthTexture = this.getDepthTexture() === null)),
            e.colorSpace === `srgb` &&
              (r += `color0 = sRGBToLinear(color0);
	`),
            e.uvTransformation
              ? ((i =
                  `vec2 transformedUv = vUv;
` + i),
                e.defines.set(`UV`, `transformedUv`))
              : e.defines.set(`UV`, `vUv`),
            e.shaderParts.set(I.FRAGMENT_HEAD, n),
            e.shaderParts.set(I.FRAGMENT_MAIN_IMAGE, r),
            e.shaderParts.set(I.FRAGMENT_MAIN_UV, i));
          for (let [t, n] of e.shaderParts)
            n !== null &&
              e.shaderParts.set(
                t,
                n.trim().replace(
                  /^#/,
                  `
#`,
                ),
              );
          ((this.skipRendering = t === 0),
            (this.needsSwap = !this.skipRendering),
            this.fullscreenMaterial.setShaderData(e));
        }
        recompile() {
          this.updateMaterial();
        }
        getDepthTexture() {
          return this.fullscreenMaterial.depthBuffer;
        }
        setDepthTexture(e, t = w) {
          ((this.fullscreenMaterial.depthBuffer = e),
            (this.fullscreenMaterial.depthPacking = t));
          for (let n of this.effects) n.setDepthTexture(e, t);
        }
        render(e, t, n, r, i) {
          for (let n of this.effects) n.update(e, t, r);
          if (!this.skipRendering || this.renderToScreen) {
            let i = this.fullscreenMaterial;
            ((i.inputBuffer = t.texture),
              (i.time += r * this.timeScale),
              e.setRenderTarget(this.renderToScreen ? null : n),
              e.render(this.scene, this.camera));
          }
        }
        setSize(e, t) {
          this.fullscreenMaterial.setSize(e, t);
          for (let n of this.effects) n.setSize(e, t);
        }
        initialize(e, t, n) {
          this.renderer = e;
          for (let r of this.effects) r.initialize(e, t, n);
          (this.updateMaterial(),
            n !== void 0 &&
              n !== 1009 &&
              (this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH = `1`));
        }
        dispose() {
          super.dispose();
          for (let e of this.effects)
            (e.removeEventListener(`change`, this.listener), e.dispose());
        }
        handleEvent(e) {
          e.type === `change` && this.recompile();
        }
      }),
      (an = class extends N {
        constructor(
          e,
          t,
          {
            renderTarget: n,
            resolutionScale: r = 1,
            width: i = R.AUTO_SIZE,
            height: a = R.AUTO_SIZE,
            resolutionX: o = i,
            resolutionY: s = a,
          } = {},
        ) {
          (super(`NormalPass`),
            (this.needsSwap = !1),
            (this.renderPass = new Yt(e, t, new ie())));
          let c = this.renderPass;
          ((c.ignoreBackground = !0), (c.skipShadowMapUpdate = !0));
          let l = c.getClearPass();
          ((l.overrideClearColor = new u(7829503)),
            (l.overrideClearAlpha = 1),
            (this.renderTarget = n),
            this.renderTarget === void 0 &&
              ((this.renderTarget = new C(1, 1, {
                minFilter: ce,
                magFilter: ce,
              })),
              (this.renderTarget.texture.name = `NormalPass.Target`)));
          let d = (this.resolution = new R(this, o, s, r));
          d.addEventListener(`change`, (e) =>
            this.setSize(d.baseWidth, d.baseHeight),
          );
        }
        set mainScene(e) {
          this.renderPass.mainScene = e;
        }
        set mainCamera(e) {
          this.renderPass.mainCamera = e;
        }
        get texture() {
          return this.renderTarget.texture;
        }
        getTexture() {
          return this.renderTarget.texture;
        }
        getResolution() {
          return this.resolution;
        }
        getResolutionScale() {
          return this.resolution.scale;
        }
        setResolutionScale(e) {
          this.resolution.scale = e;
        }
        render(e, t, n, r, i) {
          let a = this.renderToScreen ? null : this.renderTarget;
          this.renderPass.render(e, a, a);
        }
        setSize(e, t) {
          let n = this.resolution;
          (n.setBaseSize(e, t), this.renderTarget.setSize(n.width, n.height));
        }
      }),
      new Float32Array([0, 0, 0]),
      new Float32Array([1, 0, 0]),
      new Float32Array([1, 1, 0]),
      new Float32Array([1, 1, 1]),
      new Float32Array([0, 0, 0]),
      new Float32Array([1, 0, 0]),
      new Float32Array([1, 0, 1]),
      new Float32Array([1, 1, 1]),
      new Float32Array([0, 0, 0]),
      new Float32Array([0, 0, 1]),
      new Float32Array([1, 0, 1]),
      new Float32Array([1, 1, 1]),
      new Float32Array([0, 0, 0]),
      new Float32Array([0, 1, 0]),
      new Float32Array([1, 1, 0]),
      new Float32Array([1, 1, 1]),
      new Float32Array([0, 0, 0]),
      new Float32Array([0, 1, 0]),
      new Float32Array([0, 1, 1]),
      new Float32Array([1, 1, 1]),
      new Float32Array([0, 0, 0]),
      new Float32Array([0, 0, 1]),
      new Float32Array([0, 1, 1]),
      new Float32Array([1, 1, 1]),
      new Float32Array([0, -0.25, 0.25, -0.125, 0.125, -0.375, 0.375]),
      new Float32Array([0, 0]),
      new Float32Array([0.25, -0.25]),
      new Float32Array([-0.25, 0.25]),
      new Float32Array([0.125, -0.125]),
      new Float32Array([-0.125, 0.125]),
      new Uint8Array([0, 0]),
      new Uint8Array([3, 0]),
      new Uint8Array([0, 3]),
      new Uint8Array([3, 3]),
      new Uint8Array([1, 0]),
      new Uint8Array([4, 0]),
      new Uint8Array([1, 3]),
      new Uint8Array([4, 3]),
      new Uint8Array([0, 1]),
      new Uint8Array([3, 1]),
      new Uint8Array([0, 4]),
      new Uint8Array([3, 4]),
      new Uint8Array([1, 1]),
      new Uint8Array([4, 1]),
      new Uint8Array([1, 4]),
      new Uint8Array([4, 4]),
      new Uint8Array([0, 0]),
      new Uint8Array([1, 0]),
      new Uint8Array([0, 2]),
      new Uint8Array([1, 2]),
      new Uint8Array([2, 0]),
      new Uint8Array([3, 0]),
      new Uint8Array([2, 2]),
      new Uint8Array([3, 2]),
      new Uint8Array([0, 1]),
      new Uint8Array([1, 1]),
      new Uint8Array([0, 3]),
      new Uint8Array([1, 3]),
      new Uint8Array([2, 1]),
      new Uint8Array([3, 1]),
      new Uint8Array([2, 3]),
      new Uint8Array([3, 3]),
      M(0, 0, 0, 0),
      new Float32Array([0, 0, 0, 0]),
      M(0, 0, 0, 1),
      new Float32Array([0, 0, 0, 1]),
      M(0, 0, 1, 0),
      new Float32Array([0, 0, 1, 0]),
      M(0, 0, 1, 1),
      new Float32Array([0, 0, 1, 1]),
      M(0, 1, 0, 0),
      new Float32Array([0, 1, 0, 0]),
      M(0, 1, 0, 1),
      new Float32Array([0, 1, 0, 1]),
      M(0, 1, 1, 0),
      new Float32Array([0, 1, 1, 0]),
      M(0, 1, 1, 1),
      new Float32Array([0, 1, 1, 1]),
      M(1, 0, 0, 0),
      new Float32Array([1, 0, 0, 0]),
      M(1, 0, 0, 1),
      new Float32Array([1, 0, 0, 1]),
      M(1, 0, 1, 0),
      new Float32Array([1, 0, 1, 0]),
      M(1, 0, 1, 1),
      new Float32Array([1, 0, 1, 1]),
      M(1, 1, 0, 0),
      new Float32Array([1, 1, 0, 0]),
      M(1, 1, 0, 1),
      new Float32Array([1, 1, 0, 1]),
      M(1, 1, 1, 0),
      new Float32Array([1, 1, 1, 0]),
      M(1, 1, 1, 1),
      new Float32Array([1, 1, 1, 1]));
  }))();
}
function G(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function K() {
  return (K = e(() => {
    (de(), new x(), new x());
  }))();
}
function q() {
  return (q = e(() => {
    K();
  }))();
}
function sn() {
  return (sn = e(() => {
    (K(), q());
  }))();
}
function cn(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function ln(e) {
  if (typeof e == `number`) e = Math.abs(e);
  else if (typeof e == `string`) {
    var t = e;
    e = 0;
    for (var n = 0; n < t.length; n++)
      e = (e + (n + 1) * (t.charCodeAt(n) % 96)) % 2147483647;
  }
  return (e === 0 && (e = 311), e);
}
function un(e) {
  var t = ln(e);
  return function () {
    var e = (t * 48271) % 2147483647;
    return ((t = e), e / 2147483647);
  };
}
var J, dn, fn, pn, mn, hn, gn;
function _n() {
  return (_n = e(() => {
    (q(),
      (J = function e(t, n, r) {
        var i = this;
        (cn(this, e),
          G(this, `dot2`, function (e, t) {
            return i.x * e + i.y * t;
          }),
          G(this, `dot3`, function (e, t, n) {
            return i.x * e + i.y * t + i.z * n;
          }),
          (this.x = t),
          (this.y = n),
          (this.z = r));
      }),
      (dn = [
        new J(1, 1, 0),
        new J(-1, 1, 0),
        new J(1, -1, 0),
        new J(-1, -1, 0),
        new J(1, 0, 1),
        new J(-1, 0, 1),
        new J(1, 0, -1),
        new J(-1, 0, -1),
        new J(0, 1, 1),
        new J(0, -1, 1),
        new J(0, 1, -1),
        new J(0, -1, -1),
      ]),
      (fn = [
        151, 160, 137, 91, 90, 15, 131, 13, 201, 95, 96, 53, 194, 233, 7, 225,
        140, 36, 103, 30, 69, 142, 8, 99, 37, 240, 21, 10, 23, 190, 6, 148, 247,
        120, 234, 75, 0, 26, 197, 62, 94, 252, 219, 203, 117, 35, 11, 32, 57,
        177, 33, 88, 237, 149, 56, 87, 174, 20, 125, 136, 171, 168, 68, 175, 74,
        165, 71, 134, 139, 48, 27, 166, 77, 146, 158, 231, 83, 111, 229, 122,
        60, 211, 133, 230, 220, 105, 92, 41, 55, 46, 245, 40, 244, 102, 143, 54,
        65, 25, 63, 161, 1, 216, 80, 73, 209, 76, 132, 187, 208, 89, 18, 169,
        200, 196, 135, 130, 116, 188, 159, 86, 164, 100, 109, 198, 173, 186, 3,
        64, 52, 217, 226, 250, 124, 123, 5, 202, 38, 147, 118, 126, 255, 82, 85,
        212, 207, 206, 59, 227, 47, 16, 58, 17, 182, 189, 28, 42, 223, 183, 170,
        213, 119, 248, 152, 2, 44, 154, 163, 70, 221, 153, 101, 155, 167, 43,
        172, 9, 129, 22, 39, 253, 19, 98, 108, 110, 79, 113, 224, 232, 178, 185,
        112, 104, 218, 246, 97, 228, 251, 34, 242, 193, 238, 210, 144, 12, 191,
        179, 162, 241, 81, 51, 145, 235, 249, 14, 239, 107, 49, 192, 214, 31,
        181, 199, 106, 157, 184, 84, 204, 176, 115, 121, 50, 45, 127, 4, 150,
        254, 138, 236, 205, 93, 222, 114, 67, 29, 24, 72, 243, 141, 128, 195,
        78, 66, 215, 61, 156, 180,
      ]),
      (pn = Array(512)),
      (mn = Array(512)),
      (hn = function (e) {
        (e > 0 && e < 1 && (e *= 65536),
          (e = Math.floor(e)),
          e < 256 && (e |= e << 8));
        for (var t = 0; t < 256; t++) {
          var n = t & 1 ? fn[t] ^ (e & 255) : fn[t] ^ ((e >> 8) & 255);
          ((pn[t] = pn[t + 256] = n), (mn[t] = mn[t + 256] = dn[n % 12]));
        }
      }),
      hn(0),
      0.5 * (Math.sqrt(3) - 1),
      (3 - Math.sqrt(3)) / 6,
      Math.PI * 2,
      (gn = function e(t) {
        var n = this;
        (cn(this, e),
          G(this, `seed`, 0),
          G(this, `init`, function (e) {
            ((n.seed = e), (n.value = un(e)));
          }),
          G(this, `value`, un(this.seed)),
          this.init(t));
      }),
      new gn(Math.random()));
  }))();
}
function vn() {
  return (vn = e(() => {
    (K(), q());
  }))();
}
function yn() {
  return (yn = e(() => {
    (sn(), _n(), vn(), q(), K());
  }))();
}
var Y, X, bn, xn, Sn, Cn, wn, Tn, En, Dn;
function On() {
  return (On = e(() => {
    ((Y = o()),
      (X = t(a(), 1)),
      de(),
      ke(),
      on(),
      yn(),
      (bn = (0, X.createContext)(null)),
      (xn = (e) => (e.getAttributes() & 2) == 2),
      (Sn = (0, X.memo)(
        (0, X.forwardRef)(
          (
            {
              children: e,
              camera: t,
              scene: n,
              resolutionScale: r,
              enabled: i = !0,
              renderPriority: a = 1,
              autoClear: o = !0,
              depthBuffer: s,
              enableNormalPass: c,
              stencilBuffer: l,
              multisampling: u = 8,
              frameBufferType: d = ee,
            },
            f,
          ) => {
            let { gl: p, scene: m, camera: h, size: g } = D(),
              _ = n || m,
              v = t || h,
              [y, b, x] = (0, X.useMemo)(() => {
                let e = new gt(p, {
                  depthBuffer: s,
                  stencilBuffer: l,
                  multisampling: u,
                  frameBufferType: d,
                });
                e.addPass(new Yt(_, v));
                let t = null,
                  n = null;
                return (
                  c &&
                    ((n = new an(_, v)),
                    (n.enabled = !1),
                    e.addPass(n),
                    r !== void 0 &&
                      ((t = new $t({
                        normalBuffer: n.texture,
                        resolutionScale: r,
                      })),
                      (t.enabled = !1),
                      e.addPass(t))),
                  [e, n, t]
                );
              }, [v, p, s, l, u, d, _, c, r]);
            ((0, X.useEffect)(() => y?.setSize(g.width, g.height), [y, g]),
              Oe(
                (e, t) => {
                  if (i) {
                    let e = p.autoClear;
                    ((p.autoClear = o),
                      l && !o && p.clearStencil(),
                      y.render(t),
                      (p.autoClear = e));
                  }
                },
                i ? a : 0,
              ));
            let S = (0, X.useRef)(null);
            ((0, X.useLayoutEffect)(() => {
              let e = [],
                t = S.current.__r3f;
              if (t && y) {
                let n = t.children;
                for (let t = 0; t < n.length; t++) {
                  let r = n[t].object;
                  if (r instanceof B) {
                    let i = [r];
                    if (!xn(r)) {
                      let e = null;
                      for (; (e = n[t + 1]?.object) instanceof B && !xn(e); )
                        (i.push(e), t++);
                    }
                    let a = new rn(v, ...i);
                    e.push(a);
                  } else r instanceof N && e.push(r);
                }
                for (let t of e) y?.addPass(t);
                (b && (b.enabled = !0), x && (x.enabled = !0));
              }
              return () => {
                for (let t of e) y?.removePass(t);
                (b && (b.enabled = !1), x && (x.enabled = !1));
              };
            }, [y, e, v, b, x]),
              (0, X.useEffect)(() => {
                let e = p.toneMapping;
                return (
                  (p.toneMapping = 0),
                  () => {
                    p.toneMapping = e;
                  }
                );
              }, [p]));
            let C = (0, X.useMemo)(
              () => ({
                composer: y,
                normalPass: b,
                downSamplingPass: x,
                resolutionScale: r,
                camera: v,
                scene: _,
              }),
              [y, b, x, r, v, _],
            );
            return (
              (0, X.useImperativeHandle)(f, () => y, [y]),
              (0, Y.jsx)(bn.Provider, {
                value: C,
                children: (0, Y.jsx)(`group`, { ref: S, children: e }),
              })
            );
          },
        ),
      )),
      (Cn = 0),
      (wn = new WeakMap()),
      (Tn = (e, t) =>
        function ({
          blendFunction: n = t?.blendFunction,
          opacity: r = t?.opacity,
          ...i
        }) {
          let a = wn.get(e);
          if (!a) {
            let t = `@react-three/postprocessing/${e.name}-${Cn++}`;
            (Me({ [t]: e }), wn.set(e, (a = t)));
          }
          let o = D((e) => e.camera),
            s = X.useMemo(
              () => [...(t?.args ?? []), ...(i.args ?? [{ ...t, ...i }])],
              [JSON.stringify(i)],
            );
          return (0, Y.jsx)(a, {
            camera: o,
            "blendMode-blendFunction": n,
            "blendMode-opacity-value": r,
            ...i,
            args: s,
          });
        }),
      (En = (0, X.forwardRef)(function (
        {
          blendFunction: e,
          worldFocusDistance: t,
          worldFocusRange: n,
          focusDistance: r,
          focusRange: i,
          focalLength: a,
          bokehScale: o,
          resolutionScale: s,
          resolutionX: c,
          resolutionY: l,
          width: u,
          height: f,
          target: p,
          depthTexture: m,
          ...h
        },
        g,
      ) {
        let { camera: _ } = (0, X.useContext)(bn),
          v = p != null,
          y = (0, X.useMemo)(() => {
            let p = new Jt(_, {
              blendFunction: e,
              worldFocusDistance: t,
              worldFocusRange: n,
              focusDistance: r,
              focusRange: i,
              focalLength: a,
              bokehScale: o,
              resolutionScale: s,
              resolutionX: c,
              resolutionY: l,
              width: u,
              height: f,
            });
            (v && (p.target = new d()),
              m && p.setDepthTexture(m.texture, m.packing));
            let h = p.maskPass;
            return ((h.maskFunction = Bt.MULTIPLY_RGB_SET_ALPHA), p);
          }, [_, e, t, n, r, i, a, o, s, c, l, u, f, v, m]);
        return (
          (0, X.useEffect)(
            () => () => {
              y.dispose();
            },
            [y],
          ),
          (0, Y.jsx)(`primitive`, { ...h, ref: g, object: y, target: p })
        );
      })),
      (Dn = Tn(Rt, { blendFunction: 0 })));
  }))();
}
function kn({ children: e, index: t, delay: n }) {
  let r = t ?? 0,
    [i, a] = (0, Z.useState)(!1);
  return Ee()
    ? i
      ? (0, Q.jsx)(Q.Fragment, { children: e })
      : (0, Q.jsx)(
          ye.span,
          {
            initial: { opacity: 0, color: `rgba(0,168,255,1)` },
            animate: { opacity: 1, color: `rgba(255,255,255,1)` },
            transition: {
              type: `spring`,
              bounce: 0,
              delay: r * 0.015 + 0.14 + (n || 0),
              duration: 1,
            },
            onAnimationComplete: () => a(!0),
            children: e,
          },
          r,
        )
    : (0, Q.jsx)(Q.Fragment, { children: e });
}
function An({ children: e, delay: t }) {
  let n = e.split(` `);
  return (0, Q.jsx)(Q.Fragment, {
    children: n.map((e, n) =>
      (0, Q.jsxs)(kn, { index: n, delay: t, children: [e, ` `] }, n),
    ),
  });
}
function jn() {
  let { scene: e } = D(),
    t = Ae(ue, `https://persistent.oaistatic.com/ecosys/stars_8k.webp`);
  return (
    (0, Z.useEffect)(() => {
      ((t.mapping = 303), (e.background = t));
    }, [t, e]),
    null
  );
}
function Mn({ focusTarget: e, hasFocus: t, animationsEnabled: n }) {
  let { camera: r } = D(),
    i = (0, Z.useRef)(null);
  return (
    (0, Z.useEffect)(() => {
      if (!i.current || n) return;
      if (!t) {
        i.current.bokehScale = 0;
        return;
      }
      let a = r.position.distanceTo(e);
      i.current.bokehScale = p.clamp(12 - a * 0.75, 0, 12);
    }, [n, r.position, e, t]),
    Oe(() => {
      if (!n || !i.current) return;
      if (!t) {
        i.current.bokehScale = 0;
        return;
      }
      let a = r.position.distanceTo(e),
        o = p.clamp(12 - a * 0.75, 0, 12);
      i.current.bokehScale = o;
    }),
    (0, Q.jsxs)(Rn, {
      children: [
        (0, Q.jsx)(zn, {
          ref: i,
          focusDistance: 0,
          focalLength: 0.02,
          height: 480,
          bokehScale: 0,
          target: e,
        }),
        (0, Q.jsx)(Bn, {
          luminanceThreshold: 0,
          luminanceSmoothing: 0.25,
          intensity: 1.75,
          mipmapBlur: !0,
        }),
      ],
    })
  );
}
function Nn() {
  return (0, Q.jsxs)(Un, {
    children: [
      (0, Q.jsx)(Jn, { args: [1, 32, 32] }),
      (0, Q.jsx)(Wn, { color: `#F6D973` }),
    ],
  });
}
function Pn({ planetSize: e }) {
  let t = Ae(ue, `https://persistent.oaistatic.com/ecosys/saturn_ring.webp`);
  return (0, Q.jsxs)(Un, {
    rotation: [-Math.PI / 2, 0, 0],
    children: [
      (0, Q.jsx)(qn, { args: [e * 1.1, e * 2, 64] }),
      (0, Q.jsx)(Gn, { map: t, transparent: !0, side: 2 }),
    ],
  });
}
function Fn({
  targetPosition: e,
  orbitControlsRef: t,
  setIsOrbiting: n,
  initialCameraPosition: r,
  initialOrbitTarget: i,
  setFocusTarget: a,
  animationsEnabled: o,
}) {
  let { camera: s } = D(),
    c = (0, Z.useRef)(null),
    l = (0, Z.useRef)(null);
  return (
    (0, Z.useEffect)(() => {
      if (e) {
        if (e === `initial`)
          ((c.current = r.current.clone()),
            (l.current = i.current.clone()),
            n(!0),
            a(new d(0, 0, 0)));
        else {
          let t = new d()
            .subVectors(s.position, e)
            .normalize()
            .multiplyScalar(2);
          ((c.current = e.clone().add(t)),
            (l.current = e.clone()),
            n(!1),
            a(l.current.clone()));
        }
        (t.current && (t.current.enabled = !1),
          o ||
            (c.current && s.position.copy(c.current),
            l.current &&
              t.current &&
              (t.current.target.copy(l.current),
              (t.current.enabled = !0),
              t.current.update()),
            (c.current = null),
            (l.current = null)));
      }
    }, [o, e, s.position, t, r, i, a, n]),
    Oe(() => {
      if (!o || !c.current || !l.current) return;
      let e = 0.04;
      (s.position.lerp(c.current, e),
        t.current && (t.current.target.lerp(l.current, e), t.current.update()),
        s.position.distanceTo(c.current) < 0.05 &&
          t.current.target.distanceTo(l.current) < 0.05 &&
          ((c.current = null),
          (l.current = null),
          t.current && ((t.current.enabled = !0), t.current.update())));
    }),
    null
  );
}
var Z,
  Q,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un,
  Wn,
  Gn,
  Kn,
  qn,
  Jn,
  $,
  Yn,
  Xn,
  Zn,
  Qn,
  $n;
function er() {
  return (er = e(() => {
    (je(),
      ke(),
      On(),
      tt(),
      we(),
      (Z = a()),
      n(),
      de(),
      De(),
      (Q = o()),
      (In = Ne),
      (Ln = Pe),
      (Rn = Sn),
      (zn = En),
      (Bn = Dn),
      (Vn = `ambientLight`),
      (Hn = `directionalLight`),
      (Un = `mesh`),
      (Wn = `meshBasicMaterial`),
      (Gn = `meshStandardMaterial`),
      (Kn = `pointLight`),
      (qn = `ringGeometry`),
      (Jn = `sphereGeometry`),
      ($ = [
        {
          id: `mercury`,
          textureName: `mercury`,
          radius: 2,
          size: 0.2,
          speed: 0.02,
          physicalSize: 4879,
        },
        {
          id: `venus`,
          textureName: `venus`,
          radius: 3,
          size: 0.35,
          speed: 0.015,
          physicalSize: 12104,
        },
        {
          id: `earth`,
          textureName: `earth`,
          radius: 4,
          size: 0.38,
          speed: 0.012,
          physicalSize: 12742,
        },
        {
          id: `mars`,
          textureName: `mars`,
          radius: 5,
          size: 0.25,
          speed: 0.01,
          physicalSize: 6779,
        },
        {
          id: `jupiter`,
          textureName: `jupiter`,
          radius: 7,
          size: 0.85,
          speed: 0.008,
          physicalSize: 139820,
        },
        {
          id: `saturn`,
          textureName: `saturn`,
          radius: 9,
          size: 0.75,
          speed: 0.006,
          physicalSize: 116460,
        },
        {
          id: `uranus`,
          textureName: `uranus`,
          radius: 11,
          size: 0.65,
          speed: 0.0045,
          physicalSize: 50724,
        },
        {
          id: `neptune`,
          textureName: `neptune`,
          radius: 13,
          size: 0.65,
          speed: 0.0035,
          physicalSize: 49244,
        },
      ]),
      (Yn = (e, t) => {
        switch (e) {
          case `mercury`:
            return {
              name: t.formatMessage({
                id: `learningBlock.solarSystem.mercuryName`,
                defaultMessage: `Mercury`,
              }),
              description: t.formatMessage({
                id: `learningBlock.solarSystem.mercuryDescription`,
                defaultMessage: `Mercury is the smallest planet in the Solar System and the closest to the Sun. It has a rocky, cratered surface and extreme temperature swings.`,
              }),
            };
          case `venus`:
            return {
              name: t.formatMessage({
                id: `learningBlock.solarSystem.venusName`,
                defaultMessage: `Venus`,
              }),
              description: t.formatMessage({
                id: `learningBlock.solarSystem.venusDescription`,
                defaultMessage: `Venus, similar in size to Earth, is cloaked in thick clouds of sulfuric acid with surface temperatures hot enough to melt lead.`,
              }),
            };
          case `earth`:
            return {
              name: t.formatMessage({
                id: `learningBlock.solarSystem.earthName`,
                defaultMessage: `Earth`,
              }),
              description: t.formatMessage({
                id: `learningBlock.solarSystem.earthDescription`,
                defaultMessage: `Earth is the only known planet to support life, with liquid water covering 71% of its surface and a protective atmosphere.`,
              }),
            };
          case `mars`:
            return {
              name: t.formatMessage({
                id: `learningBlock.solarSystem.marsName`,
                defaultMessage: `Mars`,
              }),
              description: t.formatMessage({
                id: `learningBlock.solarSystem.marsDescription`,
                defaultMessage: `Mars, the Red Planet, shows evidence of ancient rivers and volcanoes and is a prime target in the search for past life.`,
              }),
            };
          case `jupiter`:
            return {
              name: t.formatMessage({
                id: `learningBlock.solarSystem.jupiterName`,
                defaultMessage: `Jupiter`,
              }),
              description: t.formatMessage({
                id: `learningBlock.solarSystem.jupiterDescription`,
                defaultMessage: `Jupiter is the largest planet, a gas giant with a Great Red Spot—an enormous storm raging for centuries.`,
              }),
            };
          case `saturn`:
            return {
              name: t.formatMessage({
                id: `learningBlock.solarSystem.saturnName`,
                defaultMessage: `Saturn`,
              }),
              description: t.formatMessage({
                id: `learningBlock.solarSystem.saturnDescription`,
                defaultMessage: `Saturn is famous for its stunning ring system composed of billions of ice and rock particles orbiting the planet.`,
              }),
            };
          case `uranus`:
            return {
              name: t.formatMessage({
                id: `learningBlock.solarSystem.uranusName`,
                defaultMessage: `Uranus`,
              }),
              description: t.formatMessage({
                id: `learningBlock.solarSystem.uranusDescription`,
                defaultMessage: `Uranus is an ice giant rotating on its side, giving rise to extreme seasonal variations during its long orbit.`,
              }),
            };
          case `neptune`:
            return {
              name: t.formatMessage({
                id: `learningBlock.solarSystem.neptuneName`,
                defaultMessage: `Neptune`,
              }),
              description: t.formatMessage({
                id: `learningBlock.solarSystem.neptuneDescription`,
                defaultMessage: `Neptune, the farthest known giant, is a deep-blue world with supersonic winds and a faint ring system.`,
              }),
            };
        }
      }),
      (Xn = (0, Z.forwardRef)(function (
        {
          id: e,
          textureName: t,
          radius: n,
          size: r,
          speed: i,
          animationsEnabled: a,
          isOrbiting: o,
          onPlanetClick: s,
        },
        c,
      ) {
        let l = (0, Z.useRef)(null),
          u = Math.max(
            $.findIndex((t) => t.id === e),
            0,
          ),
          f = (0, Z.useRef)(((u + 1) / $.length) * Math.PI * 2);
        (0, Z.useImperativeHandle)(c, () => ({
          getPosition: () => l.current?.position.clone() ?? new d(),
        }));
        let p = Ae(ue, `https://persistent.oaistatic.com/ecosys/${t}_2k.webp`);
        return (
          (0, Z.useLayoutEffect)(() => {
            l.current &&
              l.current.position.set(
                n * Math.cos(f.current),
                0,
                n * Math.sin(f.current),
              );
          }, [n]),
          Oe(() => {
            if (!a || !l.current || !o) return;
            f.current += i * 0.2;
            let e = n * Math.cos(f.current),
              t = n * Math.sin(f.current);
            l.current.position.set(e, 0, t);
          }),
          (0, Q.jsxs)(Un, {
            ref: l,
            onClick: (e) => {
              (e.stopPropagation(), s());
            },
            children: [
              (0, Q.jsx)(Jn, { args: [r, 32, 32] }),
              (0, Q.jsx)(Gn, { map: p }),
              e === `saturn` && (0, Q.jsx)(Pn, { planetSize: r }),
            ],
          })
        );
      })),
      (Zn = (e) => {
        if (!e) return null;
        let t = e.trim().toLowerCase();
        return $.find((e) => e.id === t)?.id ?? null;
      }),
      (Qn = (e) => {
        if (!e) return null;
        let t = e.toLowerCase();
        return $.find((e) => t.includes(e.id))?.id ?? null;
      }),
      ($n = ({ content: e, values: t }) => {
        "use forget";
        let n = i(),
          r = Ee(),
          [a, o] = (0, Z.useState)(!0),
          [s, c] = (0, Z.useState)(null),
          [l, u] = (0, Z.useState)(() => new d(0, 0, 0)),
          [f, p] = (0, Z.useState)(!1),
          [m, h] = (0, Z.useState)(() => Zn(t.planetName) ?? Qn(e)),
          g = (0, Z.useMemo)(() => $.find((e) => e.id === m) ?? null, [m]),
          _ = g ? Yn(g.id, n) : null,
          v = g
            ? n.formatNumber(g.physicalSize, {
                style: `unit`,
                unit: `kilometer`,
                unitDisplay: `narrow`,
              })
            : null,
          y = (0, Z.useRef)(null),
          b = (0, Z.useRef)(new d(0, 0, 10)),
          x = (0, Z.useRef)(new d(0, 0, 0)),
          S = (0, Z.useRef)({});
        ((0, Z.useEffect)(() => {
          let e = Zn(t.planetName);
          e && e !== m && h(e);
        }, [t.planetName, m]),
          (0, Z.useEffect)(() => {
            if (m) return;
            let t = Qn(e);
            t && h(t);
          }, [e, m]),
          (0, Z.useEffect)(() => {
            if (!f) return;
            let e = () => {
              let e = g ? S.current[g.id] : null;
              if (g && e) {
                let t = e.getPosition();
                (o(!1), c(t), u(t));
              } else (o(!0), c(`initial`), u(new d(0, 0, 0)));
            };
            if (!r) {
              e();
              return;
            }
            let t = requestAnimationFrame(e);
            return () => {
              cancelAnimationFrame(t);
            };
          }, [r, g, f]));
        let ee = () => {
            h(null);
          },
          C =
            g && _
              ? n.formatMessage(
                  {
                    id: `learningBlock.solarSystem.focusedAriaLabel`,
                    defaultMessage: `Solar system model focused on {planetName}. {description}`,
                  },
                  { planetName: _.name, description: _.description },
                )
              : n.formatMessage({
                  id: `learningBlock.solarSystem.defaultAriaLabel`,
                  defaultMessage: `Solar system model showing planets orbiting the sun.`,
                });
        return (0, Q.jsxs)(`div`, {
          className: `relative aspect-[16/9] h-full w-full overflow-hidden rounded-xl bg-black text-white`,
          children: [
            (0, Q.jsx)(`div`, {
              className: `sr-only`,
              "aria-live": `polite`,
              children: C,
            }),
            (0, Q.jsx)(`div`, {
              className: `relative z-10 h-full w-full`,
              children: (0, Q.jsxs)(In, {
                className: `h-full w-full`,
                style: { width: `100%`, height: `100%` },
                camera: { position: [0, 2, 8], fov: 60 },
                frameloop: r ? `always` : `demand`,
                onCreated: ({ camera: e }) => {
                  (b.current.copy(e.position),
                    y.current && x.current.copy(y.current.target),
                    p(!0));
                },
                onPointerMissed: ee,
                children: [
                  (0, Q.jsx)(jn, {}),
                  (0, Q.jsx)(Vn, { intensity: 0.135 }),
                  (0, Q.jsx)(Kn, { position: [0, 0, 0], intensity: 18 }),
                  (0, Q.jsx)(Hn, {
                    position: [0, 0, 0],
                    intensity: 0.7,
                    castShadow: !0,
                  }),
                  (0, Q.jsx)(Ln, { ref: y }),
                  (0, Q.jsx)(Nn, {}),
                  $.map((e) =>
                    (0, Q.jsx)(
                      Xn,
                      {
                        ref: (t) => {
                          S.current[e.id] = t;
                        },
                        ...e,
                        animationsEnabled: r,
                        isOrbiting: a,
                        onPlanetClick: () => {
                          h(e.id);
                        },
                      },
                      e.id,
                    ),
                  ),
                  (0, Q.jsx)(Mn, {
                    focusTarget: l,
                    hasFocus: g !== null,
                    animationsEnabled: r,
                  }),
                  (0, Q.jsx)(Fn, {
                    targetPosition: s,
                    orbitControlsRef: y,
                    setIsOrbiting: o,
                    initialCameraPosition: b,
                    initialOrbitTarget: x,
                    setFocusTarget: u,
                    animationsEnabled: r,
                  }),
                ],
              }),
            }),
            r
              ? (0, Q.jsx)(et, {
                  children:
                    g && _ && v
                      ? (0, Q.jsxs)(ye.div, {
                          initial: { opacity: 0 },
                          animate: { opacity: 1 },
                          exit: { opacity: 0 },
                          transition: {
                            bounce: 0.2,
                            duration: 0.4,
                            type: `spring`,
                          },
                          className: `pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-end rounded-xl bg-gradient-to-t from-black/80 to-black/0 px-8 pb-4 text-center text-white sm:p-8 md:w-72 md:items-start md:justify-start md:bg-gradient-to-r md:from-black md:to-black/0 md:text-left`,
                          children: [
                            (0, Q.jsx)(`div`, {
                              className: `text-4xl font-medium`,
                              children: (0, Q.jsx)(An, { children: _.name }),
                            }),
                            (0, Q.jsx)(`div`, {
                              className: `my-2 text-sm font-medium`,
                              children: (0, Q.jsx)(kn, {
                                delay: 0.1,
                                children: v,
                              }),
                            }),
                            (0, Q.jsx)(`div`, {
                              className: `my-2 text-sm`,
                              children: (0, Q.jsx)(An, {
                                delay: 0.125,
                                children: _.description,
                              }),
                            }),
                          ],
                        })
                      : null,
                })
              : g && _ && v
                ? (0, Q.jsxs)(`div`, {
                    className: `pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-end rounded-xl bg-gradient-to-t from-black/80 to-black/0 px-8 pb-4 text-center text-white sm:p-8 md:w-72 md:items-start md:justify-start md:bg-gradient-to-r md:from-black md:to-black/0 md:text-left`,
                    children: [
                      (0, Q.jsx)(`div`, {
                        className: `text-4xl font-medium`,
                        children: _.name,
                      }),
                      (0, Q.jsx)(`div`, {
                        className: `my-2 text-sm font-medium`,
                        children: v,
                      }),
                      (0, Q.jsx)(`div`, {
                        className: `my-2 text-sm`,
                        children: _.description,
                      }),
                    ],
                  })
                : null,
          ],
        });
      }));
  }))();
}
er();
export { $n as SolarSystemVisualization };
//# sourceMappingURL=visualization-e5ef267ab2fd.js.map
