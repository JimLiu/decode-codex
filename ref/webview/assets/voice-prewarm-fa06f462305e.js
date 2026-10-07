import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  H7t as n,
  KJt as r,
  Pkt as i,
  _7t as a,
  cdn as o,
  cfn as s,
  cft as c,
  f7t as l,
  ikt as u,
  jkt as d,
  ldn as f,
  lkt as p,
  m7t as m,
  mkt as h,
  oft as g,
  sfn as _,
  y7t as v,
} from "./app-shared-122c56612a72.js";
import {
  V6t as y,
  _bt as b,
  gbt as x,
  hbt as S,
  jX as C,
  kX as w,
  p8t as T,
} from "./app-initial-69cd8dbddec5.js";
import { Ir as E, Lr as D } from "./app-primary-1a9a7a89414a.js";
import {
  D as ee,
  I as O,
  J as k,
  L as A,
  O as j,
  P as M,
  T as N,
  V as P,
  d as F,
  f as I,
  g as L,
  h as R,
  i as z,
  k as B,
  m as V,
  n as H,
  p as U,
  q as W,
  r as G,
  z as K,
} from "./voice-session-parameters-a760372242da.js";
function q() {
  let e = (0, Y.c)(14),
    n = m(t),
    r = v(S),
    i = v(x),
    o = a(W, i),
    { voiceSystemHints: s } = v(E),
    c;
  e[0] !== r || e[1] !== o || e[2] !== s
    ? ((c = JSON.stringify([r, o, s])),
      (e[0] = r),
      (e[1] = o),
      (e[2] = s),
      (e[3] = c))
    : (c = e[3]);
  let l = c,
    d;
  e[4] !== r || e[5] !== o || e[6] !== n || e[7] !== s
    ? ((d = () => {
        if (!o || typeof RTCPeerConnection > `u` || (L().catch(J), r == null))
          return;
        let { conversationId: e } = r,
          t,
          i,
          a = n.watch((n) => {
            if (!ee(n, { disableExposureLog: !0 })) {
              (i?.(), (t = void 0));
              return;
            }
            let a = n.get(u),
              o = n.get(p),
              c = n.get(w, { accountId: a, userId: o }).data,
              l = B.isRecentVoiceUseEligible(n),
              d = B.isNewUserEligible(n, c?.created),
              m = n.get(Z),
              h = JSON.stringify([a, o, m, c?.created, l, d]);
            if (t === h) return;
            ((t = h), i?.());
            let _ = new AbortController(),
              v,
              b,
              x = () => {
                (_.abort(`Instant Connect prewarm canceled`),
                  v?.(),
                  b?.abort(`Instant Connect prewarm canceled`));
              };
            ((i = x),
              (async () => {
                let t = l || d || (await B.isMicrophonePermissionEligible(n)),
                  i = !t && B.isRecentVoiceUseRequired(n);
                if (_.signal.aborted || (!t && !i)) return;
                (await z(n, e, _.signal, r), _.signal.throwIfAborted());
                let a;
                ((v = n.watch((t) => {
                  if (_.signal.aborted) return;
                  let n = t.get(g).data;
                  if (n == null) return;
                  let o = H(t, {
                      ambientParameters: {
                        conversationId: e,
                        composerContext: r,
                        backendReasoningEffort: n.voiceReasoningEffort,
                        gizmoId: r.conversationDetailsTarget.gizmoId ?? void 0,
                        historyAndTrainingDisabled: !1,
                        languageCode: n.voiceMainLanguage,
                        sessionType: `wm`,
                        voice: n.voiceName ?? `fathom`,
                      },
                      liveParameters: {
                        requestedVoiceMode: `wingman`,
                        voiceSessionId: ``,
                      },
                      systemHints: s,
                    }),
                    c = F(`wm`, o, m);
                  if (a === c) return;
                  if (((a = c), i)) {
                    O(
                      t,
                      `wm`,
                      c,
                      y.CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_NO_WARM_SESSION_NOT_RECENT_VOICE_USER,
                    );
                    return;
                  }
                  if ((b?.abort(), _.signal.aborted)) return;
                  let l = new AbortController();
                  b = l;
                  let u = {
                    accessToken: m,
                    isUsable: () =>
                      U.getCachedVoiceSessionId(t, `wm`, o, m) !== void 0,
                    params: o,
                    preciseLocationHeader: K(),
                    sessionType: `wm`,
                  };
                  U.createCache(t, `wm`, o, {
                    accessToken: m,
                    signal: l.signal,
                  })
                    .then((e) => {
                      e.type === `success` && !l.signal.aborted
                        ? A(t, u)
                        : e.type === `failed` &&
                          !l.signal.aborted &&
                          f.debug(`[voice] Instant Connect prewarm failed`, {
                            safe: {},
                            sensitive: { error: e.err },
                          });
                    })
                    .catch((e) => {
                      l.signal.aborted ||
                        f.debug(`[voice] Instant Connect prewarm unavailable`, {
                          safe: {},
                          sensitive: { error: e },
                        });
                    });
                })),
                  _.signal.aborted && x());
              })().catch((e) => {
                _.signal.aborted ||
                  f.debug(`[voice] Instant Connect prewarm unavailable`, {
                    safe: {},
                    sensitive: { error: e },
                  });
              }));
          });
        return () => {
          (a(), i?.());
        };
      }),
      (e[4] = r),
      (e[5] = o),
      (e[6] = n),
      (e[7] = s),
      (e[8] = d))
    : (d = e[8]);
  let h = (0, X.useEffectEvent)(d),
    _;
  e[9] === h ? (_ = e[10]) : ((_ = () => h()), (e[9] = h), (e[10] = _));
  let b;
  return (
    e[11] !== l || e[12] !== n
      ? ((b = [l, n]), (e[11] = l), (e[12] = n), (e[13] = b))
      : (b = e[13]),
    (0, X.useEffect)(_, b),
    null
  );
}
function J(e) {
  f.debug(`[voice] Peer connection prewarm unavailable`, {
    safe: {},
    sensitive: { error: e },
  });
}
var Y, X, Z;
function Q() {
  return (Q = e(() => {
    ((Y = _()),
      T(),
      l(),
      (X = s()),
      h(),
      i(),
      C(),
      c(),
      r(),
      o(),
      b(),
      D(),
      M(),
      k(),
      N(),
      I(),
      P(),
      G(),
      j(),
      R(),
      (Z = n(
        t,
        () => d()?.accessToken,
        ({ set: e }) => {
          let t = () => {
            e(d()?.accessToken);
          };
          return (
            window.addEventListener(`codex-browser-auth-changed`, t),
            t(),
            () => {
              window.removeEventListener(`codex-browser-auth-changed`, t);
            }
          );
        },
      )));
  }))();
}
function te(e) {
  (U.clear(e), V.resetAll());
}
function $() {
  return ($ = e(() => {
    (I(), R(), Q());
  }))();
}
export { Q as i, $ as n, q as r, te as t };
//# sourceMappingURL=voice-prewarm-fa06f462305e.js.map
