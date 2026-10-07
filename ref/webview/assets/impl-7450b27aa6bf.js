import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dan as t,
  Dtn as n,
  Hcn as r,
  Oan as i,
  Otn as a,
  Stn as o,
  Tan as s,
  Ucn as c,
  _tn as l,
  cfn as u,
  dtn as d,
  eln as f,
  ftn as p,
  gtn as m,
  htn as h,
  k5 as ee,
  kan as g,
  ltn as te,
  sfn as _,
  utn as v,
  vtn as ne,
  vtt as y,
  xtn as re,
} from "./app-shared-122c56612a72.js";
function b(e, t) {
  let n = Math.sin((e + 1) * 12.9898 + t * 78.233) * 43758.5453;
  return n - Math.floor(n);
}
function ie() {
  return (ie = e(() => {}))();
}
var x, S, C, ae, oe, w, se, T;
function E() {
  return (E = e(() => {
    ((x = `_FastTrackParticles_1m50z_1`),
      (S = `_FastTrackParticleTravel_1m50z_234`),
      (C = `_FastTrackParticlePath_1m50z_7`),
      (ae = `_TrackParticle_1m50z_22`),
      (oe = `_TrackParticles_1m50z_38`),
      (w = `_Burst_1m50z_76`),
      (se = `_ParticleBurst_1m50z_234`),
      (T = {
        FastTrackParticles: x,
        FastTrackParticleTravel: S,
        FastTrackParticlePath: C,
        TrackParticle: ae,
        TrackParticles: oe,
        Burst: w,
        ParticleBurst: se,
      }));
  }))();
}
function ce(e) {
  let t = (0, le.c)(5),
    { animationActive: n, initialStartPercent: r } = e,
    [i] = (0, ue.useState)(r),
    a = 1 - Math.min(Math.max(i, 0), 100) / 100,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = Array.from({ length: 14 }, (e, t) => {
        let n = 1 + (b(t, 21) - 0.5) * 2 * O,
          r = de / n,
          i = r * a,
          o = 0.4 + b(t, 11) * 0.6,
          s = 0.5 + b(t, 12) * 0.45;
        return (0, D.jsx)(
          `span`,
          {
            className: T.FastTrackParticlePath,
            style: {
              animationDelay: `${t * fe - i}s`,
              animationDuration: `${r}s`,
              top: `${12 + b(t, 23) * 76}%`,
            },
            children: (0, D.jsx)(`span`, {
              className: T.TrackParticle,
              style: {
                opacity: o,
                transform: `translate(-50%, -50%) scale(${s})`,
              },
            }),
          },
          t,
        );
      })),
      (t[0] = a),
      (t[1] = o));
  let s;
  return (
    t[2] !== n || t[3] !== o
      ? ((s = (0, D.jsx)(`span`, {
          "aria-hidden": !0,
          className: T.FastTrackParticles,
          "data-animation-active": n,
          children: o,
        })),
        (t[2] = n),
        (t[3] = o),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
var le, ue, D, de, O, fe;
function k() {
  return (k = e(() => {
    ((le = _()),
      (ue = u()),
      ie(),
      E(),
      (D = f()),
      (de = 1.9),
      (O = 0.2),
      (fe = de / 14));
  }))();
}
function pe() {
  let e = (0, j.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, me.jsx)(`span`, {
          "aria-hidden": !0,
          className: T.Burst,
          children: Array.from({ length: 16 }, A),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function A(e, t) {
  return (0, me.jsx)(`span`, {}, t);
}
var j, me;
function he() {
  return (he = e(() => {
    ((j = _()), E(), (me = f()));
  }))();
}
var ge, _e, M, N, ve;
function P() {
  return (P = e(() => {
    ((ge = `_Fill_tex4u_7`),
      (_e = `_Reveal_tex4u_68`),
      (M = `_Mask_tex4u_14`),
      (N = `_Canvas_tex4u_53`),
      (ve = { Fill: ge, Reveal: _e, Mask: M, Canvas: N }));
  }))();
}
function ye(e) {
  let t = (0, Se.c)(7),
    { active: n, reveal: r, shouldReduceMotion: i } = e,
    a = (0, Ce.useRef)(null),
    o,
    s;
  (t[0] !== n || t[1] !== i
    ? ((o = () => {
        if (!n) return;
        let e = a.current;
        if (e != null) return be(e, i);
      }),
      (s = [n, i]),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o),
      (t[3] = s))
    : ((o = t[2]), (s = t[3])),
    (0, Ce.useEffect)(o, s));
  let c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, I.jsx)(`span`, {
        className: ve.Mask,
        children: (0, I.jsx)(`canvas`, { className: ve.Canvas, ref: a }),
      })),
      (t[4] = c))
    : (c = t[4]);
  let l;
  return (
    t[5] === r
      ? (l = t[6])
      : ((l = (0, I.jsx)(`span`, {
          "aria-hidden": !0,
          className: ve.Fill,
          "data-reveal": r,
          children: c,
        })),
        (t[5] = r),
        (t[6] = l)),
    l
  );
}
function be(e, t) {
  if (typeof WebGLRenderingContext > `u` || typeof ResizeObserver > `u`) return;
  let n = e.getContext(`webgl`, {
    alpha: !0,
    antialias: !1,
    depth: !1,
    powerPreference: `high-performance`,
    stencil: !1,
  });
  if (n == null) return;
  let r = xe(n);
  if (r == null) return;
  let i = n.createBuffer();
  if (i == null) {
    n.deleteProgram(r);
    return;
  }
  let a = n.getAttribLocation(r, `aPosition`),
    o = n.getUniformLocation(r, `uResolution`),
    s = n.getUniformLocation(r, `uTime`),
    c = performance.now(),
    l = 0;
  (n.useProgram(r),
    n.bindBuffer(n.ARRAY_BUFFER, i),
    n.bufferData(n.ARRAY_BUFFER, z, n.STATIC_DRAW),
    n.enableVertexAttribArray(a),
    n.vertexAttribPointer(a, 2, n.FLOAT, !1, 0, 0));
  let u = (e) => {
      (n.uniform1f(s, e), n.drawArrays(n.TRIANGLES, 0, 6));
    },
    d = () => {
      let r = Math.min(window.devicePixelRatio, 2),
        { height: i, width: a } = e.getBoundingClientRect(),
        s = Math.max(Math.round(a), 1),
        l = Math.max(Math.round(i), 1);
      ((e.width = Math.round(s * r)),
        (e.height = Math.round(l * r)),
        n.viewport(0, 0, e.width, e.height),
        n.uniform2f(o, s, l),
        u(t ? 0 : (performance.now() - c) / 1e3));
    },
    f = (e) => {
      ((l = 0), u((e - c) / 1e3), (l = window.requestAnimationFrame(f)));
    },
    p = new ResizeObserver(d);
  return (
    d(),
    p.observe(e),
    t || (l = window.requestAnimationFrame(f)),
    () => {
      (l !== 0 && window.cancelAnimationFrame(l),
        p.disconnect(),
        n.deleteBuffer(i),
        n.deleteProgram(r));
    }
  );
}
function xe(e) {
  let t = F(e, e.VERTEX_SHADER, L),
    n = F(e, e.FRAGMENT_SHADER, R);
  if (t == null || n == null)
    return (
      t != null && e.deleteShader(t),
      n != null && e.deleteShader(n),
      null
    );
  let r = e.createProgram();
  return r == null
    ? (e.deleteShader(t), e.deleteShader(n), null)
    : (e.attachShader(r, t),
      e.attachShader(r, n),
      e.linkProgram(r),
      e.deleteShader(t),
      e.deleteShader(n),
      e.getProgramParameter(r, e.LINK_STATUS) ? r : (e.deleteProgram(r), null));
}
function F(e, t, n) {
  let r = e.createShader(t);
  return r == null
    ? null
    : (e.shaderSource(r, n),
      e.compileShader(r),
      e.getShaderParameter(r, e.COMPILE_STATUS)
        ? r
        : (e.deleteShader(r), null));
}
var Se, Ce, I, L, R, z;
function B() {
  return (B = e(() => {
    ((Se = _()),
      (Ce = u()),
      P(),
      (I = f()),
      (L = `
  attribute vec2 aPosition;
  varying vec2 vUv;

  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`),
      (R = `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;

  const vec3 COLOR_1 = vec3(0.592, 0.388, 0.945);
  const vec3 COLOR_2 = vec3(0.831, 0.710, 0.953);
  const vec3 COLOR_3 = vec3(0.286, 0.000, 0.404);
  const vec3 COLOR_4 = vec3(0.145, 0.055, 0.478);
  const vec3 COLOR_5 = vec3(0.592, 0.000, 0.996);
  const vec3 COLOR_6 = vec3(0.780, 0.459, 0.914);
  const vec3 COLOR_7 = vec3(0.725, 0.576, 1.000);
  const vec3 COLOR_8 = vec3(0.400, 0.212, 0.820);
  const vec3 COLOR_9 = vec3(0.882, 0.690, 1.000);
  const vec3 COLOR_10 = vec3(0.498, 0.345, 0.957);
  const vec3 COLOR_11 = vec3(0.659, 0.275, 0.910);
  const vec3 COLOR_12 = vec3(0.212, 0.063, 0.400);

  float grain(vec2 uv) {
    vec2 grainUv = uv * uResolution * 0.5;
    return fract(sin(dot(grainUv + uTime, vec2(12.9898, 78.233))) * 43758.5453) * 2.0 - 1.0;
  }

  float fieldWeight(vec2 point, vec2 center) {
    return exp(-dot(point - center, point - center) * 12.0);
  }

  vec3 fieldColor(vec2 rawUv) {
    const float speed = 1.25;
    vec2 uv = vec2(rawUv.x, 0.40 + rawUv.y * 0.18);
    vec2 spatialScale = vec2(1.55, 1.0);
    vec2 point = uv * spatialScale;
    vec2 center1 = vec2(0.18 + sin(uTime * speed * 0.42) * 0.18, 0.36 + cos(uTime * speed * 0.50) * 0.42) * spatialScale;
    vec2 center2 = vec2(0.34 + cos(uTime * speed * 0.62) * 0.24, 0.62 + sin(uTime * speed * 0.47) * 0.38) * spatialScale;
    vec2 center3 = vec2(0.52 + sin(uTime * speed * 0.38) * 0.28, 0.30 + cos(uTime * speed * 0.58) * 0.36) * spatialScale;
    vec2 center4 = vec2(0.70 + cos(uTime * speed * 0.54) * 0.24, 0.68 + sin(uTime * speed * 0.41) * 0.36) * spatialScale;
    vec2 center5 = vec2(0.88 + sin(uTime * speed * 0.74) * 0.16, 0.36 + cos(uTime * speed * 0.64) * 0.40) * spatialScale;
    vec2 center6 = vec2(0.12 + cos(uTime * speed * 0.48) * 0.20, 0.72 + sin(uTime * speed * 0.70) * 0.30) * spatialScale;
    vec2 center7 = vec2(0.30 + sin(uTime * speed * 0.58) * 0.22, 0.44 + cos(uTime * speed * 0.52) * 0.42) * spatialScale;
    vec2 center8 = vec2(0.46 + cos(uTime * speed * 0.68) * 0.26, 0.72 + sin(uTime * speed * 0.56) * 0.32) * spatialScale;
    vec2 center9 = vec2(0.60 + sin(uTime * speed * 0.44) * 0.28, 0.26 + cos(uTime * speed * 0.60) * 0.38) * spatialScale;
    vec2 center10 = vec2(0.76 + cos(uTime * speed * 0.50) * 0.22, 0.54 + sin(uTime * speed * 0.66) * 0.40) * spatialScale;
    vec2 center11 = vec2(0.92 + sin(uTime * speed * 0.70) * 0.15, 0.66 + cos(uTime * speed * 0.46) * 0.30) * spatialScale;
    vec2 center12 = vec2(0.06 + cos(uTime * speed * 0.40) * 0.14, 0.32 + sin(uTime * speed * 0.60) * 0.40) * spatialScale;
    float weight1 = fieldWeight(point, center1) * (0.7 + 0.3 * sin(uTime * 0.91));
    float weight2 = fieldWeight(point, center2) * (0.7 + 0.3 * cos(uTime * 1.07));
    float weight3 = fieldWeight(point, center3) * (0.7 + 0.3 * sin(uTime * 0.76));
    float weight4 = fieldWeight(point, center4) * (0.7 + 0.3 * cos(uTime * 1.18));
    float weight5 = fieldWeight(point, center5) * (0.7 + 0.3 * sin(uTime * 1.03));
    float weight6 = fieldWeight(point, center6) * (0.7 + 0.3 * cos(uTime * 0.83));
    float weight7 = fieldWeight(point, center7) * (0.7 + 0.3 * sin(uTime * 1.24));
    float weight8 = fieldWeight(point, center8) * (0.7 + 0.3 * cos(uTime * 0.96));
    float weight9 = fieldWeight(point, center9) * (0.7 + 0.3 * sin(uTime * 1.11));
    float weight10 = fieldWeight(point, center10) * (0.7 + 0.3 * cos(uTime * 0.72));
    float weight11 = fieldWeight(point, center11) * (0.7 + 0.3 * sin(uTime * 1.29));
    float weight12 = fieldWeight(point, center12) * (0.7 + 0.3 * cos(uTime * 0.88));
    float totalWeight = max(
      weight1 + weight2 + weight3 + weight4 + weight5 + weight6 +
        weight7 + weight8 + weight9 + weight10 + weight11 + weight12,
      0.0001
    );
    vec3 color = (
      COLOR_1 * weight1 + COLOR_2 * weight2 + COLOR_3 * weight3 +
      COLOR_4 * weight4 + COLOR_5 * weight5 + COLOR_6 * weight6 +
      COLOR_7 * weight7 + COLOR_8 * weight8 + COLOR_9 * weight9 +
      COLOR_10 * weight10 + COLOR_11 * weight11 + COLOR_12 * weight12
    ) / totalWeight;
    color = mix(COLOR_4, color, 0.96);

    return pow(clamp(color, vec3(0.0), vec3(1.0)), vec3(0.9));
  }

  void main() {
    vec3 color = fieldColor(vUv);
    color += grain(vUv) * 0.012;
    color.r += sin(uTime * 0.5) * 0.02;
    color.g += cos(uTime * 0.7) * 0.02;
    color.b += sin(uTime * 0.6) * 0.02;
    color = pow(color, vec3(0.92));

    gl_FragColor = vec4(color, 1.0);
  }
`),
      (z = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1])));
  }))();
}
function V(e) {
  let t = (0, Te.c)(13),
    { animationActive: n, index: r } = e,
    i;
  t[0] === r ? (i = t[1]) : ((i = () => we(r)), (t[0] = r), (t[1] = i));
  let [a, o] = (0, Ee.useState)(i),
    s;
  t[2] === r
    ? (s = t[3])
    : ((s = Math.round(4 + b(r, 14) * 92)), (t[2] = r), (t[3] = s));
  let c = s,
    l = Oe * a.durationScale,
    u = 0.4 + b(r, 11) * 0.6,
    d = 0.5 + b(r, 12) * 0.45,
    f,
    p;
  (t[4] === n
    ? ((f = t[5]), (p = t[6]))
    : ((f = () => {
        if (!n) return;
        let e = 0,
          t = () => {
            let n = H();
            (o(n), (e = window.setTimeout(t, Oe * n.durationScale * 1e3)));
          },
          r = window.requestAnimationFrame(t);
        return () => {
          (window.cancelAnimationFrame(r), window.clearTimeout(e));
        };
      }),
      (p = [n]),
      (t[4] = n),
      (t[5] = f),
      (t[6] = p)),
    (0, Ee.useEffect)(f, p));
  let m = `calc(${c}% + ${a.horizontalOffset}px)`,
    h = `translate(-50%, -50%) scale(${d})`,
    ee = `${l}s`,
    g;
  return (
    t[7] !== u || t[8] !== m || t[9] !== h || t[10] !== ee || t[11] !== a.y
      ? ((g = (0, De.jsx)(`span`, {
          className: T.TrackParticle,
          style: {
            left: m,
            opacity: u,
            top: a.y,
            transform: h,
            transitionDuration: ee,
          },
        })),
        (t[7] = u),
        (t[8] = m),
        (t[9] = h),
        (t[10] = ee),
        (t[11] = a.y),
        (t[12] = g))
      : (g = t[12]),
    g
  );
}
function we(e) {
  let t = 1;
  return U(() => {
    let n = b(e, t);
    return ((t += 1), n);
  });
}
function H() {
  return U(Math.random);
}
function U(e) {
  let t = e(),
    n = e();
  return {
    durationScale: 0.8 + e() * 1.2,
    horizontalOffset: Math.round((t - 0.5) * 8),
    y: Math.round(12 + (n - 0.5) * 14),
  };
}
var Te, Ee, De, Oe;
function ke() {
  return (ke = e(() => {
    ((Te = _()), (Ee = u()), ie(), E(), (De = f()), (Oe = 1.6));
  }))();
}
function Ae(e) {
  let t = (0, je.c)(2),
    { animationActive: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, W.jsx)(`span`, {
          "aria-hidden": !0,
          className: T.TrackParticles,
          children: Array.from({ length: 14 }, (e, t) =>
            (0, W.jsx)(V, { animationActive: n, index: t }, t),
          ),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var je, W;
function Me() {
  return (Me = e(() => {
    ((je = _()), ke(), ie(), E(), (W = f()));
  }))();
}
var Ne,
  Pe,
  Fe,
  Ie,
  G,
  Le,
  Re,
  ze,
  K,
  Be,
  Ve,
  He,
  q,
  Ue,
  We,
  Ge,
  Ke,
  qe,
  Je,
  Ye,
  Xe,
  Ze,
  Qe,
  J;
function $e() {
  return ($e = e(() => {
    ((Ne = `_Container_xwb5v_1`),
      (Pe = `_ThumbScale_xwb5v_12`),
      (Fe = `_ExplicitOption_xwb5v_12`),
      (Ie = `_Thumb_xwb5v_12`),
      (G = `_Root_xwb5v_19`),
      (Le = `_EnableModelPickerPowerSliderThumbInputMotion_xwb5v_390`),
      (Re = `_FastModeTickScale_xwb5v_390`),
      (ze = `_FastModeTickTranslate_xwb5v_390`),
      (K = `_FastModeTickFade_xwb5v_390`),
      (Be = `_FastModeTickReturnScale_xwb5v_390`),
      (Ve = `_FastModeTickReturnTranslate_xwb5v_390`),
      (He = `_FastModeTickReturnFade_xwb5v_390`),
      (q = `_Tick_xwb5v_40`),
      (Ue = `_ThumbInput_xwb5v_116`),
      (We = `_Track_xwb5v_212`),
      (Ge = `_Range_xwb5v_222`),
      (Ke = `_MaxEffects_xwb5v_232`),
      (qe = `_FastParticleClip_xwb5v_238`),
      (Je = `_ParticleTransition_xwb5v_247`),
      (Ye = `_TickRail_xwb5v_255`),
      (Xe = `_VisualThumbRail_xwb5v_303`),
      (Ze = `_MaxBurst_xwb5v_353`),
      (Qe = `_ThumbSpring_xwb5v_374`),
      (J = {
        Container: Ne,
        ThumbScale: Pe,
        ExplicitOption: Fe,
        Thumb: Ie,
        Root: G,
        EnableModelPickerPowerSliderThumbInputMotion: Le,
        FastModeTickScale: Re,
        FastModeTickTranslate: ze,
        FastModeTickFade: K,
        FastModeTickReturnScale: Be,
        FastModeTickReturnTranslate: Ve,
        FastModeTickReturnFade: He,
        Tick: q,
        ThumbInput: Ue,
        Track: We,
        Range: Ge,
        MaxEffects: Ke,
        FastParticleClip: qe,
        ParticleTransition: Je,
        TickRail: Ye,
        VisualThumbRail: Xe,
        MaxBurst: Ze,
        ThumbSpring: Qe,
      }));
  }))();
}
function et(e) {
  let i = (0, dt.c)(214),
    {
      active: a,
      disabled: c,
      fastModeEnabled: l,
      keyboardControlFocused: u,
      onCommitOption: d,
      onCancelOption: f,
      onDragToMax: h,
      onPreviewOption: g,
      onSelectOption: _,
      options: v,
      selectedOptionId: y,
      shouldReduceMotion: re,
      transitionsReady: b,
    } = e,
    ie = c !== void 0 && c,
    x = b === void 0 || b,
    S,
    C,
    ae;
  if (
    (i[0] === v
      ? ((S = i[1]), (C = i[2]), (ae = i[3]))
      : ((S = v.findIndex(it)),
        (C = S === -1 ? v.length : S),
        (ae = S === 0 || v.slice(C).some(rt)),
        (i[0] = v),
        (i[1] = S),
        (i[2] = C),
        (i[3] = ae)),
    ae)
  )
    throw Error(
      `Explicit-selection options must follow all ordinary slider options.`,
    );
  let oe = p(),
    w = re ?? oe ?? !1,
    se = l ? `active` : `inactive`,
    T;
  i[4] !== l || i[5] !== se
    ? ((T = { enabled: l, phase: se, sequence: 0 }),
      (i[4] = l),
      (i[5] = se),
      (i[6] = T))
    : (T = i[6]);
  let [E, le] = (0, Y.useState)(T),
    [ue, D] = (0, Y.useReducer)(at, Ft),
    de = (0, Y.useRef)(null),
    O = (0, Y.useRef)(null),
    fe = (0, Y.useRef)(!1),
    k = (0, Y.useRef)(!1),
    A = (0, Y.useRef)(null),
    j = (0, Y.useRef)(null),
    me = (0, Y.useRef)(null),
    he;
  i[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = { accumulatedDelta: 0, lastEventTime: 0 }), (i[7] = he))
    : (he = i[7]);
  let ge = (0, Y.useRef)(he),
    {
      areEndpointLabelsVisible: _e,
      isDragging: M,
      isPointerDown: N,
      isThumbHovered: ve,
      maxBurstKey: P,
      previewBaseOptionId: be,
      previewIndex: xe,
    } = ue,
    F = ie || v.length <= 1,
    Se;
  if (i[8] !== v || i[9] !== y) {
    let e;
    (i[11] === y
      ? (e = i[12])
      : ((e = (e) => {
          let { id: t } = e;
          return t === y;
        }),
        (i[11] = y),
        (i[12] = e)),
      (Se = v.findIndex(e)),
      (i[8] = v),
      (i[9] = y),
      (i[10] = Se));
  } else Se = i[10];
  let Ce = Math.max(Se, 0),
    I = (xe == null ? void 0 : v[xe]) != null;
  xe != null && y !== be && D({ type: `preview_acknowledged`, optionId: y });
  let L = v.length - 1,
    R = Math.min(I && xe != null ? xe : Ce, L),
    z = v[R],
    B = L <= 0 ? 0 : (Math.max(R, 0) / L) * 100,
    V = L > 0 && z?.isMax === !0,
    we = z?.requiresExplicitSelection === !0,
    H = V || we,
    U = ne(B),
    Te;
  i[13] !== L || i[14] !== C
    ? ((Te = (e) => {
        let t = L <= 0 ? 0 : ((C - 1) / L) * 100;
        return `inset(0 calc(100% - ${ot(Math.max(t, e))} - ${vt / 2}px) 0 0 round var(--radius-full))`;
      }),
      (i[13] = L),
      (i[14] = C),
      (i[15] = Te))
    : (Te = i[15]);
  let Ee = m(U, Te),
    De;
  i[16] === L
    ? (De = i[17])
    : ((De = (e) => st(e, L)), (i[16] = L), (i[17] = De));
  let Oe = m(U, De),
    ke;
  i[18] === L
    ? (ke = i[19])
    : ((ke = (e) => ct(e, L)), (i[18] = L), (i[19] = ke));
  let je = m(U, ke),
    W;
  i[20] !== l || i[21] !== L
    ? ((W = (e) => st(e, L, -(1 - (l ? 0 : gt)))),
      (i[20] = l),
      (i[21] = L),
      (i[22] = W))
    : (W = i[22]);
  let Me = m(U, W),
    Ne = m(U, ot);
  E.enabled !== l &&
    le({
      enabled: l,
      phase: l ? `entering` : `exiting`,
      sequence: E.sequence + 1,
    });
  let Pe, Fe;
  (i[23] === l
    ? ((Pe = i[24]), (Fe = i[25]))
    : ((Pe = () => {
        let e = window.setTimeout(
          () => {
            le((e) => {
              let t = l ? `active` : `inactive`;
              return e.enabled === l && e.phase !== t ? { ...e, phase: t } : e;
            });
          },
          l ? yt : bt,
        );
        return () => window.clearTimeout(e);
      }),
      (Fe = [l]),
      (i[23] = l),
      (i[24] = Pe),
      (i[25] = Fe)),
    (0, Y.useEffect)(Pe, Fe));
  let Ie;
  i[26] !== R ||
  i[27] !== I ||
  i[28] !== F ||
  i[29] !== V ||
  i[30] !== L ||
  i[31] !== h ||
  i[32] !== _ ||
  i[33] !== v ||
  i[34] !== be ||
  i[35] !== y
    ? ((Ie = (e) => {
        let t = v[e];
        if (F || t == null || e === R) return;
        let n = L > 0 && t.isMax;
        return (
          n
            ? k.current || ((k.current = !0), fe.current && h())
            : (k.current = !1),
          _(t),
          D({
            type: `value_preview`,
            atMax: n,
            baseOptionId: I && be != null ? be : y,
            enteredMax: n && !V,
            index: e,
            optionId: t.id,
          }),
          t
        );
      }),
      (i[26] = R),
      (i[27] = I),
      (i[28] = F),
      (i[29] = V),
      (i[30] = L),
      (i[31] = h),
      (i[32] = _),
      (i[33] = v),
      (i[34] = be),
      (i[35] = y),
      (i[36] = Ie))
    : (Ie = i[36]);
  let G = Ie,
    Le;
  i[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = () => {
        O.current != null &&
          (window.clearTimeout(O.current), (O.current = null));
      }),
      (i[37] = Le))
    : (Le = i[37]);
  let Re = Le,
    ze;
  i[38] === g
    ? (ze = i[39])
    : ((ze = () => {
        (Re(),
          (me.current = null),
          (fe.current = !1),
          (k.current = !1),
          D({ type: `pointer_up` }),
          g != null && (D({ type: `preview_canceled` }), g(null)));
      }),
      (i[38] = g),
      (i[39] = ze));
  let K = ze,
    Be;
  i[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = () => {
        (Re(), D({ type: `show_endpoint_labels` }));
      }),
      (i[40] = Be))
    : (Be = i[40]);
  let Ve = Be,
    He;
  i[41] !== v || i[42] !== C
    ? ((He = (e) =>
        v[e]?.requiresExplicitSelection && A.current !== v[e].id ? C - 1 : e),
      (i[41] = v),
      (i[42] = C),
      (i[43] = He))
    : (He = i[43]);
  let q = He,
    Ue;
  i[44] !== R ||
  i[45] !== z ||
  i[46] !== K ||
  i[47] !== F ||
  i[48] !== we ||
  i[49] !== L ||
  i[50] !== d ||
  i[51] !== C ||
  i[52] !== G
    ? ((Ue = (e) => {
        if (e.ctrlKey || F || L <= 0) return;
        (e.preventDefault(), e.stopPropagation());
        let t = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : -e.deltaY;
        `webkitDirectionInvertedFromDevice` in e &&
          e.webkitDirectionInvertedFromDevice === !0 &&
          (t *= -1);
        let n =
          e.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? t : Math.sign(t) * Pt;
        if (n === 0) return;
        let r = ge.current;
        if (
          ((e.timeStamp - r.lastEventTime > Nt ||
            Math.sign(n) !== Math.sign(r.accumulatedDelta)) &&
            (r.accumulatedDelta = 0),
          (r.lastEventTime = e.timeStamp),
          (r.accumulatedDelta += n),
          Math.abs(r.accumulatedDelta) < Pt)
        )
          return;
        let i = Math.sign(r.accumulatedDelta);
        r.accumulatedDelta -= i * Pt;
        let a = we && i > 0 ? R : Math.max(0, Math.min(R + i, C - 1));
        if (a === R) {
          r.accumulatedDelta = 0;
          return;
        }
        let o = z,
          s = G(a);
        (s != null && o != null && d?.(s, o), K());
      }),
      (i[44] = R),
      (i[45] = z),
      (i[46] = K),
      (i[47] = F),
      (i[48] = we),
      (i[49] = L),
      (i[50] = d),
      (i[51] = C),
      (i[52] = G),
      (i[53] = Ue))
    : (Ue = i[53]);
  let We = (0, Y.useEffectEvent)(Ue),
    Ge;
  i[54] === We
    ? (Ge = i[55])
    : ((Ge = () => {
        let e = de.current;
        if (e == null) return;
        let t = (e) => We(e);
        return (
          e.addEventListener(`wheel`, t, { passive: !1 }),
          () => e.removeEventListener(`wheel`, t)
        );
      }),
      (i[54] = We),
      (i[55] = Ge));
  let Ke;
  (i[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ke = []), (i[56] = Ke))
    : (Ke = i[56]),
    (0, Y.useEffect)(Ge, Ke));
  let qe, Je;
  (i[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = () => () => {
        O.current != null && window.clearTimeout(O.current);
      }),
      (Je = []),
      (i[57] = qe),
      (i[58] = Je))
    : ((qe = i[57]), (Je = i[58])),
    (0, Y.useEffect)(qe, Je));
  let Ye, Xe;
  if (
    (i[59] !== a || i[60] !== U || i[61] !== B || i[62] !== M || i[63] !== w
      ? ((Ye = () => {
          if (!a || w) {
            U.jump(B);
            return;
          }
          let e = te(U, B, M ? St : xt);
          return () => e.stop();
        }),
        (Xe = [a, U, B, M, w]),
        (i[59] = a),
        (i[60] = U),
        (i[61] = B),
        (i[62] = M),
        (i[63] = w),
        (i[64] = Ye),
        (i[65] = Xe))
      : ((Ye = i[64]), (Xe = i[65])),
    (0, Y.useEffect)(Ye, Xe),
    z == null)
  )
    return null;
  let Ze = !F && (ve || N),
    Qe = !F && M,
    $e = E.phase,
    et = !F && _e,
    lt = !F && N,
    ut = Math.max(L, 1),
    Z;
  i[66] === z.id
    ? (Z = i[67])
    : ((Z = (e) => {
        _t.has(e.key) && (A.current = z.id);
      }),
      (i[66] = z.id),
      (i[67] = Z));
  let Q;
  i[68] === K
    ? (Q = i[69])
    : ((Q = () => {
        ((A.current = null),
          K(),
          j.current != null && (D({ type: `preview_canceled` }), j.current()),
          (j.current = null));
      }),
      (i[68] = K),
      (i[69] = Q));
  let It;
  i[70] !== z.id || i[71] !== F || i[72] !== f
    ? ((It = (e) => {
        e.defaultPrevented ||
          ((fe.current = !1),
          (k.current = !1),
          F ||
            ((j.current = f ?? null),
            (A.current = z.id),
            D({ type: `pointer_down` }),
            (me.current = { x: e.clientX, y: e.clientY }),
            Re(),
            (O.current = window.setTimeout(() => {
              ((O.current = null), D({ type: `show_endpoint_labels` }));
            }, mt))));
      }),
      (i[70] = z.id),
      (i[71] = F),
      (i[72] = f),
      (i[73] = It))
    : (It = i[73]);
  let Lt;
  i[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Lt = (e) => {
        e.buttons !== 0 && (fe.current = !0);
      }),
      (i[74] = Lt))
    : (Lt = i[74]);
  let Rt;
  i[75] !== F || i[76] !== L || i[77] !== g || i[78] !== v || i[79] !== q
    ? ((Rt = (e) => {
        if ((e.stopPropagation(), !F && e.buttons === 0 && g != null)) {
          let t = e.currentTarget.getBoundingClientRect(),
            n = Math.round(((e.clientX - t.left) / t.width) * L),
            r = v[q(n)];
          g(r?.isLocked ? r.id : null);
        }
        if (!F && e.buttons !== 0) {
          let t = me.current;
          (t != null &&
            (e.clientX - t.x) ** 2 + (e.clientY - t.y) ** 2 >= ht ** 2 &&
            Ve(),
            D({ type: `pointer_move` }));
        }
      }),
      (i[75] = F),
      (i[76] = L),
      (i[77] = g),
      (i[78] = v),
      (i[79] = q),
      (i[80] = Rt))
    : (Rt = i[80]);
  let zt;
  i[81] !== N || i[82] !== g
    ? ((zt = () => {
        N || g?.(null);
      }),
      (i[81] = N),
      (i[82] = g),
      (i[83] = zt))
    : (zt = i[83]);
  let Bt;
  i[84] !== z || i[85] !== K || i[86] !== d
    ? ((Bt = () => {
        ((j.current = null),
          z.isLocked && A.current === z.id && d?.(z, z),
          queueMicrotask(() => {
            A.current = null;
          }),
          K());
      }),
      (i[84] = z),
      (i[85] = K),
      (i[86] = d),
      (i[87] = Bt))
    : (Bt = i[87]);
  let Vt;
  i[88] !== q || i[89] !== G
    ? ((Vt = (e) => {
        let t = e[0];
        t != null && G(q(t));
      }),
      (i[88] = q),
      (i[89] = G),
      (i[90] = Vt))
    : (Vt = i[90]);
  let Ht;
  i[91] !== K || i[92] !== d || i[93] !== v || i[94] !== q
    ? ((Ht = (e) => {
        let t = v[q(e.at(0) ?? -1)],
          n = v.find((e) => {
            let { id: t } = e;
            return t === A.current;
          });
        (t != null && n != null && t.id !== n.id && d?.(t, n),
          (A.current = null),
          K());
      }),
      (i[91] = K),
      (i[92] = d),
      (i[93] = v),
      (i[94] = q),
      (i[95] = Ht))
    : (Ht = i[95]);
  let Ut;
  i[96] === R ? (Ut = i[97]) : ((Ut = [R]), (i[96] = R), (i[97] = Ut));
  let Wt = S === -1 ? `none` : Ee,
    Gt;
  i[98] === Wt
    ? (Gt = i[99])
    : ((Gt = { clipPath: Wt }), (i[98] = Wt), (i[99] = Gt));
  let Kt;
  i[100] === Oe
    ? (Kt = i[101])
    : ((Kt = { transform: Oe }), (i[100] = Oe), (i[101] = Kt));
  let qt;
  i[102] !== a ||
  i[103] !== Me ||
  i[104] !== E.enabled ||
  i[105] !== E.phase ||
  i[106] !== E.sequence ||
  i[107] !== H ||
  i[108] !== P ||
  i[109] !== w ||
  i[110] !== x
    ? ((qt = H
        ? (0, X.jsxs)(
            o.span,
            {
              animate: { opacity: 1 },
              className: J.MaxEffects,
              exit: { opacity: 0 },
              initial: { opacity: 0 },
              style: { transform: Me },
              transition: w ? Mt : xt,
              children: [
                (0, X.jsx)(ye, {
                  active: a,
                  reveal: !w && P > 0,
                  shouldReduceMotion: w,
                }),
                (0, X.jsx)(n, {
                  children:
                    !E.enabled && !w
                      ? (0, X.jsx)(
                          o.span,
                          {
                            animate: {
                              opacity: 1,
                              transition: E.phase === `exiting` ? Et : Ct,
                              x: 0,
                            },
                            className: J.ParticleTransition,
                            exit: { opacity: 0, transition: Dt, x: -110 },
                            initial: x
                              ? {
                                  opacity: 0,
                                  x: E.phase === `exiting` ? 28 : 0,
                                }
                              : !1,
                            children: (0, X.jsx)(Ae, { animationActive: a }),
                          },
                          `max-particles-${E.sequence}`,
                        )
                      : null,
                }),
              ],
            },
            `max-effects`,
          )
        : null),
      (i[102] = a),
      (i[103] = Me),
      (i[104] = E.enabled),
      (i[105] = E.phase),
      (i[106] = E.sequence),
      (i[107] = H),
      (i[108] = P),
      (i[109] = w),
      (i[110] = x),
      (i[111] = qt))
    : (qt = i[111]);
  let Jt;
  i[112] === qt
    ? (Jt = i[113])
    : ((Jt = (0, X.jsx)(n, { initial: !1, children: qt })),
      (i[112] = qt),
      (i[113] = Jt));
  let Yt;
  i[114] !== Kt || i[115] !== Jt
    ? ((Yt = (0, X.jsx)(o.span, {
        "aria-hidden": !0,
        className: J.Range,
        style: Kt,
        children: Jt,
      })),
      (i[114] = Kt),
      (i[115] = Jt),
      (i[116] = Yt))
    : (Yt = i[116]);
  let Xt;
  i[117] !== a ||
  i[118] !== je ||
  i[119] !== B ||
  i[120] !== E.enabled ||
  i[121] !== E.sequence ||
  i[122] !== H ||
  i[123] !== w ||
  i[124] !== x
    ? ((Xt =
        E.enabled && !w
          ? (0, X.jsx)(
              o.span,
              {
                animate: { opacity: 1 },
                className: J.FastParticleClip,
                exit: { opacity: 0, transition: H ? Tt : kt },
                initial: { opacity: 0 },
                style: { clipPath: je },
                transition: H ? wt : Ot,
                children: (0, X.jsx)(ce, {
                  animationActive: a,
                  initialStartPercent: x ? B : 0,
                }),
              },
              `fast-particles-${E.sequence}`,
            )
          : null),
      (i[117] = a),
      (i[118] = je),
      (i[119] = B),
      (i[120] = E.enabled),
      (i[121] = E.sequence),
      (i[122] = H),
      (i[123] = w),
      (i[124] = x),
      (i[125] = Xt))
    : (Xt = i[125]);
  let Zt;
  i[126] === Xt
    ? (Zt = i[127])
    : ((Zt = (0, X.jsx)(n, { initial: !1, children: Xt })),
      (i[126] = Xt),
      (i[127] = Zt));
  let Qt;
  if (i[128] !== R || i[129] !== L || i[130] !== v || i[131] !== C) {
    let e;
    (i[133] !== R || i[134] !== L
      ? ((e = (e, t) =>
          (0, X.jsx)(
            `span`,
            {
              className: J.Tick,
              "data-locked": e.isLocked,
              "data-selected": t <= R,
              style: { left: ot(L === 0 ? 0 : (t / L) * 100) },
              children: e.isLocked
                ? (0, X.jsx)(`span`, {
                    className: `absolute inset-0 flex items-center justify-center`,
                    children: (0, X.jsx)(ee, {}),
                  })
                : null,
            },
            e.id,
          )),
        (i[133] = R),
        (i[134] = L),
        (i[135] = e))
      : (e = i[135]),
      (Qt = v.slice(0, C).map(e)),
      (i[128] = R),
      (i[129] = L),
      (i[130] = v),
      (i[131] = C),
      (i[132] = Qt));
  } else Qt = i[132];
  let $t;
  i[136] === Qt
    ? ($t = i[137])
    : (($t = (0, X.jsx)(`div`, { className: J.TickRail, children: Qt })),
      (i[136] = Qt),
      (i[137] = $t));
  let en;
  i[138] !== Gt || i[139] !== Yt || i[140] !== Zt || i[141] !== $t
    ? ((en = (0, X.jsxs)(ft, {
        className: J.Track,
        style: Gt,
        children: [Yt, Zt, $t],
      })),
      (i[138] = Gt),
      (i[139] = Yt),
      (i[140] = Zt),
      (i[141] = $t),
      (i[142] = en))
    : (en = i[142]);
  let $;
  if (
    i[143] !== a ||
    i[144] !== z ||
    i[145] !== F ||
    i[146] !== L ||
    i[147] !== d ||
    i[148] !== v ||
    i[149] !== C ||
    i[150] !== G
  ) {
    let e;
    (i[152] !== a ||
    i[153] !== z ||
    i[154] !== F ||
    i[155] !== L ||
    i[156] !== d ||
    i[157] !== C ||
    i[158] !== G
      ? ((e = (e, t) =>
          (0, X.jsx)(
            `button`,
            {
              className: r(J.ThumbScale, J.ExplicitOption),
              "aria-label": e.label,
              "aria-pressed": z.id === e.id,
              "data-selected": z.id === e.id,
              disabled: !a || F,
              onClick: (e) => {
                e.stopPropagation();
                let n = G(C + t);
                n != null && d?.(n, z);
              },
              onPointerDown: tt,
              style: { left: ot(((C + t) / L) * 100) },
              tabIndex: -1,
              type: `button`,
              children: (0, X.jsx)(`span`, {
                className: J.Thumb,
                children: (0, X.jsx)(`span`, {
                  className: `flex size-full items-center justify-center`,
                  children: e.icon,
                }),
              }),
            },
            e.id,
          )),
        (i[152] = a),
        (i[153] = z),
        (i[154] = F),
        (i[155] = L),
        (i[156] = d),
        (i[157] = C),
        (i[158] = G),
        (i[159] = e))
      : (e = i[159]),
      ($ = v.slice(C).map(e)),
      (i[143] = a),
      (i[144] = z),
      (i[145] = F),
      (i[146] = L),
      (i[147] = d),
      (i[148] = v),
      (i[149] = C),
      (i[150] = G),
      (i[151] = $));
  } else $ = i[151];
  let tn;
  i[160] === Ne
    ? (tn = i[161])
    : ((tn = { left: Ne }), (i[160] = Ne), (i[161] = tn));
  let nn;
  i[162] !== V || i[163] !== P || i[164] !== w
    ? ((nn =
        V && P > 0 && !w
          ? (0, X.jsx)(`span`, {
              className: J.MaxBurst,
              "data-model-picker-power-slider-max-burst": !0,
              children: (0, X.jsx)(pe, {}, P),
            })
          : null),
      (i[162] = V),
      (i[163] = P),
      (i[164] = w),
      (i[165] = nn))
    : (nn = i[165]);
  let rn = !w && Ze ? pt : 1,
    an;
  i[166] === rn
    ? (an = i[167])
    : ((an = { scale: rn }), (i[166] = rn), (i[167] = an));
  let on = w ? Mt : Ze ? At : jt,
    sn;
  i[168] !== z.icon || i[169] !== z.isLocked
    ? ((sn =
        (z.icon != null || z.isLocked) &&
        (0, X.jsx)(`span`, {
          className: `flex size-full items-center justify-center`,
          children: z.isLocked ? (0, X.jsx)(ee, {}) : z.icon,
        })),
      (i[168] = z.icon),
      (i[169] = z.isLocked),
      (i[170] = sn))
    : (sn = i[170]);
  let cn;
  i[171] === sn
    ? (cn = i[172])
    : ((cn = (0, X.jsx)(`span`, { className: J.Thumb, children: sn })),
      (i[171] = sn),
      (i[172] = cn));
  let ln;
  i[173] !== an || i[174] !== on || i[175] !== cn
    ? ((ln = (0, X.jsx)(o.span, {
        animate: an,
        className: J.ThumbSpring,
        initial: !1,
        transition: on,
        children: cn,
      })),
      (i[173] = an),
      (i[174] = on),
      (i[175] = cn),
      (i[176] = ln))
    : (ln = i[176]);
  let un;
  i[177] !== tn || i[178] !== nn || i[179] !== ln
    ? ((un = (0, X.jsx)(`div`, {
        "aria-hidden": !0,
        className: J.VisualThumbRail,
        children: (0, X.jsxs)(o.span, {
          className: J.ThumbScale,
          style: tn,
          children: [nn, ln],
        }),
      })),
      (i[177] = tn),
      (i[178] = nn),
      (i[179] = ln),
      (i[180] = un))
    : (un = i[180]);
  let dn;
  i[181] === F
    ? (dn = i[182])
    : ((dn = () => {
        F || D({ type: `thumb_hover`, hovered: !0 });
      }),
      (i[181] = F),
      (i[182] = dn));
  let fn;
  i[183] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fn = () => {
        D({ type: `thumb_hover`, hovered: !1 });
      }),
      (i[183] = fn))
    : (fn = i[183]);
  let pn;
  i[184] !== K || i[185] !== dn
    ? ((pn = (0, X.jsx)(t, {
        "aria-hidden": !0,
        className: J.ThumbInput,
        onBlur: K,
        onPointerEnter: dn,
        onPointerLeave: fn,
        tabIndex: -1,
      })),
      (i[184] = K),
      (i[185] = dn),
      (i[186] = pn))
    : (pn = i[186]);
  let mn;
  i[187] !== K ||
  i[188] !== l ||
  i[189] !== E.phase ||
  i[190] !== F ||
  i[191] !== H ||
  i[192] !== w ||
  i[193] !== Qe ||
  i[194] !== et ||
  i[195] !== lt ||
  i[196] !== ut ||
  i[197] !== Z ||
  i[198] !== Q ||
  i[199] !== It ||
  i[200] !== Rt ||
  i[201] !== zt ||
  i[202] !== Bt ||
  i[203] !== Vt ||
  i[204] !== Ht ||
  i[205] !== Ut ||
  i[206] !== en ||
  i[207] !== $ ||
  i[208] !== un ||
  i[209] !== pn
    ? ((mn = (0, X.jsxs)(s, {
        className: J.Root,
        "data-dragging": Qe,
        "data-fast-mode": l,
        "data-fast-mode-dot-transition": $e,
        "data-highlighted": H,
        "data-endpoint-labels-visible": et,
        "data-pointer-down": lt,
        "data-reduced-motion": w,
        dir: `ltr`,
        disabled: F,
        max: ut,
        min: 0,
        onClick: nt,
        onKeyDownCapture: Z,
        onLostPointerCapture: K,
        onPointerCancel: Q,
        onPointerDown: It,
        onPointerMoveCapture: Lt,
        onPointerMove: Rt,
        onPointerLeave: zt,
        onPointerUp: Bt,
        onValueChange: Vt,
        onValueCommit: Ht,
        step: 1,
        ref: de,
        value: Ut,
        children: [en, $, un, pn],
      })),
      (i[187] = K),
      (i[188] = l),
      (i[189] = E.phase),
      (i[190] = F),
      (i[191] = H),
      (i[192] = w),
      (i[193] = Qe),
      (i[194] = et),
      (i[195] = lt),
      (i[196] = ut),
      (i[197] = Z),
      (i[198] = Q),
      (i[199] = It),
      (i[200] = Rt),
      (i[201] = zt),
      (i[202] = Bt),
      (i[203] = Vt),
      (i[204] = Ht),
      (i[205] = Ut),
      (i[206] = en),
      (i[207] = $),
      (i[208] = un),
      (i[209] = pn),
      (i[210] = mn))
    : (mn = i[210]);
  let hn;
  return (
    i[211] !== u || i[212] !== mn
      ? ((hn = (0, X.jsx)(`div`, {
          className: J.Container,
          "data-keyboard-focused": u,
          "data-model-picker-power-slider": ``,
          children: mn,
        })),
        (i[211] = u),
        (i[212] = mn),
        (i[213] = hn))
      : (hn = i[213]),
    hn
  );
}
function tt(e) {
  e.preventDefault();
}
function nt(e) {
  return e.stopPropagation();
}
function rt(e) {
  let { requiresExplicitSelection: t } = e;
  return !t;
}
function it(e) {
  let { requiresExplicitSelection: t } = e;
  return t;
}
function at(e, t) {
  switch (t.type) {
    case `pointer_down`:
      return {
        ...e,
        areEndpointLabelsVisible: !1,
        isDragging: !1,
        isPointerDown: !0,
      };
    case `pointer_move`:
      return e.isPointerDown && !e.isDragging ? { ...e, isDragging: !0 } : e;
    case `pointer_up`:
      return {
        ...e,
        areEndpointLabelsVisible: !1,
        isDragging: !1,
        isPointerDown: !1,
        isThumbHovered: !1,
      };
    case `preview_canceled`:
      return {
        ...e,
        previewBaseOptionId: null,
        previewIndex: null,
        previewOptionIds: [],
      };
    case `preview_acknowledged`: {
      let n = e.previewOptionIds.indexOf(t.optionId),
        r = n === -1 ? [] : e.previewOptionIds.slice(n + 1);
      return {
        ...e,
        previewBaseOptionId: r.length === 0 ? null : t.optionId,
        previewIndex: r.length === 0 ? null : e.previewIndex,
        previewOptionIds: r,
      };
    }
    case `show_endpoint_labels`:
      return e.isPointerDown && !e.areEndpointLabelsVisible
        ? { ...e, areEndpointLabelsVisible: !0 }
        : e;
    case `thumb_hover`:
      return { ...e, isThumbHovered: t.hovered };
    case `value_preview`:
      return {
        ...e,
        maxBurstKey: t.enteredMax
          ? e.maxBurstKey + 1
          : t.atMax
            ? e.maxBurstKey
            : 0,
        previewBaseOptionId: t.baseOptionId,
        previewIndex: t.index,
        previewOptionIds:
          e.previewBaseOptionId == null
            ? [t.optionId]
            : [...e.previewOptionIds, t.optionId],
      };
  }
}
function ot(e) {
  return `calc(${e}% + ${ut(e)}px)`;
}
function st(e, t, n = 1) {
  if (t <= 0) return `translateX(${-100 * n}%)`;
  let r = lt(e, t);
  return `translateX(calc(${(e - 100) * n}% + ${r * n}px))`;
}
function ct(e, t) {
  let n = lt(e, t);
  return `inset(0 calc(${100 - e}% - ${n}px) 0 0)`;
}
function lt(e, t) {
  if (t <= 0) return 0;
  let n = 100 / t,
    r = Math.min(e / n, (100 - e) / n, 1);
  return ut(e) * r;
}
function ut(e) {
  let t = vt / 2 - Z;
  return t - (e / 50) * t;
}
var dt,
  Y,
  X,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  Z,
  yt,
  bt,
  xt,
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
  Ft;
function Q() {
  return (Q = e(() => {
    ((dt = _()),
      g(),
      c(),
      a(),
      v(),
      re(),
      l(),
      d(),
      h(),
      (Y = u()),
      y(),
      k(),
      he(),
      B(),
      Me(),
      $e(),
      (X = f()),
      (ft = o.create(i)),
      (pt = 32 / 28),
      (mt = 150),
      (ht = 4),
      (gt = 0.1),
      (_t = new Set([
        `ArrowDown`,
        `ArrowLeft`,
        `ArrowRight`,
        `ArrowUp`,
        `End`,
        `Home`,
        `PageDown`,
        `PageUp`,
      ])),
      (vt = 28),
      (Z = 1),
      (yt = 1200),
      (bt = 350),
      (xt = { duration: 0.3, ease: [0.23, 1, 0.32, 1] }),
      (St = { duration: 0.15, ease: [0.23, 1, 0.32, 1] }),
      (Ct = { delay: 0.15, duration: 0.35, ease: [0.42, 0, 0.58, 1] }),
      (wt = { duration: 0.25, ease: [0.42, 0, 1, 1] }),
      (Tt = { delay: 0.1, duration: 0.3, ease: `linear` }),
      (Et = {
        opacity: { delay: 0.05, duration: 0.5, ease: `linear` },
        x: { delay: 0.05, duration: 0.5, ease: `easeOut` },
      }),
      (Dt = {
        opacity: { delay: 1, duration: 0.55, ease: [0.42, 0, 1, 1] },
        x: { delay: 0.2, duration: 1.35, ease: [0.42, 0, 1, 1] },
      }),
      (Ot = { duration: 0.08, ease: [0.42, 0, 0.58, 1] }),
      (kt = { duration: 0.25, ease: [0.42, 0, 0.58, 1] }),
      (At = { type: `spring`, stiffness: 420, damping: 38, mass: 1 }),
      (jt = { type: `spring`, stiffness: 220, damping: 26, mass: 1 }),
      (Mt = { duration: 0 }),
      (Nt = 160),
      (Pt = 30),
      (Ft = {
        areEndpointLabelsVisible: !1,
        isDragging: !1,
        isPointerDown: !1,
        isThumbHovered: !1,
        maxBurstKey: 0,
        previewBaseOptionId: null,
        previewIndex: null,
        previewOptionIds: [],
      }));
  }))();
}
Q();
export { et as ModelPickerPowerSliderImpl };
//# sourceMappingURL=impl-7450b27aa6bf.js.map
