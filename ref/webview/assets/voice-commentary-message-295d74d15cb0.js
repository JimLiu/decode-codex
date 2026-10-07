import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BT as n,
  Dqt as r,
  Dtn as i,
  GJt as a,
  HMt as o,
  Hcn as s,
  KJt as c,
  KNt as l,
  ME as u,
  Nin as d,
  Oin as f,
  Otn as p,
  PE as m,
  Stn as h,
  UMt as g,
  Ucn as _,
  ZRt as v,
  _7t as y,
  cfn as b,
  eln as x,
  f7t as S,
  m7t as C,
  sfn as w,
  xtn as T,
  y7t as E,
  zT as D,
} from "./app-shared-122c56612a72.js";
import {
  FCn as O,
  Kkn as k,
  PCn as A,
  Sxn as j,
  Wxn as M,
  _xn as N,
  avn as P,
  ivn as ee,
  vxn as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  Hi as I,
  Ui as L,
  Vi as R,
  dr as z,
  nr as B,
} from "./app-primary-1a9a7a89414a.js";
import {
  i as V,
  r as H,
  t as U,
} from "./realtime-voice-motion-1152410890e5.js";
import { i as W, n as G, r as K, t as q } from "./content-823ab31ec929.js";
function J() {
  let e = (0, X.c)(13),
    t = E(L),
    n;
  e[0] === t ? (n = e[1]) : ((n = R(t)), (e[0] = t), (e[1] = n));
  let r = n,
    i = j(Y),
    a =
      r != null && (r.content.type !== `memory-saved` || i != null)
        ? `h-10`
        : `h-0`,
    o;
  e[2] === a
    ? (o = e[3])
    : ((o = s(`relative flex min-w-0 items-center justify-center gap-2`, a)),
      (e[2] = a),
      (e[3] = o));
  let c;
  e[4] === r
    ? (c = e[5])
    : ((c =
        r != null && r.content.type !== `memory-saved`
          ? (0, Q.jsx)(
              te,
              { message: r },
              `${r.spawnId}:${r.content.type === `cot-v5-progress` ? r.content.progress.id : `text`}`,
            )
          : null),
      (e[4] = r),
      (e[5] = c));
  let l;
  e[6] !== i || e[7] !== r?.content
    ? ((l =
        i == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: s(
                `absolute inset-0 flex items-center justify-center gap-2`,
                r?.content.type !== `memory-saved` &&
                  `pointer-events-none opacity-0`,
              ),
              inert: r?.content.type !== `memory-saved`,
              children: (0, Q.jsx)(ie, {
                memoryCallMessageId: i.memory_call_message_id,
                memoryResultMessageId: i.memory_result_message_id,
              }),
            })),
      (e[6] = i),
      (e[7] = r?.content),
      (e[8] = l))
    : (l = e[8]);
  let u;
  return (
    e[9] !== o || e[10] !== c || e[11] !== l
      ? ((u = (0, Q.jsxs)(`div`, {
          className: o,
          "aria-atomic": `true`,
          "aria-live": `polite`,
          "data-testid": `voice-commentary-message`,
          role: `status`,
          children: [c, l],
        })),
        (e[9] = o),
        (e[10] = c),
        (e[11] = l),
        (e[12] = u))
      : (u = e[12]),
    u
  );
}
function Y(e) {
  return e.server.memoryUpdate;
}
function te(e) {
  let o = (0, X.c)(32),
    { message: s } = e,
    c = C(a),
    l = n(),
    f = j(re),
    p = y(f == null || ee, f ?? ``),
    m = s.content.type === `cot-v5-progress` ? s.content.progress : null,
    [_, v] = (0, Z.useState)(-1),
    b = g(`349489989`),
    x;
  o[0] === b
    ? (x = o[1])
    : ((x = b.get(`v5_active_cot_display_ms`, 1500)), (o[0] = b), (o[1] = x));
  let S = x,
    w = m?.texts.length ?? 0,
    T = Math.max(-1, Math.min(_, w - 1));
  _ !== T && v(T);
  let E, D;
  (o[2] !== _ || o[3] !== S || o[4] !== w
    ? ((E = () => {
        if (_ >= w - 1) return;
        let e = setTimeout(() => v(ne), S);
        return () => clearTimeout(e);
      }),
      (D = [_, S, w]),
      (o[2] = _),
      (o[3] = S),
      (o[4] = w),
      (o[5] = E),
      (o[6] = D))
    : ((E = o[5]), (D = o[6])),
    (0, Z.useEffect)(E, D));
  let O = s.content.type === `legacy-text` ? s.content.text : null;
  m != null && (O = m.texts[T] ?? m.texts[0] ?? null);
  let k = m != null && T < 0 ? `thinking` : O,
    A,
    M,
    P;
  o[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = { opacity: 0 }),
      (M = { opacity: 1 }),
      (P = { opacity: 0 }),
      (o[7] = A),
      (o[8] = M),
      (o[9] = P))
    : ((A = o[7]), (M = o[8]), (P = o[9]));
  let F = l ? H : U,
    I;
  o[10] !== _ || o[11] !== m || o[12] !== p
    ? ((I =
        m != null && _ >= 0
          ? (0, Q.jsx)(K, {
              hostId: r,
              shouldBlockExternalEgress: p,
              toolIcons: m.toolIcons,
            })
          : null),
      (o[10] = _),
      (o[11] = m),
      (o[12] = p),
      (o[13] = I))
    : (I = o[13]);
  let L;
  o[14] !== s.spawnId || o[15] !== m || o[16] !== c
    ? ((L = () => {
        let e = N(c).getState();
        e.voiceSessionId != null &&
          t(c, B, {
            voiceSessionId: e.voiceSessionId,
            conversationId: e.earlyServerThreadId ?? e.conversationId ?? void 0,
            messageId: m == null ? String(s.spawnId) : `${s.spawnId}:${m.id}`,
          });
      }),
      (o[14] = s.spawnId),
      (o[15] = m),
      (o[16] = c),
      (o[17] = L))
    : (L = o[17]);
  let R;
  o[18] !== _ || o[19] !== m || o[20] !== O
    ? ((R =
        m != null && _ < 0
          ? (0, Q.jsx)(d, {
              id: `realtimeVoice.codexStatus.thinking`,
              defaultMessage: `Thinking`,
              description: `Status shown while voice is thinking`,
            })
          : O),
      (o[18] = _),
      (o[19] = m),
      (o[20] = O),
      (o[21] = R))
    : (R = o[21]);
  let z;
  o[22] === R
    ? (z = o[23])
    : ((z = (0, Q.jsx)(`span`, {
        className: `loading-shimmer-pure-text line-clamp-2 min-w-0 text-center break-words select-none`,
        children: R,
      })),
      (o[22] = R),
      (o[23] = z));
  let V;
  o[24] !== L || o[25] !== z
    ? ((V = (0, Q.jsx)(u, {
        color: `ghostTertiary`,
        size: `inline`,
        onClick: L,
        children: z,
      })),
      (o[24] = L),
      (o[25] = z),
      (o[26] = V))
    : (V = o[26]);
  let W;
  return (
    o[27] !== I || o[28] !== V || o[29] !== k || o[30] !== F
      ? ((W = (0, Q.jsx)(i, {
          initial: !1,
          mode: `wait`,
          children: (0, Q.jsxs)(
            h.div,
            {
              className: `flex min-w-0 items-center justify-center gap-2`,
              initial: A,
              animate: M,
              exit: P,
              transition: F,
              children: [I, V],
            },
            k,
          ),
        })),
        (o[27] = I),
        (o[28] = V),
        (o[29] = k),
        (o[30] = F),
        (o[31] = W))
      : (W = o[31]),
    W
  );
}
function ne(e) {
  return e + 1;
}
function re(e) {
  return e.conversationId;
}
function ie(e) {
  let t = (0, X.c)(5),
    { memoryCallMessageId: n, memoryResultMessageId: r } = e,
    i = j(ae),
    a = y(k, i),
    o = a?.[n]?.message,
    s = a?.[r]?.message ?? void 0,
    c;
  t[0] !== o || t[1] !== s
    ? ((c = o == null ? null : A(o, s, !1)), (t[0] = o), (t[1] = s), (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  return (
    t[3] === l
      ? (u = t[4])
      : ((u = l == null ? null : (0, Q.jsx)(q, { isParagen: !1, item: l })),
        (t[3] = l),
        (t[4] = u)),
    u
  );
}
function ae(e) {
  return e.conversationId;
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = w()),
      z(),
      _(),
      p(),
      T(),
      S(),
      (Z = b()),
      f(),
      W(),
      M(),
      P(),
      G(),
      O(),
      m(),
      D(),
      v(),
      V(),
      c(),
      l(),
      o(),
      I(),
      F(),
      (Q = x()));
  }))();
}
$();
export { J as VoiceCommentaryMessage };
//# sourceMappingURL=voice-commentary-message-295d74d15cb0.js.map
