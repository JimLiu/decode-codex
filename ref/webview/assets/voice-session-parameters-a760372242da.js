import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  $Rt as r,
  ADt as i,
  APt as a,
  Ajt as o,
  B7t as s,
  Bvt as c,
  Djt as l,
  Ejt as u,
  GJt as d,
  Gvt as f,
  Hdn as p,
  KJt as m,
  KNt as h,
  Ldn as g,
  Lun as _,
  NPt as v,
  Ojt as y,
  P7t as b,
  QMt as x,
  Qpt as ee,
  R7t as te,
  Rdn as S,
  Tjt as ne,
  Uvt as re,
  V0t as ie,
  VAt as ae,
  W7t as oe,
  ZMt as C,
  ZRt as se,
  _1 as ce,
  _B as le,
  _dn as w,
  cDt as ue,
  cdn as T,
  cft as de,
  cjt as fe,
  ddn as pe,
  djt as me,
  f7t as he,
  fjt as ge,
  hDt as _e,
  iMt as ve,
  iOt as ye,
  ikt as be,
  jjt as xe,
  kDt as Se,
  ldn as E,
  lkt as Ce,
  mDt as we,
  mkt as Te,
  oft as Ee,
  pDt as De,
  pbt as Oe,
  pkt as ke,
  sMt as Ae,
  sjt as je,
  tNt as Me,
  udn as Ne,
  ukt as Pe,
  v1 as Fe,
  vB as Ie,
  z0t as Le,
} from "./app-shared-122c56612a72.js";
import {
  Akn as Re,
  B6t as ze,
  BSn as Be,
  Dpn as Ve,
  G6t as He,
  GDn as Ue,
  H6t as We,
  JDn as Ge,
  K6t as Ke,
  KDn as qe,
  KLn as Je,
  Lkn as Ye,
  Nbn as D,
  Opn as Xe,
  QSn as Ze,
  Rkt as Qe,
  Ubn as $e,
  Ucn as et,
  V6t as O,
  Wxn as tt,
  YLn as nt,
  bbt as rt,
  dVt as it,
  ebt as at,
  hkt as ot,
  jcn as st,
  kCn as ct,
  mkt as lt,
  p8t as ut,
  q6t as dt,
  qDn as ft,
  tbt as pt,
  uVt as mt,
  vbt as ht,
  xbt as gt,
  ybt as _t,
  zkt as vt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Cs as yt,
  Ji as bt,
  Ts as xt,
  Yi as St,
} from "./app-primary-1a9a7a89414a.js";
import { o as Ct, s as wt } from "./preferences-61543bcbfcd9.js";
import {
  a as k,
  r as A,
  t as Tt,
} from "./voice-configuration-manager-79167dc4b378.js";
function Et(e) {
  return e.get(Me)?.getLayer(`815598430`).get(`web_enabled`, !1) ?? !1;
}
function Dt(e) {
  return (
    e
      .get(Me)
      ?.getLayer(`794043821`)
      .get(`startup_connection_timeout_threshold_millis`, 1e4) ?? 1e4
  );
}
function Ot() {
  return (Ot = e(() => {
    x();
  }))();
}
var kt;
function At() {
  return (At = e(() => {
    (he(),
      Te(),
      i(),
      Fe(),
      tt(),
      de(),
      ot(),
      De(),
      nt(),
      Oe(),
      v(),
      m(),
      x(),
      rt(),
      Tt(),
      Ot(),
      (kt = b(d, (e, { get: t, scope: r }) => {
        let { conversationId: i, gizmoId: o } =
          typeof e == `object` && e
            ? e
            : { conversationId: e, gizmoId: void 0 };
        if (!t(n, `4029789265`)) return !1;
        let s = t(a),
          c = s?.pathname ?? `/`,
          l = c === `/` || ue(c),
          u = _e(c),
          d = l ? t(Je) === `work` : t(Ye, i) === `tpp`;
        if (
          we(s?.search ?? ``) ||
          !(l || u != null) ||
          (u != null && `gizmoId` in u.params)
        )
          return !1;
        let f = t(Ee),
          p = t(Pe);
        if (
          p.status !== `allowed` ||
          !(`accountId` in p) ||
          (p.accountStructure !== `personal` &&
            p.accountStructure !== `workspace`)
        )
          return !1;
        let { pending: m, subscriptionRequired: h } = t(lt, i);
        if (m || h) return !1;
        let g = p.accountStructure === `workspace` ? t(Se, p.accountId) : null,
          _ = g?.data?.permissions;
        if (d && l && t(ce)) return !1;
        let v = gt(r, { conversationId: i, gizmoId: o });
        return (
          !g?.isPending &&
          !g?.isError &&
          (_ == null || _.includes(`chatgpt.workspace.feature.voice.access`)) &&
          f.data?.voiceEnabled === !0 &&
          v == null &&
          A.sessionType$(r, v) === `wm` &&
          (!d || Et(r))
        );
      })));
  }))();
}
var jt, Mt, Nt, Pt, Ft, j, M, It, Lt, Rt, zt, Bt;
function Vt() {
  return (Vt = e(() => {
    ((jt = 8),
      (Mt = 3e4),
      (Nt = 1e3),
      (Pt = 1),
      (Ft = (e) => e.entryType === `resource`),
      (j = (e) => {
        try {
          e();
        } catch {}
      }),
      (M = (e) => new URL(e, globalThis.location.href).href),
      (It = (e, t, n, r) =>
        M(e.name) === t && e.startTime + Pt >= n && e.startTime <= r),
      (Lt = (e, t) => {
        try {
          return typeof PerformanceObserver > `u` ||
            !PerformanceObserver.supportedEntryTypes?.includes(`resource`)
            ? null
            : Rt(M(e), t);
        } catch {
          return null;
        }
      }),
      (Rt = (e, t) => {
        let n = [],
          r,
          i = 1 / 0,
          a = !1,
          o,
          s,
          c,
          l,
          u,
          d = (r) => {
            let s = !1;
            for (let a of r)
              Ft(a) &&
                It(a, e, t, i) &&
                (n.push(a),
                n.sort((e, t) => t.startTime - e.startTime),
                (n.length = Math.min(n.length, jt)),
                (s = !0));
            s && !a && o !== void 0 && n.length >= o && f();
          };
        function f() {
          if (a) return;
          ((a = !0),
            j(() => {
              l !== void 0 && globalThis.clearTimeout(l);
            }),
            j(() => {
              u !== void 0 && globalThis.clearTimeout(u);
            }),
            j(() => globalThis.removeEventListener(`pagehide`, f)),
            j(() => globalThis.document?.removeEventListener(`freeze`, f)));
          try {
            r && d(r.takeRecords());
          } catch {}
          j(() => r?.disconnect());
          let e = c;
          ((c = void 0), e?.([...n]));
        }
        try {
          ((r = new PerformanceObserver((e) => {
            try {
              d(e.getEntriesByType(`resource`));
            } catch {
              f();
            }
          })),
            r.observe({ type: `resource` }),
            (l = globalThis.setTimeout(f, Mt)),
            globalThis.addEventListener(`pagehide`, f, { once: !0 }),
            globalThis.document?.addEventListener(`freeze`, f, { once: !0 }));
        } catch {
          return (f(), null);
        }
        return {
          collectForCompletedOperation: (e, t) => {
            if (s) return s;
            try {
              i = e;
              for (let e = n.length - 1; e >= 0; --e)
                n[e].startTime > i && n.splice(e, 1);
            } catch {
              f();
            }
            return a
              ? ((s = Promise.resolve([...n])), s)
              : ((o = t),
                (s = new Promise((e) => {
                  c = e;
                  try {
                    if ((d(r?.takeRecords() ?? []), a)) return;
                    if (n.length >= t) {
                      f();
                      return;
                    }
                    u = globalThis.setTimeout(f, Nt);
                  } catch {
                    f();
                  }
                })),
                s);
          },
          disconnect: f,
        };
      }),
      (zt = (e) => performance.getEntriesByName(M(e), `resource`).filter(Ft)),
      (Bt = (e, t, n, r) => {
        let i = M(t),
          a;
        for (let t of e)
          It(t, i, n, r) &&
            (a == null || t.startTime >= a.startTime) &&
            (a = t);
        return a;
      }));
  }))();
}
var Ht;
function Ut() {
  return (Ut = e(() => {
    (y(),
      fe(),
      u(),
      (Ht = {
        getVoiceAccessToken() {
          return Promise.resolve(void 0);
        },
        async fetchVoiceRequest(e, t, n, r) {
          let i = { ...je(), ...n.headers };
          r && (i.Authorization = `Bearer ${r}`);
          let a = typeof n.body == `string` ? void 0 : await ne(n.body);
          return (
            a && (i[`Content-Type`] = a.contentType),
            l(
              {
                url: t,
                method: `POST`,
                body: a?.bytes ?? (typeof n.body == `string` ? n.body : void 0),
                headers: i,
              },
              n.signal,
            )
          );
        },
      }));
  }))();
}
function Wt(e) {
  return window.location.hostname.endsWith(`chatgpt-staging.com`)
    ? `https://chatgpt-staging.com`
    : `https://chatgpt.com`;
}
function Gt() {
  return N.getRealtimeVoiceStatus;
}
function Kt() {
  let e = (0, Jt.getCookie)(`oai-ll`);
  if (typeof e == `string`)
    try {
      let t = on.safeParse(JSON.parse(e));
      if (!t.success) return;
      let { latitude: n, longitude: r, locationAccuracy: i } = t.data;
      return `${n},${r},${i}`;
    } catch {
      return;
    }
}
async function qt(e, t, n) {
  let r = performance.now(),
    i = Lt(t, r),
    a = e._getToken,
    o = 1;
  try {
    let e = await n(() => {
        o = 2;
      }),
      s = performance.now(),
      c = (e) => {
        try {
          let n = Bt(e ?? zt(t), t, r, s);
          if (!n) return;
          let {
              domainLookup: i,
              connect: o,
              secureConnection: c,
              request: l,
              response: u,
              latency: d,
            } = a,
            {
              domainLookupEnd: f,
              domainLookupStart: p,
              connectEnd: m,
              connectStart: h,
              secureConnectionStart: g,
              requestStart: _,
              responseStart: v,
              responseEnd: y,
              duration: b,
            } = n;
          (p > 0 && i.setHighResStart(p),
            f > 0 && i.setHighResEnd(f),
            h > 0 && o.setHighResStart(h),
            m > 0 && o.setHighResEnd(m),
            g > 0 && c.setHighResMark(g),
            _ > 0 && l.setHighResStart(_),
            v > 0 && u.setHighResStart(v),
            y > 0 && u.setHighResEnd(y),
            b && d.setLatency(b));
        } catch {}
      },
      l = () => {
        try {
          (i?.disconnect(),
            requestAnimationFrame(() => {
              setTimeout(c, 0);
            }));
        } catch {}
      };
    if (i)
      try {
        i.collectForCompletedOperation(s, o)
          .then(c, l)
          .catch(() => {});
      } catch {
        l();
      }
    else l();
    return e;
  } catch (e) {
    throw (i?.disconnect(), e);
  }
}
var Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, an, on, N;
function sn() {
  return (sn = e(() => {
    (ut(),
      (Jt = ae()),
      Ne(),
      Ge(),
      f(),
      se(),
      pt(),
      xe(),
      Vt(),
      Tt(),
      Ut(),
      (Yt = [
        /\[abort\]/,
        /The user aborted a request/,
        /Fetch is aborted/,
        /Request signal is aborted/,
      ]),
      (Xt = `session_limit_exceeded`),
      (Zt = `global_limits_exceeded`),
      (Qt = class extends Error {
        code;
        constructor(e, t = Xt) {
          (super(e), (this.code = t));
        }
      }),
      ($t = (e) => e instanceof Qt),
      (en = (e) => $t(e) && e.code === Zt),
      (tn = (e) => {
        if (e instanceof DOMException && e.name === `AbortError`) return !0;
        let t = e instanceof Error ? e.message : String(e);
        return Yt.some((e) => e.test(t));
      }),
      (nn = (e, t = 0, n) => {
        let r = new URLSearchParams();
        return (
          r.set(`dcid`, t.toString()),
          A.tcLoggingEnabled(e) && r.set(`log_call`, `1`),
          n &&
            (r.set(`instant_connect`, `1`),
            n.refresh && r.set(`refresh`, `1`),
            n.serverUfragId && r.set(`ufrag`, n.serverUfragId)),
          r.toString()
        );
      }),
      (rn = S({
        proofofwork: S({
          required: pe(),
          seed: p().min(1),
          difficulty: p().min(1),
        }).optional(),
      })),
      (an = S({
        error: S({
          code: p()
            .optional()
            .catch(void 0),
          message: p()
            .optional()
            .catch(void 0),
        }),
      })),
      (on = S({ latitude: g(), longitude: g(), locationAccuracy: g() })),
      (N = class {
        static getProofToken(e) {
          let t = e?.proofofwork;
          if (!t || typeof t != `object` || !t.required)
            return Promise.resolve(null);
          let n = rn.safeParse(e);
          return n.success ? qe(n.data) : Promise.resolve(null);
        }
        static async startTransceiverSession(e, t) {
          let {
            accessToken: n,
            offer: i,
            payload: a,
            dataChannelId: o,
            signal: s,
            proofOfWorkAnswer: c,
          } = t;
          s?.throwIfAborted();
          let l = A.voicePath(
              e,
              a.voice_mode,
              a.conversation_mode?.kind === `gizmo_interaction`
                ? a.conversation_mode.gizmo_id
                : void 0,
            ),
            u = Wt(e),
            d =
              t.type === `instant_connect`
                ? {
                    refresh: t.phase === `prefetch` && t.serverUfragId != null,
                    serverUfragId: t.serverUfragId,
                  }
                : void 0,
            f = `${u}${l}?${nn(e, o, d)}`,
            p = async (o) => {
              if (i.sdp == null)
                throw Error(`Failed to create session: missing SDP offer`);
              let l = new FormData();
              (l.append(`sdp`, i.sdp), l.append(`session`, JSON.stringify(a)));
              let u = {},
                d = Kt();
              (d && (u[`OAI-Location`] = d), c && (u[Ue.proofToken] = c));
              let p = await Ht.fetchVoiceRequest(
                e,
                f,
                { body: l, headers: u, signal: s },
                n,
                o,
              );
              if (!p.ok) {
                let n = an.safeParse(await p.json().catch(() => void 0)),
                  i = n.success ? n.data.error : void 0;
                if (t.type !== `instant_connect` || t.phase !== `prefetch`) {
                  let n = () => {
                    r(e, He, {
                      voiceMetadata: t.voiceMetadata,
                      errorBucket:
                        Ke.CHATGPT_VOICE_SESSION_USER_PERCEIVED_ERROR_BUCKET_CLIENT,
                      errorType:
                        dt.CHATGPT_VOICE_SESSION_USER_PERCEIVED_ERROR_TYPE_CONNECTION_ESTABLISHMENT_FAILED,
                    });
                  };
                  t.type === `instant_connect`
                    ? t.deferUserPerceivedError(n)
                    : n();
                }
                throw i?.code === Xt || i?.code === Zt
                  ? new Qt(i.message, i.code)
                  : Error(
                      `Failed to create session: ${p.status} ${p.statusText}`,
                    );
              }
              return p;
            };
          return t.type === `instant_connect` && t.phase === `prefetch`
            ? p()
            : qt(t.type === `instant_connect` ? t.timings : at(e), f, p);
        }
        static getVoiceStatus = (e, t, n, r) =>
          c.safePost(`/conversation/voice/status`, {
            requestBody: t,
            additionalHeaders: { [Ue.proofToken]: ft() },
            signal: r,
          });
        static getRealtimeVoiceStatus = async (e, t, n, r) => {
          let i = `${Wt(e)}/realtime/status`,
            a = await Ht.fetchVoiceRequest(e, i, {
              body: JSON.stringify(t),
              credentials: `include`,
              headers: {
                ...re(),
                "Content-Type": `application/json`,
                [Ue.proofToken]: ft(),
              },
              signal: r,
            });
          if (!a.ok) throw await o(a, i);
          return await a.json();
        };
      }));
  }))();
}
function cn(e, t, n) {
  (n === `hit` && (e.get(L, void 0).cacheMiss = void 0),
    P(t, n === `hit` ? I.treatmentInFlightClaim : I.treatmentCacheMiss));
}
function P(e, t) {
  let n = e._instantConnect.clientFlags;
  n.includes(t) || n.push(t);
}
function ln(e, t) {
  e.get(L, void 0).latestSuccessfulPrewarm = {
    ...t,
    params: structuredClone(t.params),
  };
}
function F(e, t, n) {
  if (!t) return;
  let r = e.get(L, void 0),
    i = r.cacheMiss;
  (i?.voiceSessionId === t && i.reason.startsWith(Cn)) ||
    (r.cacheMiss = { reason: n, voiceSessionId: t });
}
function un(e, t, n, r, i = {}) {
  let a = e.get(L, void 0).prefetchAccounting[t];
  if (!r) {
    a.set(n, { attempted: !0 });
    return;
  }
  let o = a.get(n);
  (!o?.reason || i.overwrite) &&
    a.set(n, { attempted: o?.attempted ?? !1, reason: r });
}
function dn(e, t, n, r) {
  let i = e.get(L, void 0).prefetchAccounting[t],
    a = i.get(n);
  return (
    i.delete(n),
    a?.reason
      ? a.reason
      : r
        ? O.CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_TRANSPORT_CACHE_MISMATCHED
        : a?.attempted
          ? O.CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_TRANSPORT_CACHE_EMPTY
          : O.CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_NO_WARM_SESSION_PREFETCH_NOT_STARTED
  );
}
function fn(e) {
  let { prefetchAccounting: t } = e.get(L, void 0);
  (t.vp.clear(), t.wm.clear());
}
function pn(e, t, n, r) {
  let i = {
      accessToken: r,
      params: n,
      preciseLocationHeader: Kt(),
      sessionType: t,
    },
    a = e.get(L, void 0),
    o = a.latestSuccessfulPrewarm;
  if (
    !o ||
    o.accessToken !== i.accessToken ||
    o.preciseLocationHeader !== i.preciseLocationHeader
  )
    return;
  try {
    if (!o.isUsable()) return;
  } catch {
    return;
  }
  let s = i.params.voice_session_id,
    c = yn(o, i);
  if (!s || c === void 0 || a.invalidationVoiceSessionId === s) return;
  ((a.invalidationVoiceSessionId = s), (a.invalidationReason = c));
  let l = xn.safeParse(`${Cn}${c.slice(50)}`);
  if (l.success)
    return (F(e, s, l.data), gn(e, s).instantConnectCacheMissReason);
}
function mn(e, t) {
  P(e, t === `pc1` ? I.pc1Winner : I.pc2Winner);
}
function hn(e, t) {
  P(
    e,
    {
      timeout: I.raceTimedOut,
      cancelled: I.raceCancelled,
      candidate_failure: I.raceFailed,
    }[t],
  );
}
function gn(e, t) {
  let { cacheMiss: n } = e.get(L, void 0);
  return n?.voiceSessionId === t
    ? { instantConnectCacheMissReason: n.reason }
    : {};
}
function _n(e, t) {
  let n = at(e),
    { _instantConnect: r, tcConnect: i } = n,
    a = e.get(L, void 0),
    o = a.invalidationVoiceSessionId === t ? a.invalidationReason : void 0,
    s = r.clientFlags.includes(I.treatmentInFlightClaim);
  s &&
    r.raceStarted.isMarked() &&
    r.winner == null &&
    !r.clientFlags.includes(I.raceTimedOut) &&
    !r.clientFlags.includes(I.raceFailed) &&
    P(n, I.raceCancelled);
  let c = i.isSuccessful() && (!s || r.winner != null);
  return {
    ...(r.clientFlags.length > 0 ? { clientFlags: [...r.clientFlags] } : {}),
    ...(o === void 0 ? {} : { instantConnectInvalidationReason: o }),
    ...(c ? { instantConnectPrefetchUsed: r.winner === `pc1` } : {}),
  };
}
function vn(e, t) {
  if (t === `backend_mode`)
    return e.sessionType === `vp` ? e.params.voice_mode : e.sessionType;
  if (t === `gizmo_id`) {
    let t = e.params.conversation_mode;
    return t && `gizmo_id` in t ? t.gizmo_id : void 0;
  }
  return e.params[t];
}
function yn(e, t) {
  for (let [n, r, i] of wn)
    if ((i == null || i === e.sessionType) && vn(e, n) !== vn(t, n))
      return bn[`${Sn}${r}`];
}
var I, L, bn, xn, Sn, Cn, wn;
function Tn() {
  return (Tn = e(() => {
    (ut(),
      he(),
      Ne(),
      m(),
      pt(),
      sn(),
      (I = {
        treatmentCacheMiss: `voice_instant_connect_treatment_cache_miss`,
        treatmentInFlightClaim: `voice_instant_connect_treatment_in_flight_claim`,
        preparedApplied: `voice_instant_connect_prepared_applied`,
        preparedActivationFailed: `voice_instant_connect_prepared_activation_failed`,
        validationConfirmed: `voice_instant_connect_validation_confirmed`,
        replacementCreated: `voice_instant_connect_replacement_created`,
        validationFailed: `voice_instant_connect_validation_failed`,
        pc1Winner: `voice_instant_connect_pc1_winner`,
        pc2Winner: `voice_instant_connect_pc2_winner`,
        raceTimedOut: `voice_instant_connect_race_timed_out`,
        raceCancelled: `voice_instant_connect_race_cancelled`,
        raceFailed: `voice_instant_connect_race_failed`,
      }),
      (L = s(d, (e) => ({
        latestSuccessfulPrewarm: void 0,
        invalidationVoiceSessionId: void 0,
        invalidationReason: void 0,
        cacheMiss: void 0,
        prefetchAccounting: { vp: new Map(), wm: new Map() },
      }))),
      (bn = We),
      (xn = w(O)),
      (Sn = `CHATGPT_VOICE_INSTANT_CONNECT_INVALIDATION_REASON_`),
      (Cn = `CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_INVALIDATION_`),
      (wn = [
        [`conversation_id`, `CONVERSATION_ID`],
        [`backend_mode`, `BACKEND_MODE`],
        [`chat_mode`, `CHAT_MODE`, `wm`],
        [`gizmo_id`, `GIZMO_ID`],
        [`system_prompt_type`, `SYSTEM_PROMPT_TYPE`, `vp`],
        [`history_and_training_disabled`, `TEMPORARY_CONVERSATION`],
        [`model_slug`, `MODEL_SLUG`],
        [`model_slug_advanced`, `MODEL_SLUG_ADVANCED`, `vp`],
        [`backend_reasoning_effort`, `BACKEND_REASONING_EFFORT`, `wm`],
        [`voice`, `VOICE`],
        [`language_code`, `LANGUAGE_CODE`],
      ]));
  }))();
}
async function En() {
  try {
    return (await navigator.permissions.query({ name: `microphone` })).state;
  } catch {
    return `unknown`;
  }
}
function Dn() {
  return (Dn = e(() => {
    T();
  }))();
}
var On, kn, An, jn, Mn, Nn, Pn, Fn, In, Ln, R;
function Rn() {
  return (Rn = e(() => {
    (x(),
      T(),
      Ct(),
      Dn(),
      (On = `391813552`),
      (kn = 864e5),
      (An = !1),
      (jn = 7),
      (Mn = 30),
      (Nn = !1),
      (Pn = 144e5),
      (Fn = { disableExposureLog: !0 }),
      (In = {
        cache_ttl_ms: Pn,
        enabled: !1,
        microphone_permission_eligibility_enabled: Nn,
        new_user_eligibility_enabled: An,
        new_user_window_days: jn,
        recent_voice_window_days: Mn,
      }),
      (Ln = class {
        isEnabled(e, t) {
          return this.getPolicyParameter(e, `enabled`, t);
        }
        isRecentVoiceUseRequired(e) {
          return (
            !this.getPolicyParameter(e, `new_user_eligibility_enabled`) &&
            !this.getPolicyParameter(
              e,
              `microphone_permission_eligibility_enabled`,
            )
          );
        }
        isRecentVoiceUseEligible(e) {
          let t = e.get(wt);
          if (typeof t != `string`) return !1;
          let n = Date.parse(t);
          if (!Number.isFinite(n)) return !1;
          let r = this.getPolicyParameter(e, `recent_voice_window_days`),
            i = Number.isFinite(r) && r >= 0 ? r : Mn;
          return n > Date.now() - i * kn;
        }
        isNewUserEligible(e, t) {
          if (!t || !this.getPolicyParameter(e, `new_user_eligibility_enabled`))
            return !1;
          let n = this.getPolicyParameter(e, `new_user_window_days`),
            r = Number.isFinite(n) && n >= 0 ? n : jn;
          return Date.now() - t * 1e3 < r * kn;
        }
        async isMicrophonePermissionEligible(e) {
          return this.getPolicyParameter(
            e,
            `microphone_permission_eligibility_enabled`,
          )
            ? (await En()) === `granted`
            : !1;
        }
        getCacheTtlMs(e) {
          let t = this.getPolicyParameter(e, `cache_ttl_ms`);
          return Number.isFinite(t) && t > 0 ? t : Pn;
        }
        getPolicyParameter(e, t, n = Fn) {
          let r = In[t];
          try {
            return e.get(Me)?.getLayer(On, n).get(t, r) ?? r;
          } catch (e) {
            return (
              E.debug(`[voice] Instant-connect policy unavailable`, {
                safe: { parameter: t },
                sensitive: { error: e },
              }),
              r
            );
          }
        }
      }),
      (R = new Ln()));
  }))();
}
function zn(e) {
  return C(e, Vn);
}
function Bn(e, t) {
  return zn(e) && R.isEnabled(e, t);
}
var Vn;
function Hn() {
  return (Hn = e(() => {
    (x(), Rn(), (Vn = `994921855`));
  }))();
}
var Un;
function Wn() {
  return (Wn = e(() => {
    Un = () => crypto.randomUUID();
  }))();
}
function Gn(e) {
  let t = JSON.stringify(e, (e, t) =>
    t && typeof t == `object` && !Array.isArray(t)
      ? Object.fromEntries(
          Object.entries(t).sort(([e], [t]) => (e < t ? -1 : +(e > t))),
        )
      : t,
  );
  if (t === void 0) throw TypeError(`Value cannot be serialized as JSON`);
  return t;
}
function Kn(e, t) {
  e.set(qn, ({ sampleHistory: e }) => ({
    latestSample: t,
    sampleHistory:
      t == null ? [] : [...e, { ...t, webrtcStats: void 0 }].slice(-7200),
  }));
}
var qn;
function Jn() {
  return (Jn = e(() => {
    (he(),
      m(),
      (qn = oe(d, () => ({ latestSample: null, sampleHistory: [] }))),
      te(d, ({ get: e }) => e(qn).latestSample),
      te(d, ({ get: e }) => e(qn).sampleHistory));
  }))();
}
function Yn(e, { localIntervalOverrideMs: t } = {}) {
  let n = e.get(Ie, `2048788910`);
  return {
    enabled: n?.get(`enabled`, 2) ?? 2,
    intervalMs: t ?? n?.get(`intervalMs`, 1e3) ?? 1e3,
  };
}
function Xn(e) {
  return C(e, `675831937`);
}
function Zn() {
  return (Zn = e(() => {
    (le(), x());
  }))();
}
function z(e) {
  return typeof e == `number` && Number.isFinite(e) ? e : void 0;
}
function B(e) {
  let t = z(e);
  return t !== void 0 && t >= 0 ? t : void 0;
}
function V(e, t) {
  if (e === void 0) return;
  if (t === void 0) return e;
  let n = e - t;
  return n >= 0 ? n : void 0;
}
function Qn(e, t) {
  return t === void 0 ? 0 : Math.max(0, e - t);
}
function $n(e) {
  let t = Reflect.get(e, `kind`) ?? Reflect.get(e, `mediaType`);
  return e.type === `inbound-rtp` && t === `audio`;
}
function er(e) {
  return Array.from(e.values()).filter($n);
}
function tr(e) {
  let t = Array.from(e.values()),
    n = t.find((e) => e.type === `transport`),
    r = Reflect.get(n ?? {}, `selectedCandidatePairId`);
  if (typeof r == `string`) {
    let t = e.get(r);
    if (t?.type === `candidate-pair`) return t;
  }
  return t.find(
    (e) => e.type === `candidate-pair` && Reflect.get(e, `selected`) === !0,
  );
}
function nr(e, t) {
  if (typeof e.id == `string` && e.id.length > 0) return e.id;
  let n = B(Reflect.get(e, `ssrc`));
  return n === void 0 ? `inbound-audio-${t}` : `ssrc-${n}`;
}
function rr(e, t) {
  let n = t ? Reflect.get(t, `codecId`) : void 0;
  return ir((typeof n == `string` ? e.get(n) : void 0)?.clockRate);
}
function ir(e) {
  let t = z(e);
  return t !== void 0 && t > 0 ? t : void 0;
}
function ar() {
  return (ar = e(() => {}))();
}
function or(e, t, n) {
  let r = (e - t) >>> 0;
  return ((r > 2147483647 ? r - 4294967296 : r) / n) * 1e3;
}
function sr() {
  return (
    typeof RTCRtpSender == `function` &&
    typeof RTCRtpReceiver == `function` &&
    typeof RTCRtpScriptTransform == `function` &&
    typeof Worker == `function` &&
    `transform` in RTCRtpSender.prototype &&
    `transform` in RTCRtpReceiver.prototype
  );
}
function cr(e) {
  return {
    concealedSamples: B(e?.concealedSamples),
    concealmentEvents: B(e?.concealmentEvents),
    silentConcealedSamples: B(e?.silentConcealedSamples),
    packetsLost: B(e?.packetsLost),
  };
}
function lr(e) {
  return Object.values(e).some((e) => e !== void 0);
}
var ur, dr;
function fr() {
  return (fr = e(() => {
    ((ur = 50),
      (dr = class {
        audioTransceiver;
        getStats;
        includeWebRTCStats;
        audioRtpTransformWorker = null;
        latestAudioOutboundRtpTimestamp;
        latestAudioInboundRtpTimestamp;
        statsTimer = null;
        defaultLatency;
        sampling = !1;
        previousInboundAudioCounters;
        constructor(e) {
          ((this.audioTransceiver = e.audioTransceiver),
            (this.getStats = e.getStats),
            (this.defaultLatency = e.defaultLatency),
            (this.includeWebRTCStats = e.includeWebRTCStats ?? (() => !1)));
        }
        start({ sampleIntervalMs: e = this.defaultLatency, onSample: t } = {}) {
          (this.startRtpTimestampCapture(),
            this.startSampling({ sampleIntervalMs: e, onSample: t }));
        }
        startRtpTimestampCapture() {
          this.startAudioRtpTimestampCapture();
        }
        startSampling({
          sampleIntervalMs: e = this.defaultLatency,
          onSample: t,
        } = {}) {
          (this.stopSampling(),
            (this.statsTimer = window.setInterval(() => {
              this.sampleOnce(t);
            }, e)));
        }
        stop() {
          (this.stopSampling(), this.stopAudioRtpTimestampCapture());
        }
        destroy() {
          this.stop();
        }
        stopSampling() {
          (this.statsTimer != null && window.clearInterval(this.statsTimer),
            (this.statsTimer = null));
        }
        startAudioRtpTimestampCapture() {
          if (sr()) {
            this.stopAudioRtpTimestampCapture();
            try {
              let e = new Worker(
                new URL(
                  `` +
                    new URL(
                      `rtp-transform-worker.client-27691be44d13.js`,
                      import.meta.url,
                    ).href,
                  `` + import.meta.url,
                ),
                { type: `module` },
              );
              ((e.onmessage = (e) => {
                let { type: t, rtpTimestamp: n } = e.data ?? {};
                Number.isFinite(n) &&
                  (t === `outbound-audio-rtp-timestamp` &&
                    (this.latestAudioOutboundRtpTimestamp = n),
                  t === `inbound-audio-rtp-timestamp` &&
                    (this.latestAudioInboundRtpTimestamp = n));
              }),
                (this.audioTransceiver.sender.transform =
                  new RTCRtpScriptTransform(e, {
                    name: `captureOutboundAudioRtpTimestamp`,
                  })),
                (this.audioTransceiver.receiver.transform =
                  new RTCRtpScriptTransform(e, {
                    name: `captureInboundAudioRtpTimestamp`,
                  })),
                (this.audioRtpTransformWorker = e));
            } catch {
              this.stopAudioRtpTimestampCapture();
            }
          }
        }
        stopAudioRtpTimestampCapture() {
          if (sr()) {
            try {
              this.audioTransceiver.sender.transform = null;
            } catch {}
            try {
              this.audioTransceiver.receiver.transform = null;
            } catch {}
          }
          (this.audioRtpTransformWorker?.terminate(),
            (this.audioRtpTransformWorker = null),
            (this.latestAudioOutboundRtpTimestamp = void 0),
            (this.latestAudioInboundRtpTimestamp = void 0),
            (this.previousInboundAudioCounters = void 0));
        }
        async sampleOnce(e) {
          if (this.sampling) return;
          this.sampling = !0;
          let t;
          try {
            let n = this.latestAudioOutboundRtpTimestamp,
              r = this.latestAudioInboundRtpTimestamp;
            if (
              n === void 0 ||
              r === void 0 ||
              !Number.isFinite(n) ||
              !Number.isFinite(r)
            )
              return;
            t = await this.getStats();
            let i = Array.from(t.values()),
              a = i.find($n),
              o = i.find(
                (e) =>
                  e.type === `outbound-rtp` &&
                  Reflect.get(e, `kind`) === `audio`,
              );
            (a?.codecId && t.get(a.codecId), o?.codecId && t.get(o.codecId));
            let s = rr(t, o) ?? rr(t, a);
            if (s === void 0) return;
            let c = z(a?.jitterBufferDelay),
              l = z(a?.jitterBufferEmittedCount),
              u = c !== void 0 && l !== void 0 && l > 0 ? (c / l) * 1e3 : 0,
              d = or(n, r, s),
              f = d + u,
              p = cr(a),
              m = V(
                p.concealedSamples,
                this.previousInboundAudioCounters?.concealedSamples,
              ),
              h = V(
                p.concealmentEvents,
                this.previousInboundAudioCounters?.concealmentEvents,
              ),
              g = V(
                p.silentConcealedSamples,
                this.previousInboundAudioCounters?.silentConcealedSamples,
              ),
              _ = V(
                p.packetsLost,
                this.previousInboundAudioCounters?.packetsLost,
              );
            lr(p) && (this.previousInboundAudioCounters = p);
            let v = m === void 0 ? void 0 : (m / s) * 1e3,
              y = (v ?? 0) > 0 || (h ?? 0) > 0 || (g ?? 0) > 0,
              b = `none`;
            (v ?? 0) >= ur ? (b = `severe`) : y && (b = `gap`);
            let x = Date.now();
            e?.({
              outTs: n,
              inTs: r,
              clockRateHz: s,
              audioE2eLatencyMs: f,
              rtpDeltaMs: d,
              jitterBufferDelayMs: u,
              jitterBufferDelaySeconds: c,
              jitterBufferEmittedCount: l,
              ...p,
              concealedSamplesDelta: m,
              concealedAudioDeltaMs: v,
              concealmentEventsDelta: h,
              silentConcealedSamplesDelta: g,
              packetsLostDelta: _,
              gapSeverity: b,
              sampledAtMs: x,
              webrtcStats: void 0,
            });
          } catch {
            return;
          } finally {
            this.sampling = !1;
          }
        }
      }));
  }))();
}
function pr(e, { pc: t, audioTransceiver: n }) {
  let r = Xn(e),
    i = k(A.sessionType(e)),
    a = Yn(e, { localIntervalOverrideMs: null }),
    o;
  if (r) {
    let e = i && !!(a.enabled & 2),
      r = !i && !!(a.enabled & 1);
    (e || r) &&
      ((o = new dr({
        audioTransceiver: n,
        getStats: () => t.getStats(),
        defaultLatency: a.intervalMs,
        includeWebRTCStats: () => !1,
      })),
      o.startRtpTimestampCapture());
  }
  return o;
}
function mr(
  e,
  {
    e2eMonitor: t,
    getReportedVoiceMode: n,
    voiceSessionId: i,
    isMonitoring: a,
  },
) {
  if (!t) {
    Kn(e, null);
    return;
  }
  let o = Yn(e, { localIntervalOverrideMs: null });
  (Kn(e, null),
    t.startSampling({
      sampleIntervalMs: o.intervalMs,
      onSample: (t) => {
        a() &&
          (Kn(e, t),
          r(e, ze, {
            outboundAudioRtpTimestamp: ve(t.outTs),
            inboundAudioRtpTimestamp: ve(t.inTs),
            audioE2eLatencyMs: t.audioE2eLatencyMs,
            rtpDeltaMs: t.rtpDeltaMs,
            jitterBufferDelayMs: t.jitterBufferDelayMs,
            voiceSessionId: i,
            voiceMode: n(),
          }),
          E.debug(`[transceiver] E2E latency sample`, {
            safe: {},
            sensitive: { sample: t },
          }));
      },
    }));
}
function hr() {
  return (hr = e(() => {
    (ee(), ut(), se(), T(), Jn(), Zn(), fr(), Tt());
  }))();
}
function gr(e, t, n) {
  if (n === void 0) return e;
  let r = V(t, n);
  return r === void 0 ? e : (e ?? 0) + r;
}
var _r, vr, yr, H, br, xr, Sr;
function Cr() {
  return (Cr = e(() => {
    ((_r = 48e3),
      (vr = 100),
      (yr = 0.01),
      (H = 1e3),
      (br = 3e4),
      (xr = class {
        audioGapWindowTracker = new Sr();
        summary;
        networkTelemetrySamples = [];
        observe(e, t, n) {
          let r = this.audioGapWindowTracker.observe(e, t);
          (this.accumulateSummary(r, n), this.observeNetworkTelemetry(e, t[0]));
        }
        getSummary(e = Date.now()) {
          let t = this.getEndSessionNetworkTelemetry(e);
          return this.summary
            ? t
              ? { ...this.summary, endSessionNetworkTelemetry: t }
              : this.summary
            : t
              ? { endSessionNetworkTelemetry: t }
              : void 0;
        }
        observeNetworkTelemetry(e, t) {
          if (!t) return;
          let n = typeof e.values == `function` ? tr(e) : void 0,
            r = B(t.timestamp) ?? Date.now();
          (this.networkTelemetrySamples.push({
            timestampMs: r,
            packetsLost: z(t.packetsLost),
            packetsReceived: B(t.packetsReceived),
            candidatePairId: n?.id,
            stunRequestsSent: B(n?.requestsSent),
            stunResponsesReceived: B(n?.responsesReceived),
          }),
            (this.networkTelemetrySamples = this.networkTelemetrySamples.filter(
              (e) => r - e.timestampMs <= br,
            )));
        }
        getEndSessionNetworkTelemetry(e) {
          let t = e - br,
            n = this.networkTelemetrySamples.filter(
              (n) => n.timestampMs >= t && n.timestampMs <= e,
            ),
            r = n[0],
            i = n[n.length - 1];
          if (!r || !i || r === i) return;
          let a = i.timestampMs - r.timestampMs;
          if (a <= 0) return;
          let o, s, c, l;
          for (let e = 1; e < n.length; e++) {
            let t = n[e - 1],
              r = n[e];
            (t.packetsLost !== void 0 &&
              r.packetsLost !== void 0 &&
              (o = (o ?? 0) + r.packetsLost - t.packetsLost),
              (s = gr(s, r.packetsReceived, t.packetsReceived)),
              t.candidatePairId !== void 0 &&
                t.candidatePairId === r.candidatePairId &&
                ((c = gr(c, r.stunRequestsSent, t.stunRequestsSent)),
                (l = gr(l, r.stunResponsesReceived, t.stunResponsesReceived))));
          }
          let u = o !== void 0 && s !== void 0 ? o + s : void 0;
          return {
            aggregateTelemetryDurationSeconds: a / H,
            packetsLostCount: o,
            packetsReceivedCount: s,
            packetLossRatio:
              o !== void 0 && u !== void 0 && u > 0
                ? Math.min(1, Math.max(0, o / u))
                : void 0,
            stunRequestsSentCount: c,
            stunResponsesReceivedCount: l,
          };
        }
        accumulateSummary(e, t) {
          if (!e.hasCurrentStats) return;
          let n = e.silentDeltaMs ?? 0,
            r = e.nonSilentDeltaMs ?? 0,
            i = this.summary ?? {
              thresholdMs: vr,
              silentTotalMs: 0,
              silentCount: 0,
              nonSilentTotalMs: 0,
              nonSilentCount: 0,
              activeOutputAudioRmsThresholdRatio: yr,
              webrtcStatsPollingIntervalMs: t,
            };
          this.summary = {
            ...i,
            silentTotalMs: i.silentTotalMs + n,
            silentCount: i.silentCount + +(n >= vr),
            nonSilentTotalMs: i.nonSilentTotalMs + r,
            nonSilentCount: i.nonSilentCount + +(r >= vr),
            remoteOutputAudioTrackDurationMs:
              e.remoteOutputAudioTrackDeltaMs === void 0
                ? i.remoteOutputAudioTrackDurationMs
                : (i.remoteOutputAudioTrackDurationMs ?? 0) +
                  e.remoteOutputAudioTrackDeltaMs,
            activeOutputAudioDurationMs:
              e.activeOutputAudioDeltaMs === void 0
                ? i.activeOutputAudioDurationMs
                : (i.activeOutputAudioDurationMs ?? 0) +
                  e.activeOutputAudioDeltaMs,
          };
        }
      }),
      (Sr = class {
        previousByStream = new Map();
        observe(e, t) {
          let n = new Map(),
            r = !1,
            i,
            a,
            o,
            s;
          return (
            t.forEach((t, c) => {
              let l = nr(t, c),
                u = this.previousByStream.get(l),
                d = { ...u },
                f = B(t.concealedSamples);
              if (f !== void 0) {
                let n = B(t.silentConcealedSamples) ?? 0,
                  o = Qn(f, u?.concealedSamples),
                  s = Math.min(Qn(n, u?.silentConcealedSamples), o),
                  c = Math.max(0, o - s),
                  l = rr(e, t) ?? _r;
                ((d.concealedSamples = f),
                  (d.silentConcealedSamples = n),
                  u?.concealedSamples !== void 0 &&
                    ((i = (i ?? 0) + (s / l) * H),
                    (a = (a ?? 0) + (c / l) * H)),
                  (r = !0));
              }
              let p = B(t.totalSamplesDuration);
              if (p !== void 0) {
                let e = Qn(p, u?.totalSamplesDuration),
                  n = e * H,
                  i = B(t.totalAudioEnergy);
                if (
                  ((d.totalSamplesDuration = p),
                  (o = (o ?? 0) + n),
                  i === void 0)
                )
                  delete d.totalAudioEnergy;
                else {
                  let t = u?.totalAudioEnergy;
                  if (((d.totalAudioEnergy = i), t !== void 0 && e > 0)) {
                    let r = Math.max(0, i - t),
                      a = Math.sqrt(r / e) >= yr ? n : 0;
                    s = (s ?? 0) + a;
                  }
                }
                r = !0;
              }
              Object.keys(d).length > 0 && n.set(l, d);
            }),
            (this.previousByStream = n),
            {
              hasCurrentStats: r,
              silentDeltaMs: i,
              nonSilentDeltaMs: a,
              remoteOutputAudioTrackDeltaMs: o,
              activeOutputAudioDeltaMs: s,
            }
          );
        }
        reset() {
          this.previousByStream.clear();
        }
      }));
  }))();
}
var wr;
function Tr() {
  return (Tr = e(() => {
    (Cr(),
      (wr = class {
        previousInboundAudioStats;
        audioGapWindowTracker = new Sr();
        sample(e) {
          let t = er(e),
            n = t[0];
          if (!n) return;
          let r = this.audioGapWindowTracker.observe(e, t),
            i = {
              jitterBufferDelay: B(n.jitterBufferDelay),
              jitterBufferEmittedCount: B(n.jitterBufferEmittedCount),
              packetsReceived: B(n.packetsReceived),
            },
            a = this.previousInboundAudioStats;
          this.previousInboundAudioStats = i;
          let o =
              a === void 0
                ? void 0
                : V(i.jitterBufferDelay, a.jitterBufferDelay),
            s =
              a === void 0
                ? void 0
                : V(i.jitterBufferEmittedCount, a.jitterBufferEmittedCount),
            c = o !== void 0 && s !== void 0 && s > 0 ? (o / s) * 1e3 : null,
            l =
              a !== void 0 &&
              i.packetsReceived !== void 0 &&
              a.packetsReceived !== void 0
                ? (V(i.packetsReceived, a.packetsReceived) ?? 0)
                : 0,
            u = B(tr(e)?.currentRoundTripTime);
          return {
            receivedPacketsDelta: l,
            outputAudioBufferDepthMs: c,
            serviceRttMs: u === void 0 ? null : u * 1e3,
            outputAudioBytesReceived: B(n.bytesReceived) ?? null,
            outputAudioPacketsReceived: B(n.packetsReceived) ?? null,
            outputAudioPacketsLost: z(n.packetsLost) ?? null,
            outputAudioSilentGapMs: r.silentDeltaMs ?? null,
            outputAudioNonSilentGapMs: r.nonSilentDeltaMs ?? null,
          };
        }
        reset() {
          ((this.previousInboundAudioStats = void 0),
            this.audioGapWindowTracker.reset());
        }
      }));
  }))();
}
function Er(e) {
  return (
    (e?.getSynchronizationSources?.() ?? []).find((e) =>
      Number.isFinite(e.rtpTimestamp),
    )?.rtpTimestamp ?? null
  );
}
var Dr;
function Or() {
  return (Or = e(() => {
    (Tr(),
      (Dr = class {
        getStats;
        receiver;
        timerId = null;
        sampling = !1;
        run = null;
        sampler = new wr();
        constructor(e) {
          ((this.getStats = e.getStats), (this.receiver = e.receiver ?? null));
        }
        start({ sampleIntervalMs: e = 500, onSample: t }) {
          this.stop();
          let n = Symbol();
          ((this.run = n),
            (this.timerId = window.setInterval(
              () => void this.sampleOnce(n, t),
              e,
            )));
        }
        stop() {
          ((this.run = null),
            (this.sampling = !1),
            this.timerId != null && window.clearInterval(this.timerId),
            (this.timerId = null));
        }
        destroy() {
          (this.stop(), this.sampler.reset());
        }
        async sampleOnce(e, t) {
          if (!(this.run !== e || this.sampling)) {
            this.sampling = !0;
            try {
              let n = await this.getStats();
              if (this.run !== e) return;
              let r = this.sampler.sample(n);
              if (!r) return;
              t({
                outputAudioFirstChunkReceivedTs:
                  r.receivedPacketsDelta > 0 ? Date.now() / 1e3 : null,
                outputAudioPlayoutStartTs: null,
                outputAudioBufferDepthMs: r.outputAudioBufferDepthMs,
                serviceRttMs: r.serviceRttMs,
                outputAudioBytesReceived: r.outputAudioBytesReceived,
                outputAudioPacketsReceived: r.outputAudioPacketsReceived,
                outputAudioPacketsLost: r.outputAudioPacketsLost,
                outputAudioSilentGapMs: r.outputAudioSilentGapMs,
                outputAudioNonSilentGapMs: r.outputAudioNonSilentGapMs,
                outputAudioReceivedRtpts: Er(this.receiver),
              });
            } catch {
              return;
            } finally {
              this.run === e && (this.sampling = !1);
            }
          }
        }
      }));
  }))();
}
var U, kr, Ar, jr;
function Mr() {
  return (Mr = e(() => {
    (hr(),
      Or(),
      (U = {
        end: () => {},
        start: () => {},
        time: (e) => e(),
        timeAsync: (e) => e(),
      }),
      (kr = {
        _peerConnection: { preConnectionSetup: U },
        _preConnect: {
          blankTransceiver: U,
          createOffer: U,
          dataChannel: U,
          eventHandlers: U,
          getPeerConnection: U,
          setLocalDescription: U,
        },
        _parameterResolution: {
          voiceCommit: U,
          backendReasoningEffort: U,
          workModelSlug: U,
        },
      }),
      (Ar = class {
        async preConnectionSetup(
          e,
          {
            applyEventHandlers: t,
            existingConnection: n,
            getPeerConnection: r,
            onDataChannelCreated: i,
            onPeerConnectionCreated: a,
            onTransceiverCreated: o,
            timings: s = kr,
          },
        ) {
          let { _peerConnection: c, _preConnect: l } = s;
          c.preConnectionSetup.start();
          let u = l.getPeerConnection.time(() => {
              if (n) return n.pc;
              if (!r)
                throw Error(`getPeerConnection is required for fresh setup`);
              return r();
            }),
            d = l.dataChannel.time(
              () =>
                n?.dataChannel ??
                u.createDataChannel(``, { negotiated: !0, id: 0 }),
            ),
            f = l.eventHandlers.time(() =>
              t?.({
                dataChannel: d,
                getEventTimestamp: () => performance.now(),
                getPeerConnectionState: () => {
                  let e = r?.() ?? u;
                  return {
                    connectionState: e.connectionState,
                    iceConnectionState: e.iceConnectionState,
                  };
                },
                pc: u,
              }),
            ),
            { audioTransceiver: p, videoTransceiver: m } =
              l.blankTransceiver.time(() => ({
                audioTransceiver:
                  n?.audioTransceiver ?? u.addTransceiver(`audio`),
                videoTransceiver:
                  n?.videoTransceiver ??
                  u.addTransceiver(`video`, { direction: `sendonly` }),
              })),
            h = () => {
              (a?.(u), i?.(d), o?.(`audio`, p), o?.(`video`, m));
            };
          if ((f ? f(h) : h(), n))
            return (
              await l.createOffer.timeAsync(
                async () => (
                  await l.setLocalDescription.timeAsync(() =>
                    Promise.resolve(),
                  ),
                  n.offer
                ),
              ),
              c.preConnectionSetup.end(),
              n
            );
          let g = new Dr({
              getStats: () => u.getStats(),
              receiver: p.receiver,
            }),
            _ = pr(e, { pc: u, audioTransceiver: p }),
            v = {
              phase: `idle`,
              start: ({
                onClientMetricsSample: t,
                getReportedVoiceMode: n,
                voiceSessionId: r,
              }) => {
                v.phase === `idle` &&
                  ((v.phase = `started`),
                  t && g.start({ onSample: t }),
                  mr(e, {
                    e2eMonitor: _,
                    getReportedVoiceMode: n,
                    voiceSessionId: r,
                    isMonitoring: () => v.phase === `started`,
                  }));
              },
              stop: () => {
                v.phase !== `stopped` &&
                  ((v.phase = `stopped`),
                  d.removeEventListener(`close`, v.stop),
                  g.destroy(),
                  _?.destroy());
              },
            };
          d.addEventListener(`close`, v.stop);
          let y;
          try {
            y = await l.createOffer.timeAsync(async () => {
              let e = await u.createOffer();
              return (
                await l.setLocalDescription.timeAsync(() =>
                  u.setLocalDescription(e),
                ),
                e
              );
            });
          } catch (e) {
            throw (
              v.stop(),
              d.readyState !== `closed` && d.close(),
              u.signalingState !== `closed` && u.close(),
              e
            );
          }
          return (
            c.preConnectionSetup.end(),
            {
              audioTransceiver: p,
              dataChannel: d,
              offer: y,
              pc: u,
              startMonitoring: v.start,
              stopMonitoring: v.stop,
              videoTransceiver: m,
            }
          );
        }
      }),
      (jr = new Ar()));
  }))();
}
function Nr() {
  return new Promise((e, t) => {
    let n = indexedDB.open(Br, Vr);
    ((n.onupgradeneeded = () => {
      let e = n.result;
      e.objectStoreNames.contains(W) || e.createObjectStore(W);
    }),
      (n.onsuccess = () => e(n.result)),
      (n.onerror = () =>
        t(n.error ?? Error(`Certificate storage request failed`))));
  });
}
function Pr(e, t) {
  return new Promise((n, r) => {
    let i = e.transaction(W, `readonly`).objectStore(W).get(t);
    ((i.onsuccess = () => {
      try {
        let e = i.result;
        n(e);
      } catch (e) {
        r(e instanceof Error ? e : Error(String(e)));
      }
    }),
      (i.onerror = () =>
        r(i.error ?? Error(`Certificate storage request failed`))));
  });
}
function Fr(e, t, n) {
  return new Promise((r, i) => {
    let a = e.transaction(W, `readwrite`).objectStore(W).put(n, t);
    ((a.onsuccess = () => r()),
      (a.onerror = () =>
        i(a.error ?? Error(`Certificate storage request failed`))));
  });
}
function Ir(e) {
  let t = Date.now();
  return e.expires <= t;
}
async function Lr() {
  try {
    `storage` in navigator &&
      `persist` in navigator.storage &&
      (await navigator.storage.persist());
  } catch (e) {
    E.debug(`[voice] Certificate persistence unavailable`, {
      safe: {},
      sensitive: { error: e },
    });
  }
}
async function Rr(e) {
  return await RTCPeerConnection.generateCertificate(e);
}
async function zr(e = {}) {
  let { generationParams: t = Ur, disablePersistence: n = !1 } = e;
  if (!n && `indexedDB` in window)
    try {
      await Lr();
      let e = await Nr(),
        n;
      try {
        let r = await Pr(e, Hr);
        if (r && !Ir(r)) return r;
        let i = await Rr(t);
        return (
          (n = Fr(e, Hr, i).catch((e) => {
            E.debug(`[voice] Certificate persistence unavailable`, {
              safe: {},
              sensitive: { error: e },
            });
          })),
          i
        );
      } finally {
        n ? n.then(() => e.close()) : e.close();
      }
    } catch (e) {
      E.debug(`[voice] Certificate cache unavailable`, {
        safe: {},
        sensitive: { error: e },
      });
    }
  return Rr(t);
}
var Br, Vr, W, Hr, Ur;
function Wr() {
  return (Wr = e(() => {
    (T(),
      (Br = `webrtc-cert-db`),
      (Vr = 1),
      (W = `certs`),
      (Hr = `ecdsa-p256:v1`),
      (Ur = { name: `ECDSA`, namedCurve: `P-256`, expires: 31536e6 }));
  }))();
}
function Gr() {
  if (typeof document > `u`) return;
  let e = document.head.querySelectorAll(`meta[http-equiv="origin-trial"]`);
  for (let t of e) if (t.content === Yr) return;
  let t = document.createElement(`meta`);
  ((t.httpEquiv = `origin-trial`), (t.content = Yr), document.head.append(t));
}
function Kr(e) {
  return !(
    !e ||
    e.signalingState === `closed` ||
    e.connectionState !== `new` ||
    e.iceConnectionState !== `new`
  );
}
function qr() {
  if (((Xr = !0), X)) return X;
  let e = J;
  if (!Y) {
    let t = new Promise((e) => setTimeout(e, 0))
      .then(() => {
        if (e === J)
          return zr({
            generationParams: { name: `ECDSA`, namedCurve: `P-256` },
          });
      })
      .then((t) => {
        e === J && (K = t);
      })
      .catch((e) => {
        E.debug(`[voice] Certificate prewarm unavailable`, {
          safe: {},
          sensitive: { error: e },
        });
      })
      .finally(() => {
        Y === t && (Y = void 0);
      });
    Y = t;
  }
  return Jr();
}
function Jr() {
  if (X) return X;
  let e = J,
    t = new Promise((e) => setTimeout(e, 0))
      .then(() => {
        e !== J || Kr(G) || (G?.close(), (G = q.createPeerConnection(`cache`)));
      })
      .finally(() => {
        X === t && (X = void 0);
      });
  return ((X = t), t);
}
var Yr, G, K, Xr, q, J, Y, X;
function Zr() {
  return (Zr = e(() => {
    (T(),
      Wr(),
      (Yr = `AnY33Lstn7fSTXvj63Z4glPcRXtUukuM9rLN87JGOugFyfum9ckNUU3NYHeRLcp6TELT5wbCZih5SlHfumMbJAkAAABmeyJvcmlnaW4iOiJodHRwczovL2NoYXRncHQuY29tOjQ0MyIsImZlYXR1cmUiOiJXZWJSdGNTY3RwU25hcCIsImV4cGlyeSI6MTc5NDg3MzYwMCwiaXNTdWJkb21haW4iOnRydWV9`),
      (G = void 0),
      (K = void 0),
      (Xr = !1),
      (q = {
        createPeerConnection: (e) => (
          Gr(),
          K && Ir(K) && (K = void 0),
          K === void 0
            ? new RTCPeerConnection({ bundlePolicy: `max-bundle` })
            : new RTCPeerConnection({
                bundlePolicy: `max-bundle`,
                certificates: [K],
              })
        ),
        getFreshPeerConnection: (e) => {
          try {
            return G && Kr(G) ? G : (G?.close(), q.createPeerConnection(e));
          } finally {
            (Xr &&
              Jr().catch((e) => {
                E.debug(`[voice] Peer connection prewarm unavailable`, {
                  safe: {},
                  sensitive: { error: e },
                });
              }),
              (G = void 0));
          }
        },
        resetAll: () => {
          (J++,
            (Xr = !1),
            G?.close(),
            (Y = void 0),
            (X = void 0),
            (G = void 0),
            (K = void 0));
        },
      }),
      (J = 0));
  }))();
}
function Z(e) {
  return e instanceof Error ? e : Error(String(e));
}
function Qr(e) {
  let t = new Set();
  for (let n of e.split(/\r?\n/))
    if (n.startsWith(`a=ice-ufrag:`)) {
      let e = n.slice(12).trim();
      e && t.add(e);
    }
  if (t.size !== 1)
    throw Error(
      `Expected one server ICE ufrag in Instant Connect answer, found ${t.size}`,
    );
  return [...t][0];
}
function $r(e) {
  return e.status === 201;
}
function ei(e) {
  return e.status === 204;
}
function Q(e) {
  if (e)
    try {
      (e.stopMonitoring(),
        e.dataChannel.readyState !== `closed` && e.dataChannel.close());
    } finally {
      e.pc.signalingState !== `closed` && e.pc.close();
    }
}
function ti(e, t, n, r, i) {
  let a = [],
    o = [],
    s = new AbortController(),
    { promise: c, reject: l, resolve: u } = ie(),
    d,
    f,
    p = `buffering`,
    m = () => ({
      connectionState: r.connectionState,
      iceConnectionState: r.iceConnectionState,
    }),
    h = (e) => {
      p !== `detached` && (p === `live` ? e() : a.push(e));
    },
    g = (e) =>
      new Proxy(e, {
        get: (e, t) => {
          let n = Reflect.get(e, t, e);
          return typeof n == `function` ? n.bind(e) : n;
        },
        set: (e, t, n) => {
          if (
            typeof t != `string` ||
            !t.startsWith(`on`) ||
            typeof n != `function`
          )
            return Reflect.set(e, t, n, e);
          let r = n,
            i = (t) => {
              let n = performance.now();
              if (p === `detached`) return;
              let i = m();
              h(() => {
                let a = d,
                  o = f;
                ((d = n), (f = i));
                try {
                  r.call(e, t);
                } finally {
                  ((d = a), (f = o));
                }
              });
            };
          return (
            o.push((n) => {
              Reflect.get(e, t, e) === i && Reflect.set(e, t, n ? r : null, e);
            }),
            Reflect.set(e, t, i, e)
          );
        },
      }),
    _ = {
      activate: () => {
        if (p === `buffering`)
          try {
            p = `flushing`;
            for (let e of a) e();
            ((a.length = 0), o.forEach((e) => e(!0)), (p = `live`));
          } catch (e) {
            throw (_.detach(Z(e)), e);
          }
      },
      applyEventHandlers: ({ dataChannel: n, pc: r }) => (
        e._instantConnect.candidates[t].eventHandlersAttached.mark(),
        i({
          dataChannel: g(n),
          getEventTimestamp: () => d ?? performance.now(),
          getPeerConnectionState: () => f ?? m(),
          pc: g(r),
        }),
        h
      ),
      attachAbortSignal: (e) => {
        let n = () =>
          _.detach(Z(e.reason ?? `Instant Connect ${t} was aborted`));
        (e.addEventListener(`abort`, n, { once: !0, signal: s.signal }),
          e.aborted && n());
      },
      detach: (e) => {
        p !== `detached` &&
          ((p = `detached`),
          (a.length = 0),
          s.abort(),
          o.forEach((e) => e(!1)),
          l(e));
      },
      ready: c,
    };
  c.catch(() => {});
  let v = e._instantConnect.candidates[t],
    y = () => {
      _.detach(Error(`Instant Connect ${t} received a terminal startup error`));
    };
  return (
    n.addEventListener(
      `message`,
      (e) => {
        if (typeof e.data != `string`) return;
        let t, i, a, o;
        try {
          let n = JSON.parse(e.data);
          ((t = n?.type), (o = n?.data));
        } catch {
          return;
        }
        if (t === `error`) {
          y();
          return;
        }
        if (t === `data_message`) {
          if (typeof o == `string`)
            try {
              let e = JSON.parse(o);
              ((i = e?.type), (a = e?.payload?.new_state));
            } catch {}
          if (i === `error`) {
            y();
            return;
          }
          (v.firstDataMessage.mark(),
            (v.connectionStateAtFirstDataMessage = r.connectionState),
            (v.iceConnectionStateAtFirstDataMessage = r.iceConnectionState),
            (v.dataChannelStateAtFirstDataMessage = n.readyState),
            (v.firstDataMessageInnerType = typeof i == `string` ? i : void 0),
            (v.firstDataMessageState = typeof a == `string` ? a : void 0),
            s.abort(),
            u(void 0));
        }
      },
      { signal: s.signal },
    ),
    _
  );
}
function $(e, t, n) {
  return Gn({
    accessToken: n,
    preciseLocationHeader: Kt(),
    ...Object.fromEntries(ni[e].map((e) => [e, t[e]])),
  });
}
var ni, ri, ii;
function ai() {
  return (ai = e(() => {
    (ut(),
      T(),
      pt(),
      Tn(),
      Wn(),
      sn(),
      Mr(),
      Rn(),
      Zr(),
      Ot(),
      (ni = {
        vp: [
          `conversation_id`,
          `deprecate_celsius`,
          `entrypoint_id`,
          `model_slug`,
          `model_slug_advanced`,
          `thinking_effort`,
          `voice`,
          `language_code`,
          `voice_mode`,
          `conversation_mode`,
          `history_and_training_disabled`,
          `enable_message_streaming`,
          `model_speaks_first`,
          `voice_landing`,
          `timezone_offset_min`,
          `user_locale`,
          `jobs_mock_interview_config`,
          `system_prompt_type`,
        ],
        wm: [
          `conversation_id`,
          `deprecate_celsius`,
          `entrypoint_id`,
          `model_slug`,
          `backend_reasoning_effort`,
          `voice`,
          `language_code`,
          `voice_landing`,
          `timezone_offset_min`,
          `timezone`,
          `user_locale`,
          `history_and_training_disabled`,
          `conversation_mode`,
          `system_hints`,
          `bidi_prompt_overrides`,
          `bidi_system_prompt_override`,
          `structured_system_prompt_personality_override`,
          `chat_mode`,
          `backend_model`,
          `backend_thinking_effort`,
          `backend_service_tier`,
          `client_tools`,
        ],
      }),
      (ri = class {
        caches = { vp: new Map(), wm: new Map() };
        cacheCreations = { vp: new Map(), wm: new Map() };
        candidateEventBuffers = new WeakMap();
        bufferApplyEventHandlers(e, t, n) {
          let r = at(e);
          return (e) => {
            let i = ti(r, t ? `pc1` : `pc2`, e.dataChannel, e.pc, n);
            return (
              this.candidateEventBuffers.set(e.pc, i),
              i.applyEventHandlers(e)
            );
          };
        }
        async createCache(e, t, n, r = {}) {
          let i = $(t, n, r.accessToken);
          if (
            (this.pruneUnusableCacheEntries(e, t),
            this.getUsableCacheEntry(e, t, i))
          )
            return { type: `success` };
          let a = this.cacheCreations[t].get(i);
          if (a) {
            if (!a.signal.aborted) return { type: `alreadyInProgress` };
            this.cacheCreations[t].delete(i);
          }
          un(e, t, i);
          let o = Array.from(this.caches[t].entries()).at(-1),
            s = o?.[0],
            c = o?.[1],
            l = new AbortController();
          if ((this.cacheCreations[t].set(i, l), r.signal && !c)) {
            let e = () => l.abort(r.signal?.reason);
            (r.signal.addEventListener(`abort`, e, {
              once: !0,
              signal: l.signal,
            }),
              r.signal.aborted && e());
          }
          let u = c?.pc,
            d = c;
          try {
            (l.signal.throwIfAborted(),
              (u ??= q.getFreshPeerConnection(`cache`)));
            let a = u;
            d ??= await jr.preConnectionSetup(e, {
              getPeerConnection: () => a,
            });
            let o = structuredClone(n);
            (delete o.parent_message_id,
              (o.voice_session_id =
                c?.voiceSessionParams.voice_session_id ?? Un()),
              (o.voice_status_request_id = o.voice_session_id),
              s && this.caches[t].delete(s));
            let f = await N.startTransceiverSession(e, {
              accessToken: r.accessToken,
              dataChannelId: 0,
              offer: d.offer,
              payload: o,
              phase: `prefetch`,
              proofOfWorkAnswer: r.proofOfWorkAnswer ?? null,
              serverUfragId: c?.serverUfragId,
              signal: l.signal,
              type: `instant_connect`,
            });
            if (!$r(f))
              throw Error(
                `Expected Instant Connect prefetch to create server state, received status ${f.status}`,
              );
            let p = await f.text();
            l.signal.throwIfAborted();
            let m = {
              ...d,
              answerSdp: p,
              candidateId: `pc1`,
              createdAt: Date.now(),
              serverUfragId: Qr(p),
              voiceSessionParams: o,
            };
            if (this.cacheCreations[t].get(i) !== l)
              throw Error(`Instant Connect cache creation was invalidated`);
            return (this.caches[t].set(i, m), { type: `success` });
          } catch (n) {
            return (
              l.signal.aborted ||
                un(
                  e,
                  t,
                  i,
                  O.CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_TRANSPORT_PREFETCH_FAILED,
                  { overwrite: !0 },
                ),
              d ? Q(d) : u?.close(),
              { type: `failed`, err: Z(n) }
            );
          } finally {
            this.cacheCreations[t].get(i) === l &&
              this.cacheCreations[t].delete(i);
          }
        }
        invalidateCache(e, t, n) {
          let r = $(e, t, n),
            i = this.cacheCreations[e].get(r),
            a = this.caches[e].get(r);
          return (
            i?.abort(`Instant Connect cache invalidated`),
            this.cacheCreations[e].delete(r),
            this.removeCacheEntry(e, r),
            i !== void 0 || a !== void 0
          );
        }
        getCachedVoiceSessionId(e, t, n, r) {
          let i = $(t, n, r),
            a = this.getUsableCacheEntry(e, t, i);
          if (a) return a.voiceSessionParams.voice_session_id;
        }
        clear(e) {
          for (let e of [`vp`, `wm`]) {
            for (let t of this.cacheCreations[e].values())
              t.abort(`Instant Connect cache cleared`);
            this.cacheCreations[e].clear();
            for (let t of this.caches[e].values()) Q(t);
            this.caches[e].clear();
          }
          fn(e);
        }
        raceCache(e, t, n, r) {
          let i = at(e);
          if (n.voice_mode === `standard`)
            return (
              pn(e, t, n, r.accessToken) ||
                F(
                  e,
                  n.voice_session_id,
                  O.CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_NO_WARM_SESSION_UNSUPPORTED_BACKEND_MODE,
                ),
              this.activateFreshCandidateEventHandlers(r.freshConnectionBundle),
              { type: `cacheMiss` }
            );
          let a = $(t, n, r.accessToken),
            o = this.getUsableCacheEntry(e, t, a);
          if (!o) {
            let o = this.cacheCreations[t].get(a);
            if ((!o || o.signal.aborted) && !pn(e, t, n, r.accessToken)) {
              let i = dn(
                e,
                t,
                a,
                Array.from(this.caches[t].entries()).some(
                  ([e, n]) => e === $(t, n.voiceSessionParams, r.accessToken),
                ),
              );
              F(e, n.voice_session_id, i);
            }
            return (
              cn(e, i, `miss`),
              this.activateFreshCandidateEventHandlers(r.freshConnectionBundle),
              { type: `cacheMiss` }
            );
          }
          (this.caches[t].delete(a), cn(e, i, `hit`));
          let s;
          try {
            s = r.preConnectionSetup(o);
          } catch (e) {
            throw (P(i, I.preparedActivationFailed), Q(o), e);
          }
          let c = this.candidateEventBuffers.get(o.pc);
          if ((this.candidateEventBuffers.delete(o.pc), !c))
            throw (
              P(i, I.preparedActivationFailed),
              Q(o),
              s.catch(() => {}),
              Error(`Instant Connect cached candidate was not prepared`)
            );
          let l = ie(),
            u = (e) =>
              l.promise.then((t) => {
                if (e.pc.signalingState !== `closed`)
                  return e.audioTransceiver.sender.replaceTrack(t);
              }),
            d = new AbortController(),
            f = AbortSignal.timeout(Dt(e)),
            p = r.signal ? AbortSignal.any([f, r.signal]) : f,
            m = [],
            h = i._instantConnect;
          ((h.cacheAgeMs = Date.now() - o.createdAt),
            (h.voiceSessionId = o.voiceSessionParams.voice_session_id),
            (h.serverId = o.serverUfragId),
            (h.sessionType = t),
            h.raceStarted.mark());
          let g,
            _,
            v = Promise.any([
              this.startCached(
                i,
                o,
                c,
                m,
                p,
                () => u(o),
                async () => {
                  try {
                    (await s,
                      P(i, I.preparedApplied),
                      await o.pc.setRemoteDescription({
                        sdp: o.answerSdp,
                        type: `answer`,
                      }));
                  } catch (e) {
                    throw (
                      _ == null &&
                        !p.aborted &&
                        P(i, I.preparedActivationFailed),
                      e
                    );
                  }
                  return o;
                },
              ),
              this.startFresh(
                e,
                i,
                o,
                r.freshConnectionBundle,
                m,
                r,
                p,
                d,
                u,
                (e) => {
                  g = e;
                },
              ),
            ])
              .then((t) => {
                let r = t.candidate;
                ((_ = r.candidateId),
                  d.abort(`Instant Connect winner selected`),
                  m
                    .filter(({ eventBuffer: e }) => e !== t.eventBuffer)
                    .forEach(({ candidate: e, eventBuffer: t }) => {
                      (t.detach(
                        Error(`Instant Connect candidate lost the race`),
                      ),
                        Q(e));
                    }));
                try {
                  t.eventBuffer.activate();
                } catch (e) {
                  throw (
                    r.candidateId === `pc1` && P(i, I.preparedActivationFailed),
                    t.eventBuffer.detach(Z(e)),
                    Q(r),
                    e
                  );
                }
                return (
                  (h.winner = r.candidateId),
                  h.winnerSelected.mark(),
                  r.candidateId === `pc2` &&
                    F(
                      e,
                      n.voice_session_id,
                      O.CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_TRANSPORT_CACHE_MISS,
                    ),
                  mn(i, r.candidateId),
                  r
                );
              })
              .catch((e) => {
                p.aborted
                  ? hn(i, p.reason === f.reason ? `timeout` : `cancelled`)
                  : hn(i, `candidate_failure`);
                let t = p.aborted
                  ? Z(p.reason)
                  : Error(`Instant Connect race failed`, { cause: e });
                d.abort(`Instant Connect race failed`);
                for (let { candidate: e, eventBuffer: n } of m)
                  (n.detach(t), Q(e));
                throw (_ == null && !r.signal?.aborted && g?.(), t);
              });
          return (
            v.catch(() => {}),
            { futureWinner: v, setAudioTrack: l.resolve, type: `raceStarted` }
          );
        }
        async startCached(e, t, n, r, i, a, o) {
          let s = e._instantConnect.candidates[t.candidateId];
          try {
            (n.attachAbortSignal(i), r.push({ candidate: t, eventBuffer: n }));
            let e = await o();
            return (
              s.signalingCompleted.mark(),
              a().catch((e) => {
                E.debug(
                  `[instant-connect] Failed to attach the microphone track`,
                  {
                    safe: { candidateId: t.candidateId },
                    sensitive: { error: e },
                  },
                );
              }),
              await n.ready,
              s.becameUsable.mark(),
              { candidate: e, eventBuffer: n }
            );
          } catch (e) {
            throw (
              (s.failure = Z(e).message),
              s.failed.mark(),
              n.detach(Z(e)),
              Q(t),
              e
            );
          }
        }
        async startFresh(e, t, n, r, i, a, o, s, c, l) {
          let u = AbortSignal.any([s.signal, o]),
            d = await r,
            f = { ...d, candidateId: `pc2` },
            p = this.candidateEventBuffers.get(d.pc);
          if ((this.candidateEventBuffers.delete(d.pc), !p))
            throw (
              Q(f),
              Error(`Instant Connect fresh candidate was not prepared`)
            );
          if (u.aborted)
            throw (
              p.detach(Error(`Instant Connect fresh candidate was aborted`)),
              Q(f),
              Error(`Instant Connect fresh candidate was aborted`)
            );
          return this.startCached(
            t,
            f,
            p,
            i,
            u,
            () => c(f),
            async () => {
              let r;
              try {
                r = await N.startTransceiverSession(e, {
                  accessToken: a.accessToken,
                  dataChannelId: 0,
                  eventSource: a.eventSource,
                  deferUserPerceivedError: l,
                  offer: d.offer,
                  payload: n.voiceSessionParams,
                  phase: `race`,
                  timings: t,
                  proofOfWorkAnswer: a.proofOfWorkAnswer ?? null,
                  serverUfragId: n.serverUfragId,
                  signal: u,
                  type: `instant_connect`,
                  voiceMetadata: {
                    ...a.voiceMetadata,
                    sessionId: n.voiceSessionParams.voice_session_id ?? void 0,
                  },
                });
              } catch (e) {
                throw (u.aborted || P(t, I.validationFailed), e);
              }
              if (((t._instantConnect.pc2ResponseStatus = r.status), ei(r)))
                throw (
                  P(t, I.validationConfirmed),
                  Error(`Instant Connect server match found; PC2 is not needed`)
                );
              if (!$r(r))
                throw (
                  P(t, I.validationFailed),
                  Error(
                    `Expected an Instant Connect server match result, received status ${r.status}`,
                  )
                );
              try {
                let e = await r.text();
                (await f.pc.setRemoteDescription({ sdp: e, type: `answer` }),
                  u.throwIfAborted());
              } catch (e) {
                throw (u.aborted || P(t, I.validationFailed), e);
              }
              return (P(t, I.replacementCreated), f);
            },
          );
        }
        activateFreshCandidateEventHandlers(e) {
          e.then(({ pc: e }) => {
            let t = this.candidateEventBuffers.get(e);
            (this.candidateEventBuffers.delete(e), t?.activate());
          }).catch(() => {});
        }
        isCacheEntryUsable(e, t) {
          return (
            Date.now() - t.createdAt <= R.getCacheTtlMs(e) &&
            t.pc.signalingState === `have-local-offer` &&
            t.pc.connectionState !== `closed` &&
            t.pc.connectionState !== `failed` &&
            t.pc.iceConnectionState !== `closed` &&
            t.pc.iceConnectionState !== `failed` &&
            t.dataChannel.readyState !== `closed`
          );
        }
        getUsableCacheEntry(e, t, n) {
          let r = this.caches[t].get(n);
          if (r && !this.isCacheEntryUsable(e, r)) {
            (un(
              e,
              t,
              n,
              Date.now() - r.createdAt > R.getCacheTtlMs(e)
                ? O.CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_TRANSPORT_CACHE_EXPIRED
                : O.CHATGPT_VOICE_INSTANT_CONNECT_CACHE_MISS_REASON_TRANSPORT_CACHE_UNAVAILABLE,
              { overwrite: !0 },
            ),
              this.removeCacheEntry(t, n));
            return;
          }
          return r;
        }
        pruneUnusableCacheEntries(e, t) {
          for (let [n, r] of this.caches[t])
            this.isCacheEntryUsable(e, r) || this.removeCacheEntry(t, n);
        }
        removeCacheEntry(e, t) {
          let n = this.caches[e].get(t);
          (this.caches[e].delete(t), Q(n));
        }
      }),
      (ii = new ri()));
  }))();
}
function oi(
  e,
  {
    sessionType: t,
    voiceMode: n,
    chatMode: r,
    deprecateCelsius: i,
    disableExposureLog: a = !0,
  },
) {
  return t !== `wm` || n !== `wingman` || r === `work`
    ? !1
    : (i ??
        e
          .get(Me)
          ?.getLayer(`227870931`, { disableExposureLog: a })
          .get(`deprecate_celsius`, !1) ??
        !1);
}
function si() {
  return (si = e(() => {
    x();
  }))();
}
var ci, li;
function ui() {
  return (ui = e(() => {
    ((ci = t(_(), 1)),
      he(),
      St(),
      et(),
      $e(),
      tt(),
      m(),
      (li = b(
        d,
        ({ conversationId: e, composerContext: t }, { get: n }) => {
          let r = t == null ? n(Ye, e) : t.conversationOrigin,
            i = t == null ? n(st, e) : n(bt, t).selectedModel,
            a = r === `tpp`,
            o = n(a ? ct : D).data,
            s = o?.modelConfigBySlug?.[i.slug];
          return {
            isWorkConversation: a,
            selectedModel: i,
            thinkingEffort:
              s?.configurableThinkingEffort &&
              (s.thinkingEfforts?.length ?? 0) > 0
                ? (i.thinkingEffort ??
                  o?.defaultThinkingEffortByModelSlug?.[i.slug])
                : void 0,
          };
        },
        { isEqual: ci.default },
      )));
  }))();
}
function di(e) {
  return C(e, `3012464398`) && !C(e, `3387372448`);
}
function fi(e, t) {
  let n = e.get(Pe),
    r =
      n.status === `allowed` &&
      `plan` in n &&
      n.plan !== Ae.FREE &&
      n.plan !== Ae.FREE_WORKSPACE &&
      n.plan !== Ae.GO;
  return di(e) && e.get(Ye, t) !== `tpp` && (r || !1);
}
function pi() {
  return (pi = e(() => {
    (Te(), tt(), x(), ye());
  }))();
}
function mi(
  e,
  {
    ambientParameters: t,
    explicitParameters: n,
    liveParameters: r,
    systemHints: i,
  },
) {
  let {
      backendReasoningEffort: a,
      conversationId: o,
      composerContext: s,
      gizmoId: c,
      historyAndTrainingDisabled: l,
      languageCode: u,
      sessionType: d,
      voice: f,
    } = t,
    {
      deprecateCelsius: p,
      modelSpeaksFirst: m,
      requestedVoiceMode: h,
      voiceSessionId: g,
      voiceStatus: _,
      workModelSlug: v,
    } = r,
    y = [],
    b =
      h ??
      A.requestedVoiceMode(
        e,
        A.isStandardVoiceSelected$(e) ? `standard` : `advanced`,
      ),
    {
      isWorkConversation: x,
      selectedModel: ee,
      thinkingEffort: te,
    } = e.get(li, { conversationId: o, composerContext: s }),
    S = n ? n.requested_default_model : ee.slug,
    ne =
      b === `advanced` && !k(d) && !(n && `thinking_effort` in n)
        ? te
        : n?.thinking_effort,
    re = k(d) && !x && fi(e, o),
    ie = {
      backend_reasoning_effort:
        k(d) && !re ? (n?.backend_reasoning_effort ?? a ?? `instant`) : void 0,
      conversation_id: n ? n.conversation_id : (e.get(Re, o) ?? void 0),
      entrypoint_id: n?.entrypoint_id,
      language_code: n?.language_code,
      parent_message_id: n?.parent_message_id,
      requested_default_model: S,
      thinking_effort: ne,
    },
    ae = S ?? `gpt-4o`,
    oe = n?.gizmo_id ?? c,
    C,
    se = x && v ? v : ee.slug,
    ce = Qe(e, o, x ? `tpp` : null, se),
    le = ce === `fast` || ce === `standard` ? ce : void 0,
    w = {
      ...ie,
      voice: n?.voice ?? f,
      language_code: ie.language_code ?? u,
      voice_session_id: g,
      voice_status_request_id: _?.voice_status_request_id ?? g,
      timezone_offset_min: new Date().getTimezoneOffset(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      user_locale: me(),
      voice_mode: b,
      model_slug: ae,
      model_slug_advanced: _ && b === `advanced` ? ae : void 0,
      chatreq_token:
        typeof _?.chatreq?.token == `string` ? _.chatreq.token : void 0,
      client_tools: y,
      history_and_training_disabled: l,
      conversation_mode: oe
        ? { kind: `gizmo_interaction`, gizmo_id: oe }
        : { kind: `primary_assistant` },
      ...(k(d) && i?.length ? { system_hints: [...i] } : {}),
      jobs_mock_interview_config: n?.jobsMockInterviewConfig,
      system_prompt_type: n?.system_prompt_type,
      ...(n?.voice_landing ? { voice_landing: n.voice_landing } : {}),
      bidi_prompt_overrides: void 0,
      bidi_system_prompt_override: C,
      structured_system_prompt_personality_override: void 0,
      chat_mode: x ? `work` : `chat`,
      backend_model: se,
      backend_thinking_effort: te,
      backend_service_tier: x && e.get(it, `local`) ? void 0 : le,
      model_speaks_first: m,
      enable_message_streaming: b !== `standard`,
    };
  return (
    _i(e, w, d, void 0, void 0),
    (w.deprecate_celsius = oi(e, {
      sessionType: d,
      voiceMode: w.voice_mode,
      chatMode: w.chat_mode,
      deprecateCelsius: p,
    })),
    w
  );
}
function hi(e, t) {
  if (t == null) return !1;
  let n = e.get(D).data?.alphaModelSlugs;
  return n
    ? t.includes(`alpha`) || n.some((e) => t.includes(e))
    : t.includes(`alpha`);
}
function gi(e, t) {
  let n = A.resolveVoiceOption$(e, `wingman`).modelSlug;
  n && (t.model_slug = n);
}
function _i(e, t, n, r, i) {
  (k(n) &&
    (t.chat_mode !== `work` &&
      t.backend_model === `auto` &&
      (t.backend_model =
        e.get(D).data?.versionOptions?.[0]?.modelSlugByLane.auto ??
        t.backend_model),
    hi(e, t.requested_default_model) || (t.requested_default_model = ``),
    hi(e, t.model_slug) || (t.model_slug = ``),
    hi(e, t.model_slug_advanced) || (t.model_slug_advanced = ``)),
    k(n) && gi(e, t));
}
async function vi(e, t, n, r) {
  n?.throwIfAborted();
  let i = e.get(Ce);
  if (i == null || !e.get(ke))
    throw Error(
      `Authenticated ChatGPT settings must be available before preparing voice`,
    );
  let a = e.get(be),
    o = r == null ? (ht(e, t) ?? _t(e)) : r.conversationDetailsTarget.gizmoId,
    { isWorkConversation: s } = e.get(li, {
      conversationId: t,
      composerContext: r,
    }),
    c = Promise.all([
      e.query.getData(Ee) ?? e.query.fetch(Ee),
      e.query.getData(yt) ?? e.query.fetch(yt),
      e.query.getData(D) ?? e.query.fetch(D),
      s ? (e.query.getData(ct) ?? e.query.fetch(ct)) : void 0,
      o != null && Ze(o)
        ? (e.query.getData(Ve, o) ?? e.query.fetch(Ve, o))
        : void 0,
    ]);
  if (
    (await (n == null ? c : Le(c, n)),
    n?.throwIfAborted(),
    e.get(Ce) !== i || e.get(be) !== a)
  )
    throw new DOMException(
      `Voice context changed while preparing the session`,
      `AbortError`,
    );
}
function yi() {
  return (yi = e(() => {
    (Te(),
      $e(),
      Xe(),
      Be(),
      vt(),
      tt(),
      xt(),
      de(),
      mt(),
      h(),
      ge(),
      ui(),
      rt(),
      pi(),
      si(),
      Tt());
  }))();
}
export {
  En as A,
  Gt as B,
  Un as C,
  Bn as D,
  zn as E,
  F,
  Ut as G,
  en as H,
  un as I,
  At as J,
  Ht as K,
  ln as L,
  gn as M,
  _n as N,
  Rn as O,
  Tn as P,
  N as R,
  $n as S,
  Hn as T,
  $t as U,
  sn as V,
  tn as W,
  Ot as X,
  Dt as Y,
  Et as Z,
  Mr as _,
  pi as a,
  Cr as b,
  li as c,
  $ as d,
  ai as f,
  qr as g,
  Zr as h,
  vi as i,
  Dn as j,
  R as k,
  oi as l,
  q as m,
  mi as n,
  fi as o,
  ii as p,
  kt as q,
  yi as r,
  ui as s,
  _i as t,
  si as u,
  jr as v,
  Wn as w,
  ar as x,
  xr as y,
  Kt as z,
};
//# sourceMappingURL=voice-session-parameters-a760372242da.js.map
