import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  Nin as r,
  Oin as i,
  _7t as a,
  cfn as o,
  eln as s,
  f7t as c,
  m7t as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import {
  FBt as d,
  NBt as f,
  Szt as p,
  bzt as m,
  nZt as h,
  tZt as g,
} from "./app-initial-69cd8dbddec5.js";
import { n as _, r as v, t as y } from "./state-ad95ae934717.js";
function b(e) {
  let t = (0, T.c)(3),
    n = a(v, e),
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = n == null ? null : (0, D.jsx)(x, { ...e, sessionId: n })),
        (t[0] = e),
        (t[1] = n),
        (t[2] = r))
      : (r = t[2]),
    r
  );
}
function x(e) {
  let n = (0, T.c)(21),
    { conversationId: r, hostId: i, sessionId: a } = e,
    o = l(t),
    { modelSettings: s, setModelAndReasoningEffort: c } = p(r),
    u;
  n[0] === s.model
    ? (u = n[1])
    : ((u = new Set([s.model])), (n[0] = s.model), (n[1] = u));
  let f;
  n[2] !== i || n[3] !== u
    ? ((f = { hostId: i, additionalAvailableModels: u }),
      (n[2] = i),
      (n[3] = u),
      (n[4] = f))
    : (f = n[4]);
  let { data: m } = d(f),
    [h, g] = (0, E.useState)(!1),
    v;
  n[5] === o
    ? (v = n[6])
    : ((v = () => {
        o.set(_, C);
      }),
      (n[5] = o),
      (n[6] = v));
  let y = v;
  if (
    s.isLoading ||
    s.reasoningEffort == null ||
    [`none`, `minimal`, `low`].includes(s.reasoningEffort) ||
    !m?.models
      .find((e) => {
        let { model: t } = e;
        return t === s.model;
      })
      ?.supportedReasoningEfforts.some(S)
  )
    return null;
  let b;
  n[7] !== o || n[8] !== a
    ? ((b = (e) => {
        e != null &&
          o.set(_, (e) =>
            e == null || e.lastSessionId === a
              ? e
              : { ...e, impressions: e.impressions + 1, lastSessionId: a },
          );
      }),
      (n[7] = o),
      (n[8] = a),
      (n[9] = b))
    : (b = n[9]);
  let x;
  n[10] !== y || n[11] !== s.model || n[12] !== c
    ? ((x = () => {
        (g(!0),
          c(s.model, `low`).then((e) => {
            (e && y(), g(!1));
          }));
      }),
      (n[10] = y),
      (n[11] = s.model),
      (n[12] = c),
      (n[13] = x))
    : (x = n[13]);
  let O;
  n[14] !== y || n[15] !== h || n[16] !== x
    ? ((O = (0, D.jsx)(w, { isApplying: h, onDismiss: y, onUseLight: x })),
      (n[14] = y),
      (n[15] = h),
      (n[16] = x),
      (n[17] = O))
    : (O = n[17]);
  let k;
  return (
    n[18] !== b || n[19] !== O
      ? ((k = (0, D.jsx)(`div`, { ref: b, children: O })),
        (n[18] = b),
        (n[19] = O),
        (n[20] = k))
      : (k = n[20]),
    k
  );
}
function S(e) {
  let { reasoningEffort: t } = e;
  return t === `low`;
}
function C(e) {
  return e == null ? e : { ...e, dismissed: !0 };
}
function w(e) {
  let t = (0, T.c)(7),
    { isApplying: n, onDismiss: i, onUseLight: a } = e,
    o = n !== void 0 && n,
    s,
    c,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, D.jsx)(r, {
        id: `realtimeVoice.reasoningNotice.description`,
        defaultMessage: `Switch to Light for faster Voice replies`,
        description: `Voice chat notice recommending lower reasoning for faster spoken replies`,
      })),
      (c = (0, D.jsx)(r, {
        id: `realtimeVoice.reasoningNotice.useLight`,
        defaultMessage: `Use Light`,
        description: `Button that changes the current Voice task to Light reasoning`,
      })),
      (l = (0, D.jsx)(r, {
        id: `realtimeVoice.reasoningNotice.dismiss`,
        defaultMessage: `Got it`,
        description: `Button that permanently dismisses the Voice reasoning notice`,
      })),
      (t[0] = s),
      (t[1] = c),
      (t[2] = l))
    : ((s = t[0]), (c = t[1]), (l = t[2]));
  let u;
  return (
    t[3] !== o || t[4] !== i || t[5] !== a
      ? ((u = (0, D.jsx)(`div`, {
          className: `select-none`,
          "data-realtime-voice-reasoning-notice": !0,
          children: (0, D.jsx)(g, {
            density: `compact`,
            layout: `inline`,
            content: s,
            primaryCtaText: c,
            secondaryCtaText: l,
            isPrimaryCtaDisabled: o,
            onPrimaryCtaClick: a,
            onSecondaryCtaClick: i,
          }),
        })),
        (t[3] = o),
        (t[4] = i),
        (t[5] = a),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = u()), c(), (E = o()), i(), h(), m(), f(), n(), y(), (D = s()));
  }))();
}
O();
export { b as VoiceReasoningNoticeController };
//# sourceMappingURL=notice-adb3760df3f7.js.map
