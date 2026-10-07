import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  BT as n,
  Hcn as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  Stn as c,
  Ucn as l,
  ZS as u,
  cfn as d,
  dE as f,
  eC as p,
  eln as m,
  pE as ee,
  sfn as h,
  tC as g,
  xtn as _,
  zT as te,
} from "./app-shared-122c56612a72.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((v = `_scene_tw1kb_2`),
      (y = `_sky_tw1kb_11`),
      (b = `_stars_tw1kb_23`),
      (x = `_halo_tw1kb_34`),
      (S = `_horizon_tw1kb_51`),
      (C = `_reflection_tw1kb_59`),
      (w = `_sun_tw1kb_70`),
      (T = `_crop_tw1kb_80`),
      (E = `_disc_tw1kb_86`),
      (D = `_sunrise_tw1kb_249`),
      (O = `_announcement_tw1kb_94`),
      (k = `_announce_tw1kb_94`),
      (A = `_title_tw1kb_104`),
      (j = `_description_tw1kb_111`),
      (M = `_departing_tw1kb_120`),
      (N = `_glint_tw1kb_133`),
      (P = {
        scene: v,
        sky: y,
        "sky-enter": `_sky-enter_tw1kb_249`,
        stars: b,
        halo: x,
        horizon: S,
        reflection: C,
        sun: w,
        crop: T,
        disc: E,
        sunrise: D,
        announcement: O,
        announce: k,
        title: A,
        description: j,
        departing: M,
        "sky-leave": `_sky-leave_tw1kb_249`,
        glint: N,
      }));
  }))();
}
function I(e) {
  let o = (0, R.c)(54),
    { onClose: s, getTargetElement: l, onCloseAutoFocus: d } = e,
    f = n(),
    m = ee(),
    h = (0, z.useRef)(null),
    g = (0, z.useRef)(null),
    _ = (0, z.useRef)(!1),
    [te, v] = (0, z.useState)(!1),
    [y, b] = (0, z.useState)(null),
    [x, S] = (0, z.useState)(!1),
    C;
  o[0] === s
    ? (C = o[1])
    : ((C = function () {
        _.current || ((_.current = !0), s());
      }),
      (o[0] = s),
      (o[1] = C));
  let w = C,
    T;
  o[2] !== w || o[3] !== y
    ? ((T = () => {
        (document.hidden || y != null) && w();
      }),
      (o[2] = w),
      (o[3] = y),
      (o[4] = T))
    : (T = o[4]);
  let E = (0, z.useEffectEvent)(T),
    D;
  o[5] === E
    ? (D = o[6])
    : ((D = () => (
        (_.current = !1),
        document.addEventListener(`visibilitychange`, E),
        window.addEventListener(`resize`, E),
        () => {
          ((_.current = !0),
            document.removeEventListener(`visibilitychange`, E),
            window.removeEventListener(`resize`, E));
        }
      )),
      (o[5] = E),
      (o[6] = D));
  let O;
  (o[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = []), (o[7] = O))
    : (O = o[7]),
    (0, z.useEffect)(D, O));
  let k;
  o[8] !== w || o[9] !== l || o[10] !== f || o[11] !== m
    ? ((k = function () {
        let e = l(),
          t = h.current,
          n = g.current;
        if (f || t == null || n == null || !e?.isConnected) {
          w();
          return;
        }
        let r = t.getBoundingClientRect(),
          i = e.getBoundingClientRect();
        if (r.width <= 0 || i.width <= 0 || i.height <= 0) {
          w();
          return;
        }
        let a = n.getBoundingClientRect(),
          o = e.tagName.toLowerCase() === `svg`,
          s = i.left + i.width / 2,
          c = i.top + i.height * (o ? 0.622125 : 0.5),
          u = (s - r.left - r.width / 2) / m,
          d = (c - r.top - r.height / 2) / m,
          p = (o ? i.width * 0.4375 : 8.75 * m) / r.width,
          ee = Math.min(85, Math.max(20, (r.top - a.top) / m - 50)),
          _ = Array.from({ length: 61 }, (e, t) => {
            let n = t / 60,
              r = ae(L((n - 0.16) / 0.84)),
              i = 1 - (1 - L(n / 0.88)) ** 3;
            return {
              x: u * r,
              y: d * r - ee * 4 * r * (1 - r),
              scale: Math.exp(Math.log(p) * i),
            };
          });
        b({
          x: _.map(ie),
          y: _.map(re),
          scale: _.map(ne),
          targetX: (s - a.left) / m,
          targetY: (c - a.top) / m,
          zoom: m,
        });
      }),
      (o[8] = w),
      (o[9] = l),
      (o[10] = f),
      (o[11] = m),
      (o[12] = k))
    : (k = o[12]);
  let A = k,
    j;
  o[13] === w
    ? (j = o[14])
    : ((j = (e) => {
        e || w();
      }),
      (o[13] = w),
      (o[14] = j));
  let M;
  o[15] === d
    ? (M = o[16])
    : ((M = {
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), d());
        },
      }),
      (o[15] = d),
      (o[16] = M));
  let N = y != null && P.departing,
    F;
  o[17] === N
    ? (F = o[18])
    : ((F = r(P.scene, `select-none`, N)), (o[17] = N), (o[18] = F));
  let I;
  o[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = r(P.sky, `pointer-events-none`)), (o[19] = I))
    : (I = o[19]);
  let V;
  o[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, B.jsxs)(`div`, {
        className: I,
        "aria-hidden": !0,
        children: [
          (0, B.jsx)(`div`, { className: P.stars }),
          (0, B.jsx)(`div`, { className: P.halo }),
          (0, B.jsx)(`div`, { className: P.horizon }),
          (0, B.jsx)(`div`, { className: P.reflection }),
        ],
      })),
      (o[20] = V))
    : (V = o[20]);
  let H;
  o[21] !== x ||
  o[22] !== w ||
  o[23] !== y ||
  o[24] !== l ||
  o[25] !== f ||
  o[26] !== m
    ? ((H =
        !x &&
        (0, B.jsx)(c.div, {
          ref: h,
          className: r(P.sun, `pointer-events-none`),
          animate:
            y == null
              ? { x: 0, y: 0, scale: 1 }
              : { x: y.x, y: y.y, scale: y.scale },
          "aria-hidden": !0,
          initial: !1,
          onAnimationComplete: () => {
            y != null &&
              !_.current &&
              (f || y.zoom !== m || !l()?.isConnected ? w() : S(!0));
          },
          transition: {
            duration: f || y?.zoom !== m ? 0 : 1.9,
            ease: `linear`,
          },
          children: (0, B.jsx)(`div`, {
            className: P.crop,
            children: (0, B.jsx)(`div`, {
              className: P.disc,
              onAnimationEnd: () => v(!0),
            }),
          }),
        })),
      (o[21] = x),
      (o[22] = w),
      (o[23] = y),
      (o[24] = l),
      (o[25] = f),
      (o[26] = m),
      (o[27] = H))
    : (H = o[27]);
  let U;
  o[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = r(P.announcement, `flex flex-col items-center`)), (o[28] = U))
    : (U = o[28]);
  let W;
  o[29] === A
    ? (W = o[30])
    : ((W = (e) => {
        (e.preventDefault(), A());
      }),
      (o[29] = A),
      (o[30] = W));
  let G;
  o[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, B.jsx)(p, {
        className: P.title,
        children: (0, B.jsx)(a, {
          id: `chatgpt.daybreak.welcome.title`,
          defaultMessage: `Welcome to Daybreak`,
          description: `Heading of the optional welcome shown when turning on Daybreak for security work`,
        }),
      })),
      (o[31] = G))
    : (G = o[31]);
  let K;
  o[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, B.jsx)(t, {
        className: P.description,
        children: (0, B.jsx)(a, {
          id: `chatgpt.daybreak.welcome.description`,
          defaultMessage: `Daybreak unlocks more permissive cybersecurity capabilities for approved security work. Access is checked when you send a request.`,
          description: `Daybreak welcome explains the capability and that turning on the setting does not itself grant access`,
        }),
      })),
      (o[32] = K))
    : (K = o[32]);
  let q = y != null || (!te && !f),
    J;
  o[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, B.jsx)(a, {
        id: `chatgpt.daybreak.welcome.explore`,
        defaultMessage: `Start exploring`,
        description: `Finish the Daybreak welcome and return to the Work model selector`,
      })),
      (o[33] = J))
    : (J = o[33]);
  let Y;
  o[34] === q
    ? (Y = o[35])
    : ((Y = (0, B.jsx)(i, {
        color: `mediaSolid`,
        disabled: q,
        size: `beaconAction`,
        type: `submit`,
        children: J,
      })),
      (o[34] = q),
      (o[35] = Y));
  let X;
  o[36] !== W || o[37] !== Y
    ? ((X = (0, B.jsxs)(`form`, {
        className: U,
        onSubmit: W,
        children: [G, K, Y],
      })),
      (o[36] = W),
      (o[37] = Y),
      (o[38] = X))
    : (X = o[38]);
  let Z;
  o[39] !== x || o[40] !== w || o[41] !== y || o[42] !== f
    ? ((Z =
        x &&
        y != null &&
        (0, B.jsx)(c.div, {
          className: P.glint,
          animate: {
            opacity: [0, 1, 1, 0.9, 0.45, 0],
            scale: [0.08, 0.6, 1, 0.42, 0.06, 0],
          },
          "aria-hidden": !0,
          initial: { opacity: 0, scale: 0 },
          onAnimationComplete: w,
          style: { left: y.targetX - 14, top: y.targetY - 18 },
          transition: {
            duration: +!f,
            times: [0, 0.12, 0.24, 0.48, 0.72, 1],
            ease: `easeOut`,
          },
        })),
      (o[39] = x),
      (o[40] = w),
      (o[41] = y),
      (o[42] = f),
      (o[43] = Z))
    : (Z = o[43]);
  let Q;
  o[44] !== f || o[45] !== H || o[46] !== X || o[47] !== Z || o[48] !== F
    ? ((Q = (0, B.jsxs)(`div`, {
        ref: g,
        className: F,
        "data-reduced-motion": f,
        children: [V, H, X, Z],
      })),
      (o[44] = f),
      (o[45] = H),
      (o[46] = X),
      (o[47] = Z),
      (o[48] = F),
      (o[49] = Q))
    : (Q = o[49]);
  let $;
  return (
    o[50] !== Q || o[51] !== j || o[52] !== M
      ? (($ = (0, B.jsx)(u, {
          open: !0,
          onOpenChange: j,
          contentClassName: `overflow-hidden`,
          contentProps: M,
          showDialogClose: !1,
          shouldIgnoreClickOutside: !0,
          unstyledContent: !0,
          viewportSized: !0,
          children: Q,
        })),
        (o[50] = Q),
        (o[51] = j),
        (o[52] = M),
        (o[53] = $))
      : ($ = o[53]),
    $
  );
}
function ne(e) {
  return e.scale;
}
function re(e) {
  return e.y;
}
function ie(e) {
  return e.x;
}
function L(e) {
  return Math.max(0, Math.min(1, e));
}
function ae(e) {
  return e < 0.5 ? 4 * e ** 3 : 1 - (-2 * e + 2) ** 3 / 2;
}
var R, z, B;
function V() {
  return (V = e(() => {
    ((R = h()), l(), _(), (z = d()), o(), f(), s(), g(), te(), F(), (B = m()));
  }))();
}
V();
export { I as DaybreakWelcomeAnimation };
//# sourceMappingURL=welcome-animation-537f183c8e3b.js.map
