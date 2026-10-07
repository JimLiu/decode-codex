import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  BT as n,
  GJt as r,
  Hcn as i,
  KJt as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Stn as u,
  Ucn as d,
  Y5t as f,
  _tn as p,
  cfn as m,
  eA as h,
  eln as g,
  f7t as _,
  fP as v,
  gtn as y,
  htn as b,
  m7t as x,
  mP as S,
  n7t as C,
  sfn as w,
  vtn as T,
  xtn as E,
  y7t as D,
  zT as O,
} from "./app-shared-122c56612a72.js";
import {
  $gt as k,
  Cgt as ee,
  G_ as te,
  Qgt as A,
  W_ as j,
  Xgt as M,
  YAn as N,
  Ygt as P,
  ZAn as F,
  Zgt as ne,
  a_t as I,
  e_t as L,
  i_t as R,
  n_t as z,
  t_t as re,
  wgt as B,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as V,
  t as H,
} from "./use-realtime-voice-native-overlay-transition-enabled-3443faaa036e.js";
import {
  i as U,
  n as W,
  r as ie,
  t as ae,
} from "./realtime-voice-motion-1152410890e5.js";
import {
  a as G,
  i as oe,
  n as se,
  r as ce,
  t as le,
} from "./realtime-voice-stage-layout-cbd1d7be3317.js";
function K(e, t, n) {
  let r = Math.max(0, e);
  if (r >= 1125) return n;
  if (r <= J) {
    let e = r / J,
      n = e ** 2 * (3 - 2 * e);
    return t + (pe - t) * n;
  }
  let i = pe / n;
  if (r <= fe) {
    let e = de / 1e3,
      a = J / 1e3,
      o = t / n,
      s = Math.max(1 - i, 1e-4),
      c = (_e * e) / s,
      l = ((6 * (o - i)) / a ** 2) * (e ** 2 / s),
      u = (-2 * me * Y * _e * e ** 2) / s,
      d = l / 2,
      f = 1 - d,
      p = c - 2 * d,
      m = u - 2 * d,
      h = p - 3 * f,
      g = (m - 6 * f - 6 * h) / 2,
      _ = h - 2 * g,
      v = f - g - _,
      y = (r - J) / de,
      b = y ** 2 * (g * y ** 3 + _ * y ** 2 + v * y + d);
    return n * (i + (1 - i) * b);
  }
  let a = (r - fe) / 1e3;
  return n * (1 + Math.exp(-0.68 * Y * a) * (_e / X) * Math.sin(X * a));
}
function q(e) {
  let t = Math.min(1, Math.max(0, (e - J) / de));
  return t ** 3 * (t * (t * 6 - 15) + 10);
}
var ue, J, de, fe, pe, me, he, Y, X, ge, _e;
function ve() {
  return (ve = e(() => {
    ((ue = 1125),
      (J = 325),
      (de = 195),
      (fe = 520),
      (pe = 12),
      (me = 0.68),
      (he = 1088 / fe),
      (Y = 2 * Math.PI * he),
      (X = Y * Math.sqrt(1 - me ** 2)),
      (ge = Math.atan(X / (me * Y)) / X),
      (_e =
        0.06000000000000005 /
        ((Math.exp(-0.68 * Y * ge) * Math.sin(X * ge)) / X)));
  }))();
}
function ye(e) {
  let t = (0, Ce.c)(63),
    {
      isConnecting: n,
      onHandoffComplete: r,
      orb: a,
      orbDiameter: o,
      reduceMotion: s,
    } = e,
    c = (0, Z.useRef)(null),
    l = (0, Z.useRef)(!1),
    d = (0, Z.useRef)(!1),
    f = T(+!n),
    p = T(50),
    m;
  t[0] !== f || t[1] !== o || t[2] !== p
    ? ((m = () => K(f.get() * ue, p.get(), o)),
      (t[0] = f),
      (t[1] = o),
      (t[2] = p),
      (t[3] = m))
    : (m = t[3]);
  let h = y(m),
    g = y(f, xe),
    _ = y(g, be),
    v;
  t[4] === o ? (v = t[5]) : ((v = (e) => e / o), (t[4] = o), (t[5] = v));
  let b = y(h, v),
    x;
  t[6] !== h || t[7] !== p
    ? ((x = () => h.get() / p.get()), (t[6] = h), (t[7] = p), (t[8] = x))
    : (x = t[8]);
  let S = y(x),
    C;
  t[9] !== f || t[10] !== n || t[11] !== r || t[12] !== s
    ? ((C = () => {
        n || (!s && f.get() < 1) || l.current || ((l.current = !0), r?.());
      }),
      (t[9] = f),
      (t[10] = n),
      (t[11] = r),
      (t[12] = s),
      (t[13] = C))
    : (C = t[13]);
  let w = C,
    E = (0, Z.useEffectEvent)(w),
    D;
  t[14] !== E || t[15] !== n
    ? ((D = () => {
        if (n) return;
        let e = requestAnimationFrame(E);
        return () => {
          cancelAnimationFrame(e);
        };
      }),
      (t[14] = E),
      (t[15] = n),
      (t[16] = D))
    : (D = t[16]);
  let O;
  (t[17] === n ? (O = t[18]) : ((O = [n]), (t[17] = n), (t[18] = O)),
    (0, Z.useEffect)(D, O));
  let k;
  t[19] === o
    ? (k = t[20])
    : ((k = { height: o, width: o }), (t[19] = o), (t[20] = k));
  let ee = s ? ie : W,
    te = n && `pointer-events-none`,
    A;
  t[21] === te
    ? (A = t[22])
    : ((A = i(`absolute inset-0`, te)), (t[21] = te), (t[22] = A));
  let j;
  t[23] !== g || t[24] !== b
    ? ((j = { opacity: g, scale: b }), (t[23] = g), (t[24] = b), (t[25] = j))
    : (j = t[25]);
  let M;
  t[26] !== a || t[27] !== A || t[28] !== j
    ? ((M = (0, Q.jsx)(u.div, { className: A, style: j, children: a })),
      (t[26] = a),
      (t[27] = A),
      (t[28] = j),
      (t[29] = M))
    : (M = t[29]);
  let N;
  t[30] !== _ || t[31] !== S
    ? ((N = { opacity: _, scale: S }), (t[30] = _), (t[31] = S), (t[32] = N))
    : (N = t[32]);
  let P;
  t[33] === s
    ? (P = t[34])
    : ((P = (0, Q.jsx)(Se, { ref: c, reduceMotion: s })),
      (t[33] = s),
      (t[34] = P));
  let F;
  t[35] !== N || t[36] !== P
    ? ((F = (0, Q.jsx)(u.div, {
        className: `pointer-events-none absolute inset-0 flex items-center justify-center`,
        style: N,
        children: P,
      })),
      (t[35] = N),
      (t[36] = P),
      (t[37] = F))
    : (F = t[37]);
  let ne = +!n,
    I;
  t[38] === ne
    ? (I = t[39])
    : ((I = { opacity: ne }), (t[38] = ne), (t[39] = I));
  let L;
  t[40] !== n || t[41] !== p
    ? ((L = () => {
        let e = c.current;
        if (n) {
          ((d.current = !1),
            (l.current = !1),
            e != null && (e.style.animationPlayState = ``));
          return;
        }
        if (((d.current = !0), e == null)) return;
        let t = e.getBoundingClientRect().width;
        (t > 0 && p.set(t), (e.style.animationPlayState = `paused`));
      }),
      (t[40] = n),
      (t[41] = p),
      (t[42] = L))
    : (L = t[42]);
  let R;
  t[43] !== w || t[44] !== n || t[45] !== s
    ? ((R = () => {
        !n && !s && d.current && ((d.current = !1), w());
      }),
      (t[43] = w),
      (t[44] = n),
      (t[45] = s),
      (t[46] = R))
    : (R = t[46]);
  let z;
  t[47] === f ? (z = t[48]) : ((z = { opacity: f }), (t[47] = f), (t[48] = z));
  let re = s ? 0 : n ? 0.325 : ue / 1e3,
    B;
  t[49] === re
    ? (B = t[50])
    : ((B = { duration: re, ease: `linear` }), (t[49] = re), (t[50] = B));
  let V;
  t[51] !== I || t[52] !== L || t[53] !== R || t[54] !== z || t[55] !== B
    ? ((V = (0, Q.jsx)(u.span, {
        "aria-hidden": !0,
        animate: I,
        className: `pointer-events-none absolute size-0`,
        initial: !1,
        onAnimationStart: L,
        onAnimationComplete: R,
        style: z,
        transition: B,
      })),
      (t[51] = I),
      (t[52] = L),
      (t[53] = R),
      (t[54] = z),
      (t[55] = B),
      (t[56] = V))
    : (V = t[56]);
  let H;
  return (
    t[57] !== M || t[58] !== F || t[59] !== V || t[60] !== k || t[61] !== ee
      ? ((H = (0, Q.jsxs)(u.div, {
          "aria-hidden": !0,
          className: `relative flex items-center justify-center`,
          initial: !1,
          animate: k,
          transition: ee,
          children: [M, F, V],
        })),
        (t[57] = M),
        (t[58] = F),
        (t[59] = V),
        (t[60] = k),
        (t[61] = ee),
        (t[62] = H))
      : (H = t[62]),
    H
  );
}
function be(e) {
  return 1 - e;
}
function xe(e) {
  return q(e * ue);
}
function Se(e) {
  let t = (0, Ce.c)(5),
    { ref: n, reduceMotion: r } = e,
    a = !r && `pulsing-dot`,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = i(`size-[50px] rounded-full bg-primary-solid`, a)),
      (t[0] = a),
      (t[1] = o));
  let s;
  return (
    t[2] !== n || t[3] !== o
      ? ((s = (0, Q.jsx)(`div`, { ref: n, className: o })),
        (t[2] = n),
        (t[3] = o),
        (t[4] = s))
      : (s = t[4]),
    s
  );
}
var Ce, Z, Q;
function we() {
  return (we = e(() => {
    ((Ce = w()), d(), E(), p(), b(), (Z = m()), ve(), U(), (Q = g()));
  }))();
}
function Te(e) {
  let i = (0, ke.c)(68),
    { threadLocator: a } = e,
    c = x(r),
    l = C(),
    d = D(R),
    f = D(S),
    p = D(te),
    m = n(),
    h = V(),
    g =
      a == null
        ? d?.request.source === `composer_button_new_thread` &&
          z(`${l.pathname}${l.search}`, d.originPath, k(f, p))
        : re(d, a.conversationId, a.hostId);
  if (
    d == null ||
    !g ||
    (d.request.source === `composer_button_existing_thread` &&
      d.request.preferredPresentationSurface === `in-window`) ||
    ((d.request.source === `composer_button_existing_thread` ||
      d.request.pageCompanion != null) &&
      d.phase !== `failed`)
  )
    return null;
  if (d.phase === `failed`) {
    let e = d.error === P,
      n = t.systemPermissions,
      r;
    i[0] === e
      ? (r = i[1])
      : ((r = (0, $.jsx)(`h2`, {
          className: `text-base font-medium text-default`,
          children: e
            ? (0, $.jsx)(s, {
                id: `realtimeVoice.launch.microphonePermissionDeniedTitle`,
                defaultMessage: `Microphone permission denied`,
                description: `Title shown when realtime voice chat cannot start because the operating system denied microphone permission`,
              })
            : (0, $.jsx)(s, {
                id: `realtimeVoice.launch.failedTitle`,
                defaultMessage: `Voice chat couldn’t start`,
                description: `Title shown when an optimistic realtime voice launch fails`,
              }),
        })),
        (i[0] = e),
        (i[1] = r));
    let a;
    i[2] !== d.error || i[3] !== e
      ? ((a = e
          ? (0, $.jsx)(s, {
              id: `realtimeVoice.launch.microphonePermissionDeniedDescription`,
              defaultMessage: `Allow microphone access in system settings to start a voice chat`,
              description: `Instructions shown when operating-system microphone permission must be enabled before starting realtime voice chat`,
            })
          : d.error ||
            (0, $.jsx)(s, {
              id: `realtimeVoice.launch.failedDescription`,
              defaultMessage: `Try again, or go back`,
              description: `Description shown when an optimistic realtime voice launch fails`,
            })),
        (i[2] = d.error),
        (i[3] = e),
        (i[4] = a))
      : (a = i[4]);
    let l;
    i[5] === a
      ? (l = i[6])
      : ((l = (0, $.jsx)(`p`, {
          className: `text-sm text-secondary`,
          children: a,
        })),
        (i[5] = a),
        (i[6] = l));
    let u;
    i[7] !== r || i[8] !== l
      ? ((u = (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-1`,
          children: [r, l],
        })),
        (i[7] = r),
        (i[8] = l),
        (i[9] = u))
      : (u = i[9]);
    let f;
    i[10] === e
      ? (f = i[11])
      : ((f =
          e &&
          n != null &&
          (0, $.jsx)(o, {
            color: `primary`,
            onClick: () => {
              n.openMicrophoneSettings().catch(Oe);
            },
            size: `medium`,
            children: (0, $.jsx)(s, {
              id: `realtimeVoice.launch.openMicrophoneSettings`,
              defaultMessage: `Open system settings`,
              description: `Button that opens the operating-system microphone privacy settings after microphone permission blocks realtime voice chat`,
            }),
          })),
        (i[10] = e),
        (i[11] = f));
    let p = e && n != null ? `secondary` : `primary`,
      m;
    i[12] !== d.originPath ||
    i[13] !== d.request ||
    i[14] !== d.sourceComposerScope ||
    i[15] !== c
      ? ((m = () => {
          I(c, d.sourceComposerScope, d.request, d.originPath).catch(De);
        }),
        (i[12] = d.originPath),
        (i[13] = d.request),
        (i[14] = d.sourceComposerScope),
        (i[15] = c),
        (i[16] = m))
      : (m = i[16]);
    let h;
    i[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((h = (0, $.jsx)(s, {
          id: `realtimeVoice.launch.retry`,
          defaultMessage: `Try again`,
          description: `Button that retries a failed realtime voice launch`,
        })),
        (i[17] = h))
      : (h = i[17]);
    let g;
    i[18] !== p || i[19] !== m
      ? ((g = (0, $.jsx)(o, {
          color: p,
          onClick: m,
          size: `medium`,
          children: h,
        })),
        (i[18] = p),
        (i[19] = m),
        (i[20] = g))
      : (g = i[20]);
    let _;
    i[21] === d.error
      ? (_ = i[22])
      : ((_ = () => {
          F(`feedback`, `realtime_voice_startup_failure`, {
            feedbackDetails: d.error,
          });
        }),
        (i[21] = d.error),
        (i[22] = _));
    let v;
    i[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((v = (0, $.jsx)(s, {
          id: `realtimeVoice.launch.feedback`,
          defaultMessage: `Send feedback`,
          description: `Button that opens the feedback dialog with a failed realtime voice startup error`,
        })),
        (i[23] = v))
      : (v = i[23]);
    let y;
    i[24] === _
      ? (y = i[25])
      : ((y = (0, $.jsx)(o, {
          color: `secondary`,
          onClick: _,
          size: `medium`,
          children: v,
        })),
        (i[24] = _),
        (i[25] = y));
    let b;
    i[26] === c
      ? (b = i[27])
      : ((b = () => {
          M(c).catch(Ee);
        }),
        (i[26] = c),
        (i[27] = b));
    let x;
    i[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((x = (0, $.jsx)(s, {
          id: `realtimeVoice.launch.back`,
          defaultMessage: `Back`,
          description: `Button that dismisses a failed realtime voice launch and returns to the previous surface`,
        })),
        (i[28] = x))
      : (x = i[28]);
    let S;
    i[29] === b
      ? (S = i[30])
      : ((S = (0, $.jsx)(o, {
          color: `secondary`,
          onClick: b,
          size: `medium`,
          children: x,
        })),
        (i[29] = b),
        (i[30] = S));
    let C;
    i[31] !== y || i[32] !== S || i[33] !== f || i[34] !== g
      ? ((C = (0, $.jsxs)(`div`, {
          className: `flex flex-wrap justify-center gap-2`,
          children: [f, g, y, S],
        })),
        (i[31] = y),
        (i[32] = S),
        (i[33] = f),
        (i[34] = g),
        (i[35] = C))
      : (C = i[35]);
    let w;
    return (
      i[36] !== C || i[37] !== u
        ? ((w = (0, $.jsx)(`div`, {
            className: `absolute inset-0 z-30 flex items-center justify-center bg-surface`,
            children: (0, $.jsxs)(`div`, {
              className: `flex flex-col items-center gap-4 text-center`,
              children: [u, C],
            }),
          })),
          (i[36] = C),
          (i[37] = u),
          (i[38] = w))
        : (w = i[38]),
      w
    );
  }
  let _ =
      f.phase === `active` && f.preferredPresentationSurface === `main-thread`,
    v = d.phase === `connected` && d.handoffComplete,
    y =
      h && p?.surface === `main-thread` && p.handoff?.from === `global-overlay`
        ? oe
        : ce,
    b = +!v,
    w;
  i[39] === b ? (w = i[40]) : ((w = { opacity: b }), (i[39] = b), (i[40] = w));
  let T;
  i[41] !== v || i[42] !== d.request || i[43] !== c
    ? ((T = () => {
        v && A(c, d.request);
      }),
      (i[41] = v),
      (i[42] = d.request),
      (i[43] = c),
      (i[44] = T))
    : (T = i[44]);
  let E = m ? ie : ae,
    O;
  i[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, $.jsx)(`span`, {
        className: `sr-only`,
        role: `status`,
        children: (0, $.jsx)(s, {
          id: `realtimeVoice.launch.starting`,
          defaultMessage: `Starting voice chat`,
          description: `Accessible status announced while realtime voice starts`,
        }),
      })),
      (i[45] = O))
    : (O = i[45]);
  let j;
  i[46] === y
    ? (j = i[47])
    : ((j = { transform: y }), (i[46] = y), (i[47] = j));
  let N;
  i[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = { height: 112, width: 112 }), (i[48] = N))
    : (N = i[48]);
  let L = !_,
    B;
  i[49] !== d.request || i[50] !== c
    ? ((B = () => ne(c, d.request)),
      (i[49] = d.request),
      (i[50] = c),
      (i[51] = B))
    : (B = i[51]);
  let H = f.phase === `inactive` ? `starting` : f.phase,
    U = f.phase === `inactive` ? `idle` : f.activity,
    W;
  i[52] !== H || i[53] !== U
    ? ((W = (0, $.jsx)(ee, {
        className: `!aspect-square !size-full`,
        glowEnabled: !1,
        phase: H,
        placement: `center`,
        voiceActivity: U,
      })),
      (i[52] = H),
      (i[53] = U),
      (i[54] = W))
    : (W = i[54]);
  let G;
  i[55] !== m || i[56] !== W || i[57] !== L || i[58] !== B
    ? ((G = (0, $.jsx)(`div`, {
        className: `relative flex`,
        style: N,
        children: (0, $.jsx)(ye, {
          isConnecting: L,
          onHandoffComplete: B,
          orb: W,
          orbDiameter: 112,
          reduceMotion: m,
        }),
      })),
      (i[55] = m),
      (i[56] = W),
      (i[57] = L),
      (i[58] = B),
      (i[59] = G))
    : (G = i[59]);
  let K;
  i[60] !== G || i[61] !== j
    ? ((K = (0, $.jsx)(`div`, {
        className: se,
        children: (0, $.jsx)(`div`, { className: le, style: j, children: G }),
      })),
      (i[60] = G),
      (i[61] = j),
      (i[62] = K))
    : (K = i[62]);
  let q;
  return (
    i[63] !== K || i[64] !== w || i[65] !== T || i[66] !== E
      ? ((q = (0, $.jsxs)(u.div, {
          animate: w,
          className: `absolute inset-0 z-30 bg-surface`,
          initial: !1,
          onAnimationComplete: T,
          transition: E,
          children: [O, K],
        })),
        (i[63] = K),
        (i[64] = w),
        (i[65] = T),
        (i[66] = E),
        (i[67] = q))
      : (q = i[67]),
    q
  );
}
function Ee() {}
function De() {}
function Oe() {}
var ke, $;
function Ae() {
  return (Ae = e(() => {
    ((ke = w()),
      E(),
      _(),
      c(),
      f(),
      N(),
      l(),
      O(),
      B(),
      h(),
      a(),
      we(),
      v(),
      L(),
      U(),
      j(),
      G(),
      H(),
      ($ = g()));
  }))();
}
export { we as i, Ae as n, ye as r, Te as t };
//# sourceMappingURL=realtime-voice-launch-surface-f33904a53302.js.map
