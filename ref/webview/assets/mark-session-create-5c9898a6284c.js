const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./entry-4191e4806fa1.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  $jt as r,
  $un as i,
  B7t as a,
  Bpt as o,
  Bvt as s,
  GJt as c,
  Gvt as l,
  H7t as u,
  Hdn as d,
  Hpt as f,
  KJt as p,
  M_t as m,
  Ndn as h,
  Odn as g,
  P_t as _,
  QMt as v,
  Qjt as y,
  Qpt as b,
  Qun as x,
  Rdn as S,
  Sdn as C,
  Tdn as ee,
  Upt as te,
  V0t as ne,
  W7t as w,
  Wdn as re,
  Xun as ie,
  ZMt as T,
  ZRt as E,
  Zjt as D,
  Zun as ae,
  cdn as O,
  dkt as oe,
  f7t as se,
  iMt as k,
  jjt as ce,
  kjt as le,
  ldn as A,
  m9t as ue,
  mkt as j,
  nMt as M,
  nzt as de,
  qjt as N,
  rMt as P,
  tMt as F,
  udn as fe,
  vYt as pe,
} from "./app-shared-122c56612a72.js";
import {
  Akn as me,
  Axn as I,
  CCn as he,
  Exn as L,
  F6t as ge,
  Fxn as _e,
  G3t as R,
  G6t as ve,
  I6t as ye,
  Ixn as z,
  K6t as be,
  L6t as xe,
  Lkn as Se,
  NOt as Ce,
  OCn as we,
  Oxn as B,
  P6t as Te,
  R6t as Ee,
  S6t as V,
  Sfn as De,
  Txn as H,
  Ubn as U,
  Vkn as Oe,
  Vxn as W,
  W6t as ke,
  Wxn as G,
  _xn as K,
  dAn as Ae,
  dfn as je,
  eOn as Me,
  ebt as q,
  jOt as J,
  kbn as Ne,
  nbt as Pe,
  p8t as Fe,
  q6t as Ie,
  tbt as Y,
  vxn as X,
  z6t as Le,
  zkn as Re,
} from "./app-initial-69cd8dbddec5.js";
import {
  $n as ze,
  Qn as Be,
  Zn as Z,
  cr as Ve,
  dr as He,
  ir as Ue,
  lr as We,
  or as Ge,
  rr as Ke,
  sr as qe,
  tr as Je,
} from "./app-primary-1a9a7a89414a.js";
import {
  i as Ye,
  n as Xe,
  o as Ze,
  t as Qe,
} from "./timing-signals-86861dc5de38.js";
import { n as $e, t as et } from "./command-state-3569c152063f.js";
import { a as tt, o as nt, r as rt } from "./preferences-61543bcbfcd9.js";
import { i as it, r as at } from "./dsp-d87849a08e87.js";
import {
  a as ot,
  r as st,
  t as ct,
} from "./voice-configuration-manager-79167dc4b378.js";
import {
  A as lt,
  C as ut,
  D as dt,
  G as ft,
  K as pt,
  M as mt,
  N as ht,
  P as gt,
  R as _t,
  S as vt,
  T as yt,
  V as bt,
  _ as xt,
  b as St,
  f as Ct,
  h as wt,
  j as Tt,
  l as Et,
  m as Dt,
  p as Ot,
  r as kt,
  t as At,
  u as jt,
  v as Mt,
  w as Nt,
  y as Pt,
} from "./voice-session-parameters-a760372242da.js";
function Ft(e) {
  let t = K(e).getState();
  return t.voiceSessionId
    ? {
        voiceSessionId: t.voiceSessionId,
        conversationId: t.earlyServerThreadId ?? t.conversationId ?? void 0,
      }
    : null;
}
function It(e, t) {
  let r = Ft(e);
  if (r == null) return;
  let i = 0;
  (K(e).setState((e) => {
    ((e.metrics.voiceNavChangeSessionIndex += 1),
      (i = e.metrics.voiceNavChangeSessionIndex));
  }),
    n(e, qe, { ...r, stateName: t, sessionIndex: P(i) }));
}
function Lt(e) {
  It(e, Ve.CHATGPT_VOICE_NAVIGATION_STATE_PLUS_MENU_OPEN);
}
function Rt(e, { kind: t }) {
  (e.set(an, { voiceSessionId: K(e).getState().voiceSessionId, kind: t }),
    It(
      e,
      t === `file`
        ? Ve.CHATGPT_VOICE_NAVIGATION_STATE_FILES_OPEN
        : Ve.CHATGPT_VOICE_NAVIGATION_STATE_GALLERY_OPEN,
    ));
}
function zt(e) {
  let t = Ht(e);
  t != null && Ut(e, { kind: t, outcome: `canceled` });
}
function Bt(e, { uploads: t }) {
  let n = Ht(e),
    r = K(e).getState().voiceSessionId,
    i = new Set();
  if (n === `photo`) i.add(`photo`);
  else
    for (let e of t) i.add(e.file.type.startsWith(`image/`) ? `photo` : `file`);
  return (t, n) => {
    if (K(e).getState().voiceSessionId === r)
      for (let r of i) Ut(e, { kind: r, outcome: t, errorDetail: n });
  };
}
function Vt(e) {
  let t = !1;
  return (n, r) => {
    !ot(K(e).getState().sessionType) ||
      (n === `canceled` && t) ||
      ((t = !0), Ut(e, { kind: `composer_text`, outcome: n, errorDetail: r }));
  };
}
function Ht(e) {
  let t = e.get(an);
  return (
    e.set(an, null),
    t?.voiceSessionId === K(e).getState().voiceSessionId ? t.kind : null
  );
}
function Ut(e, { kind: t, outcome: r, errorDetail: i }) {
  let a = Ft(e);
  if (a == null) return;
  let o = {
    ...a,
    outcome: Wt(r),
    errorDetail: i?.trim().slice(0, 512) || void 0,
  };
  switch (t) {
    case `composer_text`:
      n(e, Je, o);
      break;
    case `file`:
      n(e, Ke, o);
      break;
    case `photo`:
      n(e, We, o);
  }
}
function Wt(e) {
  switch (e) {
    case `canceled`:
      return Ue.CHATGPT_VOICE_INPUT_OUTCOME_CANCELED;
    case `error`:
      return Ue.CHATGPT_VOICE_INPUT_OUTCOME_ERROR;
    case `success`:
      return Ue.CHATGPT_VOICE_INPUT_OUTCOME_SUCCESS;
  }
}
function Gt(e, { audioRoute: t, analyticsContext: r, nowMs: i = Date.now() }) {
  let { inputDevice: a, outputDevice: o } = t;
  if (!a?.name && !o?.name) return;
  let s = r ?? Ft(e);
  if (s == null) return;
  let c = [];
  K(e).setState((e) => {
    (a?.name &&
      e.metrics.lastAudioInputDeviceName !== a.name &&
      ((e.metrics.lastAudioInputDeviceName = a.name),
      c.push({
        connectionType: a.connectionType,
        direction: Ee.CHATGPT_VOICE_AUDIO_DEVICE_DIRECTION_INPUT,
        name: a.name,
      })),
      o?.name &&
        e.metrics.lastAudioOutputDeviceName !== o.name &&
        ((e.metrics.lastAudioOutputDeviceName = o.name),
        c.push({
          connectionType: o.connectionType,
          direction: Ee.CHATGPT_VOICE_AUDIO_DEVICE_DIRECTION_OUTPUT,
          name: o.name,
        })),
      c.length !== 0 &&
        ((e.metrics.audioRouteChangeCount += 1),
        (e.metrics.lastAudioRouteChangeTsMs = i),
        (e.metrics.lastAudioRouteChangeWasBackgrounded =
          e.metrics.backgroundedAtMs != null)));
  });
  for (let t of c)
    n(e, ye, {
      ...s,
      deviceCategory:
        t.connectionType ??
        xe.CHATGPT_VOICE_AUDIO_DEVICE_CONNECTION_TYPE_UNSPECIFIED,
      deviceDirection: t.direction,
      deviceName: t.name,
    });
}
function Kt(e) {
  let {
    audioRouteChangeCount: t,
    lastAudioRouteChangeTsMs: n,
    lastAudioRouteChangeWasBackgrounded: r,
  } = K(e).getState().metrics;
  return {
    ...(t > 0 ? { audioRouteChangeCount: t } : {}),
    ...(n == null ? {} : { lastAudioRouteChangeTsMs: n }),
    ...(r == null ? {} : { lastAudioRouteChangeWasBackgrounded: r }),
  };
}
function qt(e, { message: t }) {
  let n = nn.safeParse(t.metadata?.attachments ?? []);
  if (!n.success) return !1;
  let r = n.data.filter(({ is_big_paste: e }) => !e),
    i = rn.safeParse(t.content),
    a =
      r.some(({ mime_type: e }) => e?.startsWith(`image/`)) ||
      (i.success &&
        i.data.parts.some(
          (e) =>
            typeof e != `string` && e.content_type === `image_asset_pointer`,
        )),
    o = r.some(({ mime_type: e }) => !e?.startsWith(`image/`));
  return (
    a && Ut(e, { kind: `photo`, outcome: `success` }),
    o && Ut(e, { kind: `file`, outcome: `success` }),
    a || o
  );
}
function Jt(e, t) {
  let r = Ft(e);
  r != null && n(e, Ge, { ...r, state: t });
}
function Yt(e, { actor: t, state: r }) {
  let i = Ft(e);
  if (i == null) return;
  let a = 0,
    o = !1;
  (K(e).setState((e) => {
    switch (t) {
      case Z.CHATGPT_VOICE_ACTOR_USER:
        if (e.metrics.lastUserVoiceActorState === r) return;
        e.metrics.lastUserVoiceActorState = r;
        break;
      case Z.CHATGPT_VOICE_ACTOR_ASSISTANT:
        if (e.metrics.lastAssistantVoiceActorState === r) return;
        e.metrics.lastAssistantVoiceActorState = r;
        break;
      case Z.CHATGPT_VOICE_ACTOR_UNSPECIFIED:
      case Z.UNRECOGNIZED:
        return;
    }
    ((e.metrics.voiceActorStateChangeIndex += 1),
      (a = e.metrics.voiceActorStateChangeIndex),
      (o = !0));
  }),
    o && n(e, ze, { ...i, actor: t, state: r, stateChangeIndex: P(a) }));
}
function Xt(e, { actor: t, isSpeaking: n, nowMs: r = Date.now() }) {
  let i = K(e),
    a = i.getState();
  (t === `user` && a.isUserSpeaking === n) ||
    (t === `assistant` && a.isAssistantSpeaking === n) ||
    (i.setState((e) => {
      let i = e.metrics.speakingStateUpdatedAtMs;
      if (i != null && r > i) {
        let t = r - i;
        (e.isUserSpeaking && (e.metrics.userSpeakingTimeMs += t),
          e.isAssistantSpeaking && (e.metrics.assistantSpeakingTimeMs += t),
          e.isUserSpeaking &&
            e.isAssistantSpeaking &&
            (e.metrics.simultaneousSpeakingTimeMs += t));
      }
      ((e.metrics.speakingStateUpdatedAtMs = r),
        t === `user` ? (e.isUserSpeaking = n) : (e.isAssistantSpeaking = n));
    }),
    t === `user` &&
      Yt(e, {
        actor: Z.CHATGPT_VOICE_ACTOR_USER,
        state: n
          ? Be.CHATGPT_VOICE_ACTOR_STATE_SPEAKING
          : Be.CHATGPT_VOICE_ACTOR_STATE_LISTENING,
      }));
}
function Zt(e, t = q(e).session.getEndAsTimestamp() ?? Date.now()) {
  Qt(e, t);
  let {
    userSpeakingTimeMs: n,
    assistantSpeakingTimeMs: r,
    simultaneousSpeakingTimeMs: i,
  } = K(e).getState().metrics;
  return {
    ...(n > 0 ? { userSpeakingTimeMs: P(n) } : {}),
    ...(r > 0 ? { assistantSpeakingTimeMs: P(r) } : {}),
    ...(i > 0 ? { simultaneousSpeakingTimeMs: P(i) } : {}),
  };
}
function Qt(e, t) {
  K(e).setState((e) => {
    let n = e.metrics.speakingStateUpdatedAtMs;
    if (n == null || t <= n) return;
    let r = t - n;
    (e.isUserSpeaking && (e.metrics.userSpeakingTimeMs += r),
      e.isAssistantSpeaking && (e.metrics.assistantSpeakingTimeMs += r),
      e.isUserSpeaking &&
        e.isAssistantSpeaking &&
        (e.metrics.simultaneousSpeakingTimeMs += r),
      (e.metrics.speakingStateUpdatedAtMs = t));
  });
}
function $t(e, { isForegrounded: t, nowMs: r = Date.now() }) {
  let i = Ft(e);
  if (i == null) return;
  let a = !1;
  (K(e).setState((e) => {
    if (t) {
      let t = e.metrics.backgroundedAtMs;
      if (t == null) return;
      ((e.metrics.backgroundTotalDurationMs += Math.max(0, r - t)),
        (e.metrics.backgroundedAtMs = null),
        (e.metrics.lastForegroundTsMs = r),
        (a = !0));
      return;
    }
    e.metrics.backgroundedAtMs ??
      (e.metrics.firstBackgroundTsMs ?? (e.metrics.firstBackgroundTsMs = r),
      (e.metrics.lastBackgroundTsMs = r),
      (e.metrics.backgroundEnterCount += 1),
      (e.metrics.backgroundedAtMs = r),
      (a = !0));
  }),
    a && n(e, t ? ge : Te, i));
}
function en(e) {
  let t,
    n = K(e).subscribe(
      (e) => e.voiceSessionId,
      (n) => {
        if ((t?.(), (t = void 0), n == null || typeof document > `u`)) return;
        let r = () => {
          $t(e, { isForegrounded: document.visibilityState === `visible` });
        };
        (document.addEventListener(`visibilitychange`, r),
          r(),
          (t = () => {
            document.removeEventListener(`visibilitychange`, r);
          }));
      },
      { fireImmediately: !0 },
    );
  return () => {
    (n(), t?.());
  };
}
function tn(e, t = q(e).session.getEndAsTimestamp() ?? Date.now()) {
  K(e).setState((e) => {
    let n = e.metrics.backgroundedAtMs;
    n == null ||
      t <= n ||
      ((e.metrics.backgroundTotalDurationMs += t - n),
      (e.metrics.backgroundedAtMs = t));
  });
  let {
    firstBackgroundTsMs: n,
    lastBackgroundTsMs: r,
    lastForegroundTsMs: i,
    backgroundEnterCount: a,
    backgroundTotalDurationMs: o,
    backgroundedAtMs: s,
  } = K(e).getState().metrics;
  return {
    ...(n == null ? {} : { firstBackgroundTsMs: n }),
    ...(r == null ? {} : { lastBackgroundTsMs: r }),
    ...(i == null ? {} : { lastForegroundTsMs: i }),
    ...(a > 0 ? { backgroundEnterCount: a } : {}),
    ...(o > 0 ? { backgroundTotalDurationMs: o } : {}),
    wasBackgroundedAtEnd: s != null,
  };
}
var nn, rn, an;
function on() {
  return (on = e(() => {
    (b(),
      Fe(),
      He(),
      se(),
      fe(),
      E(),
      p(),
      Y(),
      X(),
      (nn = C(S({ is_big_paste: ee().nullish(), mime_type: d().nullish() }))),
      (rn = S({
        content_type: h(`multimodal_text`),
        parts: C(re([d(), S({ content_type: d().optional() })])),
      })),
      (an = w(c, () => null)));
  }))();
}
async function sn({
  room: e,
  event: t,
  voiceStore: n,
  options: r,
  recordInVoiceStore: i = !0,
}) {
  let a = n.scope.get(W),
    o = fn();
  (await e.localParticipant.publishData(o.encode(JSON.stringify(t)), r),
    i &&
      a === n.scope.get(W) &&
      n.setState((e) => {
        e.server.messages.push({
          ...t,
          timestamp: new Date(),
          source: `local`,
        });
      }));
}
function cn(e, t, n, r) {
  return sn({
    room: e,
    voiceStore: t,
    event: {
      type: B.TrackState,
      payload: {
        type: B.TrackState,
        track_id: n === `camera_front` ? `webcam` : `screenshare`,
        media_type: `video`,
        media_source: n,
        state: r,
      },
    },
  });
}
function ln(e, t, n, r) {
  return sn({
    room: e,
    voiceStore: t,
    event: {
      type: B.TrackState,
      payload: {
        type: B.TrackState,
        track_id: `microphone`,
        media_type: `audio`,
        media_source: n,
        state: r,
      },
    },
  });
}
async function un({ room: e, metrics: t }) {
  let n = fn();
  await e.localParticipant.publishData(
    n.encode(
      JSON.stringify({
        type: B.ClientMetrics,
        payload: { type: B.ClientMetrics, ...t },
      }),
    ),
  );
}
var dn, fn;
function pn() {
  return (pn = e(() => {
    (z(), I(), (fn = () => ((dn ||= new TextEncoder()), dn)));
  }))();
}
async function mn({ scope: e, room: t, expectedVoiceSessionId: n }) {
  if (!t) return;
  let r = await hn(t);
  if (n === e.get(W) && r && (Gt(e, { audioRoute: r }), T(e, gn)))
    try {
      await sn({
        room: t,
        voiceStore: K(e),
        event: {
          type: B.ClientMetadataUpdate,
          payload: {
            type: B.ClientMetadataUpdate,
            audio_route: {
              input_device: r.inputDevice,
              output_device: r.outputDevice,
            },
          },
        },
        options: { reliable: !0 },
      });
    } catch (e) {
      A.debug(`[voice] Failed to publish audio route metadata`, {
        safe: {},
        sensitive: { error: e },
      });
    }
}
async function hn(e, { snapshotActiveDevices: t = !1 } = {}) {
  if (e != null)
    try {
      let n = t
          ? {
              input: e.getActiveDevice(`audioinput`) || `default`,
              output: e.getActiveDevice(`audiooutput`) || `default`,
            }
          : void 0,
        r = await navigator.mediaDevices.enumerateDevices(),
        i = n?.input ?? (e.getActiveDevice(`audioinput`) || `default`),
        a = n?.output ?? (e.getActiveDevice(`audiooutput`) || `default`),
        o = r.find(
          ({ deviceId: e, kind: t }) => t === `audioinput` && e === i,
        )?.label,
        s = r.find(
          ({ deviceId: e, kind: t }) => t === `audiooutput` && e === a,
        )?.label,
        c = {
          inputDevice: o ? { name: o } : void 0,
          outputDevice: s ? { name: s } : void 0,
        };
      return c.inputDevice || c.outputDevice ? c : void 0;
    } catch (e) {
      A.debug(`[voice] Failed to capture audio route metadata`, {
        safe: {},
        sensitive: { error: e },
      });
    }
}
var gn;
function _n() {
  return (_n = e(() => {
    (v(), O(), z(), I(), X(), on(), pn(), (gn = `2942012831`));
  }))();
}
function vn(e, t, n) {
  let r = q(e),
    i = (e) => {
      switch (e) {
        case L.Retry:
          return V.CHATGPT_SURFACE_RETRY;
        case L.LoggedOut:
          return V.CHATGPT_SURFACE_LOGGED_OUT;
        case L.Composer:
          return V.CHATGPT_SURFACE_COMPOSER;
        case L.ModalNewChat:
          return V.CHATGPT_SURFACE_MODAL_NEW_CHAT;
        case L.ModalSwitchToStandard:
          return V.CHATGPT_SURFACE_MODAL_SWITCH_TO_STANDARD;
        case L.DeepLink:
          return V.CHATGPT_SURFACE_DEEP_LINK;
        case L.ModalVoicePicker:
          return V.CHATGPT_SURFACE_MODAL_VOICE_PICKER;
        case L.WingmanVoicePicker:
          return V.CHATGPT_SURFACE_WINGMAN_HOME_TAKEOVER;
        case L.LanguageLearningWidget:
          return V.CHATGPT_SURFACE_LANGUAGE_LEARNING_WIDGET;
        case L.Unknown:
        case L.WingmanIncallPromotion:
        case L.VoiceModeDropdown:
          return V.CHATGPT_SURFACE_UNKNOWN;
      }
    },
    a = (e) => {
      switch (e) {
        case `granted`:
          return R.CHATGPT_MICROPHONE_PERMISSIONS_STATE_GRANTED;
        case `denied`:
          return R.CHATGPT_MICROPHONE_PERMISSIONS_STATE_DENIED;
        case `prompt`:
          return R.CHATGPT_MICROPHONE_PERMISSIONS_STATE_ASKED;
        case `pending`:
          return R.CHATGPT_MICROPHONE_PERMISSIONS_STATE_ASKED;
        case `unknown`:
          return R.CHATGPT_MICROPHONE_PERMISSIONS_STATE_UNSPECIFIED;
      }
    },
    o = r.sessionConnected.getMarkAsTimestamp(),
    s = r.session.getStartAsTimestamp(),
    c = !o || !s ? void 0 : o - s;
  return {
    voiceSessionId: n,
    ...ht(e, n),
    ...mt(e, n),
    sessionCreateTime: r.session.getStartAsTimestamp(),
    sessionConnectionLatency: c,
    postCallCommitWaitStartTs: r.postCallCommitWait.getStartAsTimestamp(),
    postCallCommitWaitEndTs: r.postCallCommitWait.getEndAsTimestamp(),
    surface: i(e.get(Ze)),
    microphonePermissionState: a(e.get(Xe)),
    microphonePermissionsStartTime:
      r._microphonePermissions.request.getStartAsTimestamp(),
    microphonePermissionsEndTime:
      r._microphonePermissions.request.getEndAsTimestamp(),
    peerConnectionCreationStartTime:
      r._peerConnection.preConnectionSetup.getStartAsTimestamp(),
    peerConnectionCreationEndTime:
      r._peerConnection.preConnectionSetup.getEndAsTimestamp(),
    dataChannelCreationStartTime:
      r._preConnect.dataChannel.getStartAsTimestamp(),
    dataChannelCreationEndTime: r._preConnect.dataChannel.getEndAsTimestamp(),
    eventHandlersCreationStartTime:
      r._preConnect.eventHandlers.getStartAsTimestamp(),
    eventHandlersCreationEndTime:
      r._preConnect.eventHandlers.getEndAsTimestamp(),
    mediaTrackCreationStartTime:
      r._preConnect.blankTransceiver.getStartAsTimestamp(),
    mediaTrackCreationEndTime:
      r._preConnect.blankTransceiver.getEndAsTimestamp(),
    createOfferStartTime: r._preConnect.createOffer.getStartAsTimestamp(),
    createOfferEndTime: r._preConnect.createOffer.getEndAsTimestamp(),
    setLocalDescriptionStartTime:
      r._preConnect.setLocalDescription.getStartAsTimestamp(),
    setLocalDescriptionEndTime:
      r._preConnect.setLocalDescription.getEndAsTimestamp(),
    createAbortSignalStartTime:
      r._preConnect.createAbortSignal.getStartAsTimestamp(),
    createAbortSignalEndTime:
      r._preConnect.createAbortSignal.getEndAsTimestamp(),
    getStatusSentTime: r.getStatus.getStartAsTimestamp(),
    getStatusSuccessTime: r.getStatus.getEndAsTimestamp(),
    getStatusFailedTime: r.getStatus.getFailedAsTimestamp(),
    proofOfWorkStartTime: r.proofOfWork.getStartAsTimestamp(),
    proofOfWorkEndTime: r.proofOfWork.getEndAsTimestamp(),
    tcConnectTime: r.tcConnect.getStartAsTimestamp(),
    tcConnectSuccessTime: r.tcConnect.getEndAsTimestamp(),
    tcConnectFailTime: r.tcConnect.getFailedAsTimestamp(),
    getTokenSentTime: r.getToken.getStartAsTimestamp(),
    getTokenSuccessTime: r.getToken.getEndAsTimestamp(),
    getTokenFailedTime: r.getToken.getFailedAsTimestamp(),
    getTokenDomainLookupStartTime:
      r._getToken.domainLookup.getStartAsTimestamp(),
    getTokenDomainLookupEndTime: r._getToken.domainLookup.getEndAsTimestamp(),
    getTokenRequestStartTime: r._getToken.request.getStartAsTimestamp(),
    getTokenConnectStartTime: r._getToken.connect.getStartAsTimestamp(),
    getTokenConnectEndTime: r._getToken.connect.getEndAsTimestamp(),
    getTokenSecureConnectionStartTime:
      r._getToken.secureConnection.getMarkAsTimestamp(),
    getTokenResponseStartTime: r._getToken.response.getStartAsTimestamp(),
    getTokenResponseEndTime: r._getToken.response.getEndAsTimestamp(),
    getTokenLatencyMs: r._getToken.latency.getLatency(),
    audioInputAcquisitionStartTime:
      r._peerConnection.audioInputAcquisition.getStartAsTimestamp(),
    audioInputAcquisitionEndTime:
      r._peerConnection.audioInputAcquisition.getEndAsTimestamp(),
    audioTransceiverSetupStartTime:
      r._peerConnection.audioTransceiverSetup.getStartAsTimestamp(),
    audioTransceiverSetupEndTime:
      r._peerConnection.audioTransceiverSetup.getEndAsTimestamp(),
    qualityMonitorSetupStartTime:
      r._peerConnection.qualityMonitorSetup.getStartAsTimestamp(),
    qualityMonitorSetupEndTime:
      r._peerConnection.qualityMonitorSetup.getEndAsTimestamp(),
    setRemoteDescriptionStartTime:
      r._postConnect.setRemoteDescription.getStartAsTimestamp(),
    setRemoteDescriptionEndTime:
      r._postConnect.setRemoteDescription.getEndAsTimestamp(),
    conversationStartSuccessTime: r.conversationStart.getEndAsTimestamp(),
    conversationStartFailTime: r.conversationStart.getFailedAsTimestamp(),
    dataChannelOpenTime: r.dataChannelOpen.getMarkAsTimestamp(),
    conversationStartLatency: r.conversationLatency.getLatency(),
    sessionConnectedTime: r.sessionConnected.getMarkAsTimestamp(),
    userAbortTime: r.userAborted.getMarkAsTimestamp(),
    advancedVoiceDisclosureStartTime:
      r._interactivePreConnect.advancedVoiceDisclosure.getStartAsTimestamp(),
    advancedVoiceDisclosureEndTime:
      r._interactivePreConnect.advancedVoiceDisclosure.getEndAsTimestamp(),
    voicePickerStartTime:
      r._interactivePreConnect.voicePicker.getStartAsTimestamp(),
    voicePickerEndTime:
      r._interactivePreConnect.voicePicker.getEndAsTimestamp(),
    temporaryChatNoticeStartTime:
      r._interactivePreConnect.temporaryChatNotice.getStartAsTimestamp(),
    temporaryChatNoticeEndTime:
      r._interactivePreConnect.temporaryChatNotice.getEndAsTimestamp(),
    mode: t,
  };
}
function yn() {
  return (yn = e(() => {
    (Fe(), Y(), Qe(), I(), gt());
  }))();
}
var Q;
function bn() {
  return (bn = e(() => {
    Q = (function (e) {
      return (
        (e.EXCELLENT = `excellent`),
        (e.GOOD = `good`),
        (e.POOR = `poor`),
        (e.LOST = `lost`),
        (e.UNKNOWN = `unknown`),
        e
      );
    })({});
  }))();
}
function xn({ packets: e, packetsLost: t, fractionLost: n, rtt: r }) {
  let i;
  if (
    (e !== void 0 && t !== void 0
      ? (i = (t * 100) / e)
      : n !== void 0 && (i = n * 100),
    i === void 0 || r === void 0 || isNaN(i))
  )
    return;
  let a = (r * 1e3) / 2,
    o = a / 40;
  a > 160 && (o = (a - 120) / 10);
  let s = 100 - o - i;
  return Math.max(s, 0);
}
function Sn(e) {
  if (e === void 0) return Q.UNKNOWN;
  let t;
  return (
    (t =
      e <= 0
        ? 1
        : e >= 100
          ? 4.5
          : 1 + 0.035 * e + 7e-6 * e * (e - 60) * (100 - e)),
    t > 4 ? Q.EXCELLENT : t > 3.5 ? Q.GOOD : Q.POOR
  );
}
var Cn, wn, Tn, En, Dn;
function On() {
  return (On = e(() => {
    (O(),
      bn(),
      St(),
      (Cn = 1e3),
      (wn = 3),
      (Tn = 2e3),
      (En = class {
        pc;
        cb;
        reportTimerId;
        pollingTimerId;
        pollInFlight = !1;
        pollGeneration = 0;
        localWindow;
        remoteWindow;
        reportTimestamps;
        stale = !1;
        audioGapSummaryTracker = new Pt();
        constructor(e, t) {
          let n = wn;
          ((this.pc = e),
            (this.cb = t),
            (this.reportTimerId = void 0),
            (this.localWindow = {
              packetsLost: new Dn(n, `cumulative`),
              fractionLost: new Dn(n, `individual`),
              rtt: new Dn(n, `individual`),
            }),
            (this.remoteWindow = {
              packetsSent: new Dn(n, `cumulative`),
              packetsLost: new Dn(n, `cumulative`),
              rtt: new Dn(n, `individual`),
            }),
            (this.reportTimestamps = {}));
        }
        start() {
          this.reportTimerId ||
            this.pollingTimerId ||
            ((this.reportTimerId = window.setInterval(
              this.report.bind(this),
              500,
            )),
            (this.pollingTimerId = window.setInterval(() => {
              this.poll();
            }, Cn)));
        }
        stop() {
          ((this.pollGeneration += 1),
            window.clearInterval(this.reportTimerId),
            window.clearInterval(this.pollingTimerId),
            (this.reportTimerId = void 0),
            (this.pollingTimerId = void 0));
        }
        getAudioGapSummary() {
          return this.audioGapSummaryTracker.getSummary();
        }
        isFresh(e) {
          let t = !0;
          if (this.reportTimestamps[e.type] !== void 0) {
            let n = Date.now() - this.reportTimestamps[e.type] < Tn;
            t = e.timestamp !== this.reportTimestamps[e.type] || n;
          }
          return ((this.reportTimestamps[e.type] = e.timestamp), t);
        }
        async poll() {
          if (this.pollInFlight) return;
          this.pollInFlight = !0;
          let e = this.pollGeneration,
            t;
          try {
            t = await this.pc.getStats();
          } catch {
            return;
          } finally {
            this.pollInFlight = !1;
          }
          if (e !== this.pollGeneration) return;
          let n,
            r = {},
            i = [],
            a = !1;
          (t.forEach((e) => {
            let t = e.kind || e.mediaType;
            (e.type === `transport` &&
              e.selectedCandidatePairId &&
              (n = e.selectedCandidatePairId),
              e.type === `remote-inbound-rtp` &&
                t === `audio` &&
                ((a ||= !this.isFresh(e)),
                this.localWindow.packetsLost.push(e.packetsLost),
                this.localWindow.fractionLost.push(e.fractionLost)),
              vt(e) &&
                (i.push(e),
                (a ||= !this.isFresh(e)),
                this.remoteWindow.packetsSent.push(
                  e.packetsReceived !== void 0 && e.packetsLost !== void 0
                    ? e.packetsReceived + e.packetsLost
                    : void 0,
                ),
                this.remoteWindow.packetsLost.push(e.packetsLost)),
              e.type === `candidate-pair` && (r[e.id] = e));
          }),
            (this.stale = a),
            this.audioGapSummaryTracker.observe(t, i, Cn));
          let o = n !== void 0 && r[n];
          o
            ? (this.remoteWindow.rtt.push(o.currentRoundTripTime),
              this.localWindow.rtt.push(o.currentRoundTripTime))
            : A.error(`QualityMonitor no candidate-pair found!`);
        }
        report() {
          if (this.stale)
            return this.cb({ local: Q.UNKNOWN, general: Q.UNKNOWN });
          let e = xn({
              packets: void 0,
              packetsLost: this.localWindow.packetsLost.get(),
              fractionLost: this.localWindow.fractionLost.get(),
              rtt: this.localWindow.rtt.get(),
            }),
            t = [
              e,
              xn({
                packets: this.remoteWindow.packetsSent.get(),
                packetsLost: this.remoteWindow.packetsLost.get(),
                fractionLost: void 0,
                rtt: this.remoteWindow.rtt.get(),
              }),
            ].filter((e) => e !== void 0),
            n = t.length > 0 ? Math.min(...t) : void 0,
            r = Sn(e),
            i = Sn(n);
          this.cb({ local: r, general: i });
        }
      }),
      (Dn = class {
        size;
        type;
        buf;
        constructor(e, t) {
          ((this.size = e), (this.type = t), (this.buf = []));
        }
        push(e) {
          e !== void 0 &&
            (this.buf.length === this.size && this.buf.shift(),
            this.buf.push(e));
        }
        get() {
          if (this.buf.length !== 0)
            switch (this.type) {
              case `cumulative`: {
                let e = this.buf[0];
                return (this.buf[this.buf.length - 1] - e) / this.buf.length;
              }
              case `individual`:
                return this.buf.reduce((e, t) => e + t, 0) / this.buf.length;
            }
        }
      }));
  }))();
}
var kn;
function An() {
  return (An = e(() => {
    kn = class {
      static controller;
      static abortPendingNegotiation(e) {
        (this.controller?.abort(`[abort] ${e}`), (this.controller = void 0));
      }
      static clearNegotiation(e) {
        (e == null || this.controller?.signal === e) &&
          (this.controller = void 0);
      }
      static beginNegotiation() {
        return (
          this.abortPendingNegotiation(`Starting new negotiation`),
          (this.controller = new AbortController()),
          this.controller.signal
        );
      }
    };
  }))();
}
function jn({ scope: e, room: t }) {
  if (!T(e, Mn) || typeof navigator > `u`) return () => {};
  let n = navigator.connection;
  if (!n) return () => {};
  let r = () => {
    let r = {
      connection_type:
        typeof n.type == `string` && n.type.length > 0 ? n.type : void 0,
      effective_connection_type:
        typeof n.effectiveType == `string` && n.effectiveType.length > 0
          ? n.effectiveType
          : void 0,
      downlink_mbps:
        typeof n.downlink == `number` && Number.isFinite(n.downlink)
          ? n.downlink
          : void 0,
      rtt_ms:
        typeof n.rtt == `number` && Number.isFinite(n.rtt) ? n.rtt : void 0,
      save_data: typeof n.saveData == `boolean` ? n.saveData : void 0,
    };
    Object.values(r).some((e) => e !== void 0) &&
      sn({
        room: t,
        voiceStore: K(e),
        event: {
          type: B.ClientMetadataUpdate,
          payload: { type: B.ClientMetadataUpdate, network: r },
        },
        options: { reliable: !0 },
      }).catch((e) => {
        A.debug(`[voice] Failed to publish network metadata`, {
          safe: {},
          sensitive: { error: e },
        });
      });
  };
  return (
    r(),
    n.addEventListener?.(`change`, r),
    () => {
      n.removeEventListener?.(`change`, r);
    }
  );
}
var Mn;
function Nn() {
  return (Nn = e(() => {
    (v(), O(), I(), X(), pn(), (Mn = `2942012831`));
  }))();
}
function Pn(e) {
  return e.get(zn, void 0).waitOnDisconnect();
}
function Fn(e, t, n, r = !1) {
  return e.get(zn, void 0).waitBeforeStart(t, n, r);
}
function In(e, ...t) {
  e.get(zn, void 0).discardForTreatment(t);
}
function Ln(e) {
  e.get(zn, void 0).dispose();
}
var Rn, zn;
function Bn() {
  return (Bn = e(() => {
    (se(),
      pe(),
      fe(),
      j(),
      _(),
      l(),
      f(),
      G(),
      p(),
      v(),
      Y(),
      X(),
      (Rn = S({
        type: h(`voice-conversation-commit`),
        payload: S({
          voice_session_id: d().min(1),
          conversation_id: d().min(1).transform(o),
          parent_message_id: d().min(1),
        }),
      })),
      (zn = a(c, (e, { scope: n }) => {
        let r = new Map(),
          i = new Map(),
          a = new Map(),
          o,
          c,
          l;
        function u(e) {
          let t = new Set();
          for (let r of e)
            if (r) {
              t.add(r);
              let e = n.get(me, r);
              e != null && t.add(e);
            }
          return t;
        }
        function d(e, t) {
          (clearTimeout(e.timeoutId), r.delete(e.voiceSessionId));
          for (let t of e.conversationIds) i.get(t) === e && i.delete(t);
          e.resolve(t);
        }
        function f() {
          (o?.(), (o = void 0), c?.(), (c = void 0), l?.(), (l = void 0));
          for (let e of r.values()) d(e, void 0);
          a.clear();
        }
        function p(e) {
          let t = K(n).getState();
          if (t.deprecateCelsius)
            for (let n of u([t.conversationId, t.earlyServerThreadId, ...e])) {
              let e = i.get(n);
              e != null && d(e, void 0);
              let t = a.get(n);
              if (t != null)
                for (let e of t.conversationIds) a.get(e) === t && a.delete(e);
            }
        }
        function h() {
          if (o != null) return;
          let e = n.get(oe),
            t = m(`conversations`, () =>
              s.safeGet(`/celsius/ws/user`, {}).then((e) => e.websocket_url),
            );
          ((o = t.onMessage((e) => {
            let t = Rn.safeParse(e);
            if (!t.success) return;
            let i = t.data.payload,
              o = r.get(i.voice_session_id);
            if (o == null) return;
            o.conversationIds.add(i.conversation_id);
            for (let e of o.conversationIds)
              te(e) &&
                n.get(me, e) !== i.conversation_id &&
                Me(n, e, i.conversation_id);
            let s = {
              payload: i,
              conversationIds: o.conversationIds,
              previousParentMessageId: o.previousParentMessageId,
              expiresAtMs: Date.now() + 6e4,
            };
            for (let e of s.conversationIds) a.set(e, s);
            d(o, s);
          })),
            (c = t.retainSubscription()),
            (l = n.watch(({ get: t }) => {
              let n = t(oe);
              (n.userId !== e.userId ||
                n.accountId !== e.accountId ||
                n.authenticatedAccountId !== e.authenticatedAccountId ||
                n.authMethod !== e.authMethod) &&
                f();
            })));
        }
        return {
          discardForTreatment: p,
          dispose: f,
          waitOnDisconnect() {
            let e = K(n).getState();
            if (e.deprecateCelsius) {
              e.hadConversationActivity && p([]);
              return;
            }
            if (
              e.sessionType !== `wm` ||
              !e.hadConversationActivity ||
              e.voiceSessionId == null ||
              !n.get(t, `3654803918`)
            )
              return;
            h();
            let a = u([e.conversationId, e.earlyServerThreadId]);
            if (a.size === 0) return;
            let o = r.get(e.voiceSessionId);
            if (o != null) {
              for (let e of a) (o.conversationIds.add(e), i.set(e, o));
              return o.promise;
            }
            let s = {
              ...ne(),
              voiceSessionId: e.voiceSessionId,
              conversationIds: a,
              previousParentMessageId:
                [...a].map((e) => n.get(Re, e)).find((e) => e != null) ??
                void 0,
              timeoutId: setTimeout(() => d(s, void 0), 1e4),
            };
            r.set(e.voiceSessionId, s);
            for (let e of a) i.set(e, s);
            return s.promise;
          },
          async waitBeforeStart(e, r, o) {
            if (!o && !n.get(t, `3654803918`)) return;
            let s = u(e),
              c = [...s].map((e) => i.get(e)).find((e) => e != null),
              l;
            if (c != null) {
              let e = q(n).postCallCommitWait;
              e.start();
              try {
                l = await c.promise;
              } finally {
                e.end();
              }
            } else {
              for (let [e, t] of a) t.expiresAtMs <= Date.now() && a.delete(e);
              l = [...s].map((e) => a.get(e)).find((e) => e != null);
            }
            return l != null &&
              (l.previousParentMessageId == null ||
                r == null ||
                l.previousParentMessageId === r)
              ? l
              : void 0;
          },
        };
      })));
  }))();
}
function Vn(e) {
  switch (e) {
    case `checking`:
      return H.Connecting;
    case `connected`:
    case `completed`:
      return H.Connected;
    case `disconnected`:
      return H.Reconnecting;
    case `new`:
    case `failed`:
    case `closed`:
      return H.Disconnected;
  }
}
function $(e) {
  return { current: e };
}
function Hn(e, t) {
  let n = e.chain.get(c.id) ?? e.node,
    r = Zn.get(n);
  if (r == null) {
    if (t == null)
      throw Error(`Load the voice session before accessing its context`);
    ((r = Xn({ dsp: t, voiceStore: K(e) })), Zn.set(n, r));
  }
  return r;
}
async function Un(e) {
  let t = e.chain.get(c.id) ?? e.node,
    n = Zn.get(t);
  (Zn.delete(t), await n?.dispose());
}
var Wn, Gn, Kn, qn, Jn, Yn, Xn, Zn;
function Qn() {
  return (Qn = e(() => {
    (Fe(),
      ie(),
      se(),
      fe(),
      E(),
      p(),
      O(),
      Y(),
      it(),
      bn(),
      nt(),
      z(),
      I(),
      X(),
      on(),
      yt(),
      Ct(),
      On(),
      An(),
      _n(),
      Nn(),
      pn(),
      jt(),
      ct(),
      Bn(),
      ft(),
      bt(),
      kt(),
      xt(),
      wt(),
      i(),
      (Wn = (function (e) {
        return (
          (e.Connected = `connected`),
          (e.Disconnected = `disconnected`),
          (e.DataReceived = `dataReceived`),
          (e.DataChannelOpen = `dataChannelOpen`),
          (e.TrackPublished = `trackPublished`),
          (e.ConnectionQualityChanged = `connectionQualityChanged`),
          e
        );
      })({})),
      (Gn = `User`),
      (Kn = `Assistant`),
      (qn = g(`type`, [
        S({ type: h(`data_message`), data: d() }),
        S({ type: h(`error`) }),
      ])),
      (Jn = void 0),
      (Yn = () => (Jn === void 0 && (Jn = new TextEncoder()), Jn)),
      (Xn = ({ dsp: e, tryAcquireMicrophoneInput: t, voiceStore: r }) => {
        let i = r.scope,
          {
            LocalMediaManager: a,
            mediaStreamTrackToAVMTrack: o,
            AVMTrackOriginType: s,
            AVMTrackSourceType: l,
            getSafeAudioDeviceId: d,
            AssistantSpeakingMonitor: f,
          } = e,
          p = $(null),
          m = $(new AbortController()),
          h = $(null),
          g = $(null),
          _ = [],
          v,
          y = new Set(),
          b = new Set(),
          S = u(
            c,
            () => _,
            ({ set: e }) => (
              y.add(e),
              () => {
                y.delete(e);
              }
            ),
          ),
          C = u(
            c,
            () => v,
            ({ set: e }) => (
              b.add(e),
              () => {
                b.delete(e);
              }
            ),
          ),
          ee = w(c, () => null),
          te = w(c, !1),
          ne = t,
          re = (e) => {
            r.setState((t) => {
              t.isDuckingActive = e;
            });
          },
          ie = (e) => {
            Xt(i, { actor: `user`, isSpeaking: e });
          },
          T = (e) => {
            Xt(i, { actor: `assistant`, isSpeaking: e });
          },
          E = $(void 0),
          D = $(void 0),
          O = $(null),
          oe = (e, t) => {
            p.current === e &&
              (A.debug(`[transceiver] Assistant playback blocked`, {
                safe: {},
                sensitive: { detail: t },
              }),
              ue(i, () => {
                i.set(at, t instanceof Error ? t : Error(String(t)));
              }));
          },
          se = async ({ track: e, initialSetup: t = !1 }) => {
            let n = e.kind === `audio` ? E : D;
            if (n.current && !n.current.stopped)
              await n.current.sender.replaceTrack(e);
            else if (t) n.current = X().addTransceiver(e);
            else
              throw Error(
                `Cannot replace track on ${e.kind} transceiver that was not initialized.`,
              );
          },
          k = $(void 0),
          ce = $(void 0),
          le = $(void 0),
          j = $(null),
          M = $(void 0),
          de = $(void 0),
          N = $(void 0),
          P = $(0),
          F = () =>
            [M.current, de.current, N.current].filter((e) => e !== void 0),
          fe = (e) => {
            ue(i, () => {
              ((M.current = e), (_ = F()), y.forEach((e) => e(_)));
            });
          },
          pe = (e) => {
            ue(i, () => {
              ((de.current = e), (_ = F()), y.forEach((e) => e(_)));
            });
          },
          me = (e) => {
            ue(i, () => {
              ((N.current = e), (_ = F()), y.forEach((e) => e(_)));
            });
          },
          I = (e) => {
            ue(i, () => {
              ((j.current = e),
                i.set(ee, e),
                he((t) =>
                  t == null ? t : { ...t, state: e ?? H.Disconnected },
                ));
            });
          },
          he = (e) => {
            ((v = typeof e == `function` ? e(v) : e), b.forEach((e) => e(v)));
          },
          L = () => j.current,
          ge = (e) => {
            he((t) =>
              ae(t, (t) => {
                t &&
                  (t.activeSpeakers.some((t) => t.identity === e) ||
                    t.activeSpeakers.push({ identity: e }));
              }),
            );
          },
          _e = (e) => {
            he((t) =>
              ae(t, (t) => {
                t &&
                  (t.activeSpeakers = t.activeSpeakers.filter(
                    (t) => t.identity !== e,
                  ));
              }),
            );
          },
          R = $(null),
          ye = $(void 0),
          z = $(void 0),
          xe = $(void 0),
          Se = $(!1),
          Ce = () => {
            ((xe.current = void 0), (Se.current = !1));
          },
          we = $([]),
          B = {
            connected: [],
            disconnected: [],
            dataReceived: [],
            dataChannelOpen: [],
            trackPublished: [],
            connectionQualityChanged: [],
          },
          Te = $(!1),
          Ee = (e) => {
            B.trackPublished.forEach((t) => t(e));
          },
          V = () => {
            (g.current?.destroy(),
              (g.current = null),
              h.current?.dispose(),
              (h.current = null),
              re(!1),
              ie(!1),
              T(!1));
          },
          De = async (t, n) => {
            if ((V(), !t)) return;
            ((g.current = new f(i, T, () => T(!1))),
              x(
                async () => {
                  let { preloadSileroVoiceActivityDetector: e } = await import(
                    `./entry-4191e4806fa1.js`
                  );
                  return { preloadSileroVoiceActivityDetector: e };
                },
                __vite__mapDeps([0, 1, 2, 3]),
                import.meta.url,
              )
                .then(({ preloadSileroVoiceActivityDetector: e }) => e(i))
                .catch(() => {}));
            let {
              dspConfigManager: r,
              AssistantPlaybackDucker: a,
              getVoiceDuckingVolume: o,
            } = e;
            n.throwIfAborted();
            let s = r.getStatsigDuckingConfig(i),
              c = new a(i, {
                duckInactiveHoldMs: s.duckInactiveHoldMs,
                duckingDevicePolicy: s.duckingDevicePolicy,
                duckMinimumDurationMs: s.duckMinimumDurationMs,
                duckedVolume: o(tt() ?? s.duckedRemoteVolumeDb),
                erleDbForConfiguredDuckingDepth:
                  r.getErleDbForConfiguredDuckingDepth(i),
                erleStatsReportReader: r.isErleInformedDuckingEnabled(i)
                  ? () => Y.current?.getStats() ?? null
                  : void 0,
                manualDuckingControl: rt(),
                onDuckingChange: (e) => {
                  re(e);
                },
                onUserSpeakingChange: ie,
                restorationDurationMs: s.restorationDurationMs,
                restorationSteps: s.restorationSteps,
              });
            ((h.current = c),
              c.attachAudioElement(p.current),
              c.setAudioOutputDeviceId(le.current),
              c.attachMicrophoneTrack(M.current?.track ?? null));
          },
          U = $(void 0),
          Oe = () => U.current?.getAudioGapSummary(),
          ke = $(void 0),
          G = $(void 0),
          K = $(void 0),
          Ae = new Set(),
          je = () => {
            (K.current?.(), (K.current = void 0));
          },
          Me = (e, t) => {
            h.current?.handleServerVoiceMessage(e);
            let n = Yn().encode(e);
            B.dataReceived.forEach((e) => e(n, t));
          };
        v = {
          localParticipant: {
            isMicrophoneEnabled: !1,
            setMicrophoneEnabled: function (e) {
              return (M.current?.setMuted(!e), Promise.resolve());
            },
            setCameraEnabled: async function (e) {
              if (e)
                try {
                  await ze(`camera`);
                } catch (e) {
                  throw (
                    A.debug(`[transceiver] Error acquiring camera input`, {
                      safe: {},
                      sensitive: { detail: e },
                    }),
                    e
                  );
                }
              else await Z();
            },
            setScreenShareEnabled: async function (e) {
              if (e)
                try {
                  await ze(`screenshare`);
                } catch (e) {
                  throw (
                    A.debug(
                      `[transceiver] Error acquiring screen share input`,
                      { safe: {}, sensitive: { detail: e } },
                    ),
                    e
                  );
                }
              else await Z();
              return Promise.resolve(void 0);
            },
            publishData: function (e) {
              let t = R.current;
              if (t?.readyState !== `open`)
                return Promise.reject(Error(`Data channel is not open`));
              let n = new TextDecoder().decode(e),
                r = JSON.stringify({ type: `data_message`, data: n });
              return (t.send(r), Promise.resolve());
            },
            on(e, t) {
              e === `connectionQualityChanged` && we.current.push(t);
            },
            off(e, t) {
              e === `connectionQualityChanged` &&
                (we.current = we.current.filter((e) => e !== t));
            },
          },
          getActiveDevice: (e) => {
            switch (e) {
              case `audioinput`:
                return k.current;
              case `videoinput`:
                return ce.current;
              case `audiooutput`:
                return le.current;
            }
          },
          disconnect: async function () {
            r.getState().hadConversationActivity && In(i);
            let e = i.get(W);
            (ye.current?.(),
              (ye.current = void 0),
              m.current.abort(),
              (m.current = new AbortController()),
              (J.current = !1),
              i.set(te, !1),
              z.current?.(),
              (z.current = void 0),
              kn.abortPendingNegotiation(`Disconnecting`),
              U.current?.stop(),
              (U.current = void 0),
              (Te.current = !0),
              a.closeAllStreams(i).catch(() => {}),
              je(),
              M.current?.track.stop(),
              fe(void 0),
              pe(void 0),
              V(),
              ue(i, () => {
                i.set(at, null);
              }),
              (Y.current &&= (Y.current.close(), void 0)),
              (O.current = null),
              (ke.current = void 0),
              (G.current = void 0),
              (E.current = void 0),
              (D.current = void 0),
              Ce(),
              (p.current &&=
                (p.current.pause(),
                (p.current.srcObject = null),
                p.current.remove(),
                null)),
              I(null),
              await Z());
            let { isVoiceModeActive: t } = r.getState(),
              n = i.get(W);
            t &&
              n === e &&
              (I(H.Disconnected), B.disconnected.forEach((e) => e()));
          },
          name: ``,
          switchActiveDevice: async (e, t, n) => {
            if (j.current !== H.Connected)
              return (
                A.debug(
                  `[transceiver] Attempt to switch device when not connected, current state is`,
                  { safe: {}, sensitive: { detail: j.current } },
                ),
                !1
              );
            let r = m.current.signal;
            try {
              switch (e) {
                case `audioinput`: {
                  let e = await Re(t, {
                    connectionAttemptSignal: r,
                    replaceExistingTrack: !0,
                  });
                  return (
                    r.throwIfAborted(),
                    Ee(e),
                    mn({
                      scope: i,
                      room: v ?? null,
                      expectedVoiceSessionId: i.get(W),
                    }),
                    !0
                  );
                }
                case `videoinput`:
                  return (await ze(`camera`, t), !0);
                case `audiooutput`:
                  return (
                    await p.current?.setSinkId(t),
                    (le.current = t),
                    h.current?.setAudioOutputDeviceId(t),
                    mn({
                      scope: i,
                      room: v ?? null,
                      expectedVoiceSessionId: i.get(W),
                    }),
                    !0
                  );
              }
            } catch (t) {
              return (
                A.debug(`[transceiver] Failed to switch device`, {
                  safe: { kind: e },
                  sensitive: { detail: t },
                }),
                !1
              );
            }
          },
          on(e, t) {
            B[e].push(t);
          },
          off(e, t) {
            switch (e) {
              case `connected`:
                B.connected = B.connected.filter((e) => e !== t);
                break;
              case `disconnected`:
                B.disconnected = B.disconnected.filter((e) => e !== t);
                break;
              case `dataReceived`:
                B.dataReceived = B.dataReceived.filter((e) => e !== t);
                break;
              case `dataChannelOpen`:
                B.dataChannelOpen = B.dataChannelOpen.filter((e) => e !== t);
                break;
              case `trackPublished`:
                B.trackPublished = B.trackPublished.filter((e) => e !== t);
                break;
              case `connectionQualityChanged`:
                B.connectionQualityChanged = B.connectionQualityChanged.filter(
                  (e) => e !== t,
                );
            }
          },
          state: H.Disconnected,
          numParticipants: 0,
          activeSpeakers: [],
        };
        let J = $(!1),
          Ne = () => {
            let e = xe.current,
              t = O.current;
            !Se.current &&
              e &&
              v &&
              R.current?.readyState === `open` &&
              ((Se.current = !0),
              (xe.current = void 0),
              ln(v, r, `microphone`, e.isMuted ? `muted` : `live`).catch((e) =>
                A.debug(
                  `[voice] Initial microphone state could not be published`,
                  { safe: {}, sensitive: { error: e } },
                ),
              ),
              t != null &&
                mn({
                  scope: i,
                  room: v,
                  expectedVoiceSessionId: t.voice_session_id,
                }));
          },
          Pe = (e) => {
            ((xe.current = e), Ne());
          },
          Fe = (e) => {
            v &&
              R.current?.readyState === `open` &&
              un({
                room: v,
                metrics: {
                  output_audio_first_chunk_received_ts:
                    e.outputAudioFirstChunkReceivedTs,
                  output_audio_playout_start_ts: e.outputAudioPlayoutStartTs,
                  output_audio_buffer_depth_ms: e.outputAudioBufferDepthMs,
                  service_rtt_ms: e.serviceRttMs,
                  output_audio_bytes_received: e.outputAudioBytesReceived,
                  output_audio_packets_received: e.outputAudioPacketsReceived,
                  output_audio_packets_lost: e.outputAudioPacketsLost,
                  output_audio_silent_gap_ms: e.outputAudioSilentGapMs,
                  output_audio_non_silent_gap_ms: e.outputAudioNonSilentGapMs,
                  output_audio_received_rtpts: e.outputAudioReceivedRtpts,
                },
              }).catch((e) => {
                A.debug(
                  `[transceiver] Failed to publish client metrics sample`,
                  { safe: {}, sensitive: { error: e } },
                );
              });
          },
          Y = $(void 0),
          X = () => {
            try {
              return (
                (Y.current =
                  Y.current ?? Dt.getFreshPeerConnection(`voice-mode`)),
                Y.current
              );
            } catch (e) {
              let t = st.reportedVoiceMode(i, {
                voiceMode: O.current?.voice_mode,
              });
              throw (
                n(i, ve, {
                  voiceMetadata: {
                    mode: t,
                    sessionId: O.current?.voice_session_id ?? void 0,
                    style: O.current?.voice ?? void 0,
                  },
                  errorBucket:
                    be.CHATGPT_VOICE_SESSION_USER_PERCEIVED_ERROR_BUCKET_CLIENT,
                  errorType:
                    Ie.CHATGPT_VOICE_SESSION_USER_PERCEIVED_ERROR_TYPE_PEER_CONNECTION_CREATION_FAILED,
                }),
                e
              );
            }
          },
          Le = (e, t) => {
            (Ae.forEach((t) => t(e)),
              he((n) =>
                ae(n, (n) => {
                  n &&
                    ((n.localParticipant.isMicrophoneEnabled = !e),
                    (n.localParticipant.isMicrophoneForceMuted = t),
                    e
                      ? (n.activeSpeakers = n.activeSpeakers.filter(
                          (e) => e.identity !== Gn,
                        ))
                      : n.activeSpeakers.some((e) => e.identity === Gn) ||
                        n.activeSpeakers.push({ identity: Gn }));
                }),
              ));
          },
          Re = async (
            t,
            {
              connectionAttemptSignal: n = m.current.signal,
              replaceExistingTrack: c = !1,
            } = {},
          ) => {
            let u = t,
              f = await ne?.({ deviceId: u });
            (n.aborted &&
              (f?.cleanup?.(),
              f?.stream.getTracks().forEach((e) => e.stop()),
              n.throwIfAborted()),
              f ||
                (u || ((u = await d()), n.throwIfAborted()),
                (f = {
                  stream: await a.consumeUserMedia(i, {
                    audio: {
                      ...(st.sessionType(i) === `wm`
                        ? e.getAudioConstraintsOverride$(i)
                        : {}),
                      ...(u ? { deviceId: { exact: u } } : {}),
                    },
                  }),
                }),
                n.aborted &&
                  (f.cleanup?.(),
                  f.stream.getTracks().forEach((e) => e.stop()),
                  n.throwIfAborted())));
            let {
                cleanup: p,
                forceMute: g = !1,
                microphoneDeviceId: _,
                preserveMute: v = !0,
                stream: y,
              } = f,
              b = y.getTracks();
            if (b.length !== 1)
              throw (
                p?.(),
                b.forEach((e) => e.stop()),
                Error(`Only one input is supported for now`)
              );
            let [x] = b;
            if (c) {
              let e = !1,
                t = () => {
                  (Ae.delete(r),
                    !(e || M.current?.track === x) &&
                      ((e = !0), p?.(), x.stop()));
                },
                r = (e) => {
                  M.current?.track !== x && (g || v) && (x.enabled = !(g || e));
                };
              ((g || M.current?.isMuted) && r(!0),
                Ae.add(r),
                n.addEventListener(`abort`, t, { once: !0 }));
              try {
                (await se({ track: x }), n.throwIfAborted());
              } catch (e) {
                throw (t(), e);
              } finally {
                (Ae.delete(r), n.removeEventListener(`abort`, t));
              }
            }
            let { echoCancellation: S } = x.getSettings();
            (typeof S == `boolean` &&
              r.setState((e) => {
                ((e.aecEnabled = S),
                  e.audioRoute === `unknown` && (e.audioRoute = null));
              }),
              h.current?.attachMicrophoneTrack(x),
              (k.current = _ ?? x.getSettings().deviceId),
              M.current &&
                M.current.track !== x &&
                (je(), M.current.track.stop()),
              (K.current = p),
              (g || (v && M.current?.isMuted)) && (x.enabled = !1));
            let C = o(x, {
              source: l.Microphone,
              name: `user`,
              userName: `User`,
              origin: s.Local,
              mutedCb: Le,
            });
            return (fe(C), Le(C.isMuted, C.isSystemMuted), C);
          },
          ze = async (e, t) => {
            let n = m.current.signal,
              r;
            try {
              if (
                ((r = await Be(e, t)),
                n.throwIfAborted(),
                r.track.readyState === `ended` || N.current !== r)
              )
                throw new DOMException(`Video capture ended`, `AbortError`);
              Ee(r);
            } catch (e) {
              throw (r != null && N.current === r && (await Z()), e);
            }
          },
          Be = async (e, t) => {
            let n = m.current.signal,
              r = ++P.current,
              c =
                e === `camera`
                  ? await a.getUserMedia(i, {
                      video: !t || { deviceId: { exact: t } },
                    })
                  : await a.getDisplayMedia(i);
            if (n.aborted || r !== P.current)
              throw (
                c.getTracks().forEach((e) => e.stop()),
                new DOMException(`Video capture canceled`, `AbortError`)
              );
            let u = c.getTracks();
            if (u.length !== 1)
              throw (
                u.forEach((e) => e.stop()),
                Error(`Only one video input is supported for now`)
              );
            let [d] = u,
              f = !1,
              p = () => {
                !f && N.current?.track !== d && ((f = !0), d.stop());
              };
            n.addEventListener(`abort`, p, { once: !0 });
            try {
              if (
                (await se({ track: d }),
                n.throwIfAborted(),
                r !== P.current || d.readyState === `ended`)
              )
                throw new DOMException(`Video capture canceled`, `AbortError`);
            } catch (e) {
              throw (p(), e);
            } finally {
              n.removeEventListener(`abort`, p);
            }
            (e === `camera` && (ce.current = d.getSettings().deviceId),
              N.current && N.current.track !== d && N.current.track.stop());
            let h = o(d, {
              source: e === `camera` ? l.Camera : l.ScreenShare,
              name: `user`,
              userName: `User`,
              origin: s.Local,
            });
            return (me(h), h);
          },
          Z = async () => {
            if (
              ((P.current += 1),
              N.current &&
                (A.debug(`[transceiver] Stop and clear video track`),
                N.current.track.stop(),
                me(void 0),
                D.current && !D.current.stopped))
            ) {
              A.debug(`[transceiver] Stop the video transceiver`);
              try {
                await D.current.sender.replaceTrack(null);
              } catch (e) {
                A.debug(
                  `[transceiver] Failed to stop transceiver on disconnect due to`,
                  { safe: {}, sensitive: { detail: e } },
                );
              }
            }
          },
          Ve = (e) => {
            let { default_voice_mode: t, modes: n } = e,
              r = n?.find((e) => e.mode === t);
            if (!r)
              throw Error(`No voice status mode found for default mode ${t}`);
            return r;
          },
          He = ({
            dataChannel: e,
            getEventTimestamp: t,
            getPeerConnectionState: a,
            pc: c,
          }) => {
            let u = m.current.signal,
              { dataChannelOpen: d } = q(i);
            ((e.onopen = () => {
              if (u.aborted) return;
              (d.mark(t()), i.set(te, !0));
              let e = O.current;
              (e != null && B.dataChannelOpen.forEach((t) => t(e)),
                ye.current?.(),
                (ye.current = v ? jn({ scope: i, room: v }) : void 0),
                Ne());
            }),
              (e.onmessage = (e) => {
                if (u.aborted || typeof e.data != `string`) return;
                let t;
                try {
                  t = JSON.parse(e.data);
                } catch {
                  return;
                }
                let n = qn.safeParse(t);
                n.success &&
                  (n.data.type === `data_message`
                    ? Me(n.data.data)
                    : n.data.type === `error` && Me(e.data));
              }),
              (e.onclose = () => {
                u.aborted ||
                  (i.set(te, !1),
                  ye.current?.(),
                  (ye.current = void 0),
                  Te.current
                    ? (Te.current = !1)
                    : B.disconnected.forEach((e) => e()),
                  _e(Kn),
                  g.current?.stop({ notify: !1 }),
                  V());
              }),
              (c.oniceconnectionstatechange = () => {
                if (u.aborted) return;
                let { tcConnect: e } = q(i),
                  o = j.current,
                  { iceConnectionState: s } = a(),
                  c = Vn(s),
                  {
                    voiceMode: l,
                    sessionType: d,
                    server: { voiceBackend: f },
                  } = r.getState(),
                  p = st.reportedVoiceMode(i, {
                    voiceMode: l,
                    sessionType: d,
                    voiceBackend: f,
                  });
                (o === H.Connecting && c === H.Disconnected
                  ? (e.isStarted() && e.fail(),
                    n(i, ve, {
                      voiceMetadata: {
                        mode: p,
                        sessionId: O.current?.voice_session_id ?? void 0,
                        style: O.current?.voice ?? void 0,
                      },
                      errorType:
                        Ie.CHATGPT_VOICE_SESSION_USER_PERCEIVED_ERROR_TYPE_CONNECTION_ESTABLISHMENT_FAILED,
                    }))
                  : !Te.current &&
                    o === H.Connected &&
                    c === H.Disconnected &&
                    n(i, ve, {
                      voiceMetadata: {
                        mode: p,
                        sessionId: O.current?.voice_session_id ?? void 0,
                        style: O.current?.voice ?? void 0,
                      },
                      errorBucket:
                        be.CHATGPT_VOICE_SESSION_USER_PERCEIVED_ERROR_BUCKET_SERVER,
                      errorType:
                        Ie.CHATGPT_VOICE_SESSION_USER_PERCEIVED_ERROR_TYPE_CONNECTION_LOST_AFTER_ESTABLISHED,
                    }),
                  c === H.Connected &&
                    (e.end(t()), B.connected.forEach((e) => e())),
                  I(c),
                  r.setState((e) => {
                    e.server.connectionState = c;
                  }));
              }),
              (c.ontrack = (e) => {
                if (u.aborted) return;
                let t = p.current;
                if (t == null) return;
                let n = e.streams[0];
                t.srcObject = n;
                try {
                  t.play()?.catch((e) => oe(t, e));
                } catch (e) {
                  oe(t, e);
                }
                let i = n.getTracks();
                if (i.length !== 1)
                  throw (
                    A.debug(
                      `[transceiver] Only one remote track is supported for now, detected these tracks`,
                      { safe: {}, sensitive: { detail: i } },
                    ),
                    Error(`Only one remote track is supported for transceiver`)
                  );
                let [a] = i;
                (h.current?.attachAudioElement(t), g.current?.attachTrack(a));
                let c = o(a, {
                  source: l.Microphone,
                  name:
                    r.getState().voiceMode === `advanced` ? `audio` : `shout`,
                  userName: `Assistant`,
                  origin: s.Remote,
                });
                (pe(c),
                  Ee(c),
                  he((e) =>
                    ae(e, (e) => {
                      e && (e.numParticipants = 2);
                    }),
                  ),
                  ge(Kn));
              }));
          },
          Ue = (e) => {
            if (!e && D.current && !D.current.stopped) {
              let e = X();
              (D.current.stop(), e.removeTrack(D.current.sender));
            }
            let t = dt(i) ? Ot.bufferApplyEventHandlers(i, e, He) : He,
              n = m.current.signal,
              r = Mt.preConnectionSetup(i, {
                applyEventHandlers: t,
                existingConnection: e,
                getPeerConnection: X,
                onDataChannelCreated: (e) => {
                  ((R.current = e), i.set(te, e.readyState === `open`));
                },
                onPeerConnectionCreated: (e) => {
                  (n.throwIfAborted(), (Y.current = e));
                },
                onTransceiverCreated: (e, t) => {
                  e === `audio` ? (E.current = t) : (D.current = t);
                },
                timings: q(i),
              }).then(
                (e) => (
                  n.aborted &&
                    (e.stopMonitoring(),
                    e.dataChannel.close(),
                    e.pc.close(),
                    n.throwIfAborted()),
                  e
                ),
              );
            return (r.catch(() => {}), r);
          },
          We = (e = m.current.signal) => {
            let { _peerConnection: t } = q(i);
            t.audioInputAcquisition.start();
            let n = Re(void 0, { connectionAttemptSignal: e });
            return (
              n.then(
                () => t.audioInputAcquisition.end(),
                () => {},
              ),
              { completeAudioSetup: async () => ({ microphoneTrack: await n }) }
            );
          },
          Ge = () => {
            let { _peerConnection: e } = q(i);
            e.qualityMonitorSetup.start();
            let t = X();
            (U.current && U.current.stop(),
              (U.current = new En(t, (e) => {
                let t =
                  j.current &&
                  [
                    H.Disconnected,
                    H.Reconnecting,
                    H.SignalReconnecting,
                  ].includes(j.current);
                (B.connectionQualityChanged.forEach((n) =>
                  n(t ? Q.LOST : e.general),
                ),
                  we.current.forEach((n) => n(t ? Q.LOST : e.local)));
              })),
              U.current.start(),
              e.qualityMonitorSetup.end());
          },
          Ke = async ({ waitForMicrophone: e = !1 } = {}) => {
            let t = m.current.signal;
            (Ce(), (G.current = We(t)));
            let n = G.current.completeAudioSetup();
            (e && (await n, t.throwIfAborted()), (ke.current = Ue()), await n);
          },
          qe = async (e, t, n, a) => {
            let { _peerConnection: o, _postConnect: s, tcConnect: c } = q(i);
            o.postConnectionSetup.start();
            let l =
              n.type === `race`
                ? n.ready
                : (async () => {
                    let e = await s.getResponseText.timeAsync(() =>
                      n.httpResponse.text(),
                    );
                    return (
                      await s.setRemoteDescription.timeAsync(() =>
                        n.preparedConnection.pc.setRemoteDescription({
                          sdp: e,
                          type: `answer`,
                        }),
                      ),
                      n.preparedConnection
                    );
                  })();
            (l.catch(() => {}),
              c.start(),
              (G.current ||=
                (A.debug(
                  `[transceiver] Audio input setup step not executed for initial TC offer!`,
                ),
                We(a))));
            let { completeAudioSetup: u } = G.current,
              d;
            try {
              ({ microphoneTrack: d } = await u());
            } catch (e) {
              if (a.aborted) return;
              throw e;
            }
            if (a.aborted) return;
            (n.type === `race`
              ? n.setAudioTrack(d.track)
              : o.audioTransceiverSetup
                  .timeAsync(() => se({ track: d.track, initialSetup: !0 }))
                  .catch((e) => {
                    A.debug(
                      `[transceiver] Failed to attach the initial microphone track`,
                      { safe: {}, sensitive: { error: e } },
                    );
                  }),
              Pe(d),
              h.current?.attachMicrophoneTrack(d.track),
              Ee(d),
              r.setState((n) => {
                ((n.style = e.voice),
                  (n.conversationId = e.conversation_id ?? t.conversationId),
                  (n.voiceSessionId = e.voice_session_id),
                  (n.voiceMode = e.voice_mode));
              }));
            let f;
            try {
              f = await l;
            } catch (e) {
              if (a.aborted) return;
              throw (
                c.isStarted() && c.fail(),
                (J.current = !1),
                I(H.Disconnected),
                r.setState((e) => {
                  e.server.connectionState = H.Disconnected;
                }),
                V(),
                o.postConnectionSetup.end(),
                e
              );
            }
            a.aborted ||
              ((J.current = !1),
              I(H.Connected),
              Ge(),
              z.current?.(),
              (z.current = f.stopMonitoring),
              f.startMonitoring({
                onClientMetricsSample: Fe,
                getReportedVoiceMode: () => {
                  let {
                    voiceMode: e,
                    sessionType: t,
                    server: { voiceBackend: n },
                  } = r.getState();
                  return st.reportedVoiceMode(i, {
                    voiceMode: e,
                    sessionType: t,
                    voiceBackend: n,
                  });
                },
                voiceSessionId: e.voice_session_id,
              }),
              o.postConnectionSetup.end());
          },
          Je = () => {
            if (p.current == null) {
              let e = document.createElement(`audio`);
              ((e.autoplay = !0),
                e.setAttribute(`playsinline`, ``),
                (p.current = e));
            }
            return p.current;
          };
        return {
          get room() {
            return v;
          },
          room$: C,
          connectionState$: ee,
          isDataChannelOpen$: te,
          tracks$: S,
          getConnectionState: L,
          getAudioGapSummary: Oe,
          initVoiceMode: async (e, t) => {
            if (J.current)
              throw Error(
                `Not ready to connect, ${JSON.stringify({ isConnecting: J.current })}`,
              );
            let n = m.current.signal;
            try {
              (ue(i, () => {
                i.set(at, null);
              }),
                (O.current = e));
              let a = Je();
              if (
                ((a.muted = !1),
                Ce(),
                (J.current = !0),
                (Te.current = !1),
                le.current !== void 0)
              ) {
                try {
                  await a.setSinkId(le.current);
                } catch (e) {
                  if (
                    !(e instanceof DOMException) ||
                    e.name !== `NotFoundError`
                  )
                    throw e;
                  (A.debug(
                    `[transceiver] Previous audio output device is no longer available; using the system default`,
                    { safe: {}, sensitive: { error: e } },
                  ),
                    (le.current = void 0));
                }
                n.throwIfAborted();
              }
              let o = await pt.getVoiceAccessToken();
              n.throwIfAborted();
              let s = st.sessionType(i);
              (await De(ot(s), n), n.throwIfAborted());
              let { _preConnect: c } = q(i);
              (At(i, e, s),
                (e.deprecate_celsius = Et(i, {
                  sessionType: s,
                  voiceMode: e.voice_mode,
                  chatMode: e.chat_mode,
                  deprecateCelsius: e.deprecate_celsius,
                  disableExposureLog: !1,
                })),
                r.setState({ deprecateCelsius: e.deprecate_celsius }),
                (G.current = G.current ?? We(n)));
              let l = (ke.current ??= Ue()),
                u = c.createAbortSignal.time(() => kn.beginNegotiation()),
                d = {
                  mode: st.reportedVoiceMode(i, {
                    voiceMode: e.voice_mode,
                    sessionType: s,
                  }),
                  sessionId: e.voice_session_id ?? void 0,
                  style: e.voice ?? void 0,
                },
                f = dt(i)
                  ? Ot.raceCache(i, s, e, {
                      accessToken: o,
                      eventSource: t.eventSource,
                      freshConnectionBundle: l,
                      preConnectionSetup: Ue,
                      proofOfWorkAnswer: t.proofOfWorkAnswer,
                      signal: u,
                      voiceMetadata: d,
                    })
                  : { type: `raceSkipped` };
              f.type === `raceSkipped` &&
                Ot.activateFreshCandidateEventHandlers(l);
              let p;
              if (f.type === `raceStarted`)
                (f.futureWinner.then(
                  () => kn.clearNegotiation(u),
                  () => kn.clearNegotiation(u),
                ),
                  (p = {
                    ready: f.futureWinner,
                    setAudioTrack: f.setAudioTrack,
                    type: `race`,
                  }));
              else {
                let r = await l;
                n.throwIfAborted();
                let a = await _t.startTransceiverSession(i, {
                  accessToken: o,
                  dataChannelId: 0,
                  eventSource: t.eventSource,
                  offer: r.offer,
                  payload: e,
                  proofOfWorkAnswer: t.proofOfWorkAnswer,
                  signal: u,
                  voiceMetadata: d,
                });
                (n.throwIfAborted(),
                  kn.clearNegotiation(u),
                  (p = {
                    httpResponse: a,
                    preparedConnection: r,
                    type: `regular`,
                  }));
              }
              ke.current === l && (ke.current = void 0);
              let m = qe(e, t, p, n).catch((e) => {
                throw (
                  n.aborted ||
                    (t.onConnectionSetupError?.(e),
                    v?.disconnect().catch(() => {})),
                  e
                );
              });
              return (
                m.catch(() => {}),
                {
                  connectionSetupPromise: p.type === `race` ? m : void 0,
                  type: `transceiver`,
                  success: !0,
                }
              );
            } catch (e) {
              throw (
                n.aborted ||
                  ((J.current = !1),
                  t.onConnectionSetupError?.(e),
                  v?.disconnect().catch(() => {})),
                e
              );
            }
          },
          selectVoiceModeMetadata: Ve,
          preSignallingSetup: Ke,
          setTryAcquireMicrophoneInput(e) {
            ne = e;
          },
          async dispose() {
            v && (await v.disconnect());
          },
        };
      }),
      (Zn = new WeakMap()));
  }))();
}
function $n(e, t, n) {
  let r = e.get(W);
  if (!r.trim()) return Promise.resolve();
  let i = e.get(rr, void 0),
    a = i.get(r);
  if (a != null) return a;
  let o = K(e),
    {
      session: s,
      conversationStart: c,
      sessionConnected: l,
      visuallyConnected: u,
      userAborted: d,
      postCallCommitWait: f,
    } = q(e);
  (s.end(),
    f.isStarted() && !f.isEnded() && f.end(),
    c.isSuccessful() || d.mark());
  let p = Zt(e),
    m = o.getState().voiceSessionId ? tn(e) : {},
    {
      metrics: h,
      voiceMode: g,
      sessionType: _,
      style: v,
      server: y,
    } = o.getState(),
    b = st.reportedVoiceMode(e, {
      voiceMode: g,
      sessionType: _,
      voiceBackend: y.voiceBackend,
      reason: t,
    }),
    x = s.getStartAsTimestamp(),
    S = s.getEndAsTimestamp(),
    C = l.getMarkAsTimestamp(),
    ee = x !== void 0 && S !== void 0 ? S - x : void 0,
    te = S !== void 0 && C !== void 0 && S >= C ? S - C : void 0,
    ne = e.get(nr),
    w = Hn(e).getAudioGapSummary(),
    re = {
      voiceMode: b,
      voiceMetadata: { style: v },
      voiceSessionId: r,
      protocol: `transceiver`,
      sessionStartTsMs: x,
      sessionEndTsMs: S,
      sessionConnectedTsMs: C,
      sessionDurationMs: ee,
      connectedDurationMs: te,
      ...p,
      ...m,
      ...Kt(e),
      numOfTurnsSpeaking: k(h.numSpeaking),
      numOfTurnsThinking: k(h.numThinking),
      numOfTurnsListening: k(h.numListening),
      sessionEndReason: tr(t),
      wasConnectedAtTimeOfExit: y.connectionState === H.Connected,
      timeToVisuallyConnectedMs: u.getDuration() ?? void 0,
      visuallyConnectedTsMs: u.getMarkAsTimestamp() ?? void 0,
      ...(w?.thresholdMs === void 0
        ? {}
        : {
            audioGapThresholdMs: w.thresholdMs,
            silentAudioGapTotalMs: w.silentTotalMs,
            silentAudioGapCount: k(w.silentCount),
            nonSilentAudioGapTotalMs: w.nonSilentTotalMs,
            nonSilentAudioGapCount: k(w.nonSilentCount),
            remoteOutputAudioTrackDurationMs:
              w.remoteOutputAudioTrackDurationMs,
            webrtcStatsPollingIntervalMs: w.webrtcStatsPollingIntervalMs,
            activeOutputAudioDurationMs: w.activeOutputAudioDurationMs,
            activeOutputAudioRmsThresholdRatio:
              w.activeOutputAudioRmsThresholdRatio,
          }),
      ...(w?.endSessionNetworkTelemetry
        ? {
            ...w.endSessionNetworkTelemetry,
            packetsLostCount: M(w.endSessionNetworkTelemetry.packetsLostCount),
            packetsReceivedCount: k(
              w.endSessionNetworkTelemetry.packetsReceivedCount,
            ),
            stunRequestsSentCount: k(
              w.endSessionNetworkTelemetry.stunRequestsSentCount,
            ),
            stunResponsesReceivedCount: k(
              w.endSessionNetworkTelemetry.stunResponsesReceivedCount,
            ),
          }
        : {}),
      productExperience: ne,
    },
    ie = { ...vn(e, b, r), productExperience: ne },
    T = e.get(de),
    E = hn(n, { snapshotActiveDevices: !0 })
      .then(
        (e) => (
          T.logProductEvent(ke, { ...re, finalAudioRoute: e }),
          T.logProductEvent(Le, ie),
          T.flush(ir)
        ),
      )
      .catch((e) => {
        A.debug(`[voice] Failed to log session end analytics`, {
          safe: {},
          sensitive: { error: e },
        });
      });
  if ((i.set(r, E), i.size > 100)) {
    let e = i.keys().next().value;
    e != null && i.delete(e);
  }
  return E;
}
function er(e, t, n, i, a) {
  let o = e.get(Oe, n.conversationId),
    s = e.get(Se, n.conversationId),
    c = s === `tpp` || s === `flora`,
    l = e.get(me, n.conversationId),
    u =
      l == null
        ? e.get(Ae, n.conversationId)
        : (e.get(je, l) ?? e.query.getData(Ne, l)?.default_model_slug) != null,
    d = o && (c || u),
    f = t instanceof le ? t : void 0,
    p = f?.diagnosticError ?? t,
    m = p instanceof N ? p : void 0,
    h = f == null ? m?.status : f.explicitResponseStatus,
    g;
  return (
    (g = f?.errorKind === `network` || (typeof h != `number` && y(p))),
    {
      toastId: `start_voice_mode_failure`,
      conversationId: F.parse(i),
      userFacingError: {
        surface: J(d ? c : null),
        errorCategory: he.CHATGPT_USER_FACING_ERROR_CATEGORY_VOICE,
        operation: `start_voice_mode`,
        voiceSessionId: F.parse(a),
        errorCode: ar.parse(m == null ? f?.errorCode : m.code),
        statusCode: !g && h != null ? M(h) : void 0,
        isNetworkError: g,
        requestId: F.parse(m?.requestId),
        serverRequestId: F.parse(m?.xOaiRequestId),
        backingError: {
          className: r.parse(p instanceof Error ? p.name : void 0),
        },
      },
    }
  );
}
function tr(e) {
  return e === et.UserNavigatedAway
    ? `conversation_nav`
    : e === et.UserSwitchedToStandard
      ? `voice_changed`
      : e;
}
var nr, rr, ir, ar;
function or() {
  return (or = e(() => {
    (b(),
      Fe(),
      we(),
      se(),
      fe(),
      U(),
      Ce(),
      G(),
      De(),
      D(),
      E(),
      p(),
      O(),
      Y(),
      $e(),
      z(),
      I(),
      X(),
      ce(),
      _n(),
      yn(),
      ct(),
      Qn(),
      on(),
      (nr = w(c, () => void 0)),
      (rr = a(c, (e) => new Map())),
      (ir = 250),
      (ar = d()
        .max(64)
        .regex(
          /^(?:[0-9]+|[a-z][a-z0-9_-]*|file\.(?:processing|indexing)\.(?:error|cancelled))$/,
        )
        .optional()
        .catch(void 0)));
  }))();
}
function sr(e) {
  let t = e.chain.get(c.id) ?? e.node,
    n = dr.get(t);
  return (n ?? ((n = Promise.resolve(`unknown`)), dr.set(t, n)), n);
}
async function cr(e) {
  for (;;) {
    let t = sr(e),
      n = await t;
    if (t === sr(e)) return n;
  }
}
function lr(e, t, { allowOverride: n = !0 } = {}) {
  let r = q(e).session.isStarted();
  if (n || !r) {
    let n = Pe(e);
    (e.set(nr, void 0), Ye(e));
    let r = lt();
    (dr.set(e.chain.get(c.id) ?? e.node, r),
      r.then((t) => {
        r === sr(e) && e.set(Xe, t);
      }),
      n.session.start(),
      n.surfaceToStart.start(),
      e.set(Ze, t));
    let i = ut();
    e.set(W, i);
  }
}
function ur(e, { resetTimings: t = !1 } = {}) {
  if (t) {
    (Pe(e),
      Ye(e),
      dr.set(e.chain.get(c.id) ?? e.node, Promise.resolve(`unknown`)),
      _e(e));
    return;
  }
  q(e).session.reset();
}
var dr;
function fr() {
  return (fr = e(() => {
    (p(), Y(), z(), Qe(), or(), Nt(), Tt(), (dr = new WeakMap()));
  }))();
}
export {
  zt as A,
  ln as C,
  Vt as D,
  Bt as E,
  en as F,
  Jt as M,
  Lt as N,
  on as O,
  Rt as P,
  pn as S,
  cn as T,
  Pn as _,
  er as a,
  Q as b,
  nr as c,
  Hn as d,
  Qn as f,
  Fn as g,
  Bn as h,
  cr as i,
  Yt as j,
  qt as k,
  Wn as l,
  Ln as m,
  fr as n,
  or as o,
  In as p,
  lr as r,
  $n as s,
  ur as t,
  Un as u,
  kn as v,
  sn as w,
  bn as x,
  An as y,
};
//# sourceMappingURL=mark-session-create-5c9898a6284c.js.map
