const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dictionary-dialog-df0abd7e5b05.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  $un as n,
  ADt as r,
  Am as i,
  BS as a,
  Bvt as o,
  CEt as s,
  COt as c,
  DDt as l,
  DG as u,
  Din as d,
  E7t as f,
  EEt as p,
  EOt as m,
  Ey as h,
  FE as g,
  Fy as _,
  GJt as v,
  Gjt as y,
  Gvt as b,
  HE as x,
  HMt as S,
  IE as C,
  IXt as w,
  JE as T,
  KJt as E,
  LXt as D,
  Lg as O,
  ME as k,
  Mst as A,
  NC as j,
  Nin as M,
  Nst as N,
  Ny as P,
  OG as F,
  OOt as I,
  Oin as L,
  PC as R,
  PE as z,
  Q3 as ee,
  Qun as B,
  RXt as V,
  Rg as te,
  Rin as H,
  Rrt as ne,
  Rtn as re,
  TE as ie,
  Ty as U,
  UPt as ae,
  VE as oe,
  VS as se,
  WMt as ce,
  Wjt as le,
  XE as ue,
  Y5t as de,
  YMt as fe,
  YPt as pe,
  YXt as me,
  Zft as he,
  _7t as ge,
  _E as _e,
  _Yt as ve,
  cC as W,
  cdn as ye,
  cfn as be,
  cft as xe,
  d6 as Se,
  d7t as Ce,
  dYt as we,
  eA as Te,
  eln as Ee,
  f7t as De,
  g7t as Oe,
  gC as ke,
  gYt as Ae,
  i6 as je,
  ikt as Me,
  jEt as Ne,
  jOt as Pe,
  jm as Fe,
  kOt as Ie,
  ldn as Le,
  lkt as Re,
  m7t as G,
  mC as ze,
  mE as Be,
  mkt as Ve,
  oC as He,
  oft as Ue,
  pC as We,
  sfn as Ge,
  uYt as Ke,
  vYt as qe,
  vlt as Je,
  vtt as Ye,
  wE as Xe,
  y7t as K,
  ylt as Ze,
  zrt as Qe,
  ztn as $e,
} from "./app-shared-122c56612a72.js";
import {
  $d as et,
  Agt as tt,
  BMt as nt,
  Bc as rt,
  Bgt as it,
  FKt as at,
  GD as ot,
  Ggt as st,
  HD as ct,
  HMt as lt,
  Hc as ut,
  KMt as dt,
  LKt as ft,
  MKt as pt,
  QJ as mt,
  UMt as ht,
  Ugt as gt,
  VMt as _t,
  Vc as vt,
  WD as yt,
  WMt as bt,
  XS as q,
  Yln as xt,
  ZJ as St,
  ZS as Ct,
  aO as wt,
  bc as Tt,
  ef as Et,
  jgt as Dt,
  kgt as Ot,
  n_n as kt,
  qln as At,
  r_n as jt,
  sO as Mt,
  xc as Nt,
  zgt as Pt,
} from "./app-initial-69cd8dbddec5.js";
import {
  A_ as Ft,
  B_ as It,
  G_ as Lt,
  H_ as Rt,
  Jm as zt,
  R_ as Bt,
  U_ as Vt,
  V_ as Ht,
  W_ as Ut,
  Yn as Wt,
  j_ as Gt,
  qm as Kt,
  qn as qt,
  z_ as Jt,
} from "./app-primary-1a9a7a89414a.js";
import { n as Yt, t as Xt } from "./settings-loading-row-6008cab4f8c4.js";
import { n as Zt, t as Qt } from "./settings-row-disclosure-e498c3db5b64.js";
import {
  n as $t,
  t as en,
} from "./realtime-voice-picker-dialog-da68f5bb3fde.js";
function tn() {
  let e = (0, on.c)(30),
    t = G(v),
    n = ht(),
    r = _t(),
    { platform: i } = F(),
    { hostId: a } = jt(),
    o = ge(st, a),
    s = K(dt),
    c;
  e[0] !== a || e[1] !== r
    ? ((c = { enabled: r, hostId: a }), (e[0] = a), (e[1] = r), (e[2] = c))
    : (c = e[2]);
  let l = Oe(tt, c),
    { data: u, error: d, refetch: f } = K(l),
    [p, m] = (0, sn.useState)(!1),
    h;
  e[3] === u
    ? (h = e[4])
    : ((h = u?.voices.find((e) => e.slug === u.effectiveVoiceSlug)),
      (e[3] = u),
      (e[4] = h));
  let g = h,
    _ = d != null || u?.accountVoiceStatus === `unavailable`;
  if (!n) return null;
  let y;
  if (_) {
    let t;
    e[5] === f
      ? (t = e[6])
      : ((t = () => {
          f();
        }),
        (e[5] = f),
        (e[6] = t));
    let n;
    e[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, J.jsx)(M, {
          id: `settings.general.realtimeVoice.retry`,
          defaultMessage: `Retry`,
          description: `Button to retry loading compatible realtime voices`,
        })),
        (e[7] = n))
      : (n = e[7]);
    let r;
    (e[8] === t
      ? (r = e[9])
      : ((r = (0, J.jsx)(k, {
          color: `secondary`,
          size: `toolbar`,
          onClick: t,
          children: n,
        })),
        (e[8] = t),
        (e[9] = r)),
      (y = r));
  } else if (u == null || g == null) {
    let t;
    (e[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, J.jsx)(k, {
          color: `secondary`,
          size: `toolbar`,
          disabled: !0,
          children: (0, J.jsx)(M, {
            id: `settings.general.realtimeVoice.loading`,
            defaultMessage: `Loading…`,
            description: `Label shown while the selected realtime voice loads`,
          }),
        })),
        (e[10] = t))
      : (t = e[10]),
      (y = t));
  } else {
    let n;
    e[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, J.jsx)(`span`, {
          "aria-hidden": !0,
          className: `size-3 rounded-full bg-chart-blue`,
        })),
        (e[11] = n))
      : (n = e[11]);
    let r;
    e[12] === g.name
      ? (r = e[13])
      : ((r = (0, J.jsxs)(k, {
          color: `secondary`,
          size: `toolbar`,
          children: [n, g.name],
        })),
        (e[12] = g.name),
        (e[13] = r));
    let i;
    e[14] === t
      ? (i = e[15])
      : ((i = (e) => Dt(t, V.parse(e))), (e[14] = t), (e[15] = i));
    let a;
    (e[16] !== p ||
    e[17] !== g ||
    e[18] !== r ||
    e[19] !== i ||
    e[20] !== u.voices
      ? ((a = (0, J.jsx)(en, {
          open: p,
          initialVoice: g,
          triggerContent: r,
          voices: u.voices,
          onOpenChange: m,
          onSave: i,
        })),
        (e[16] = p),
        (e[17] = g),
        (e[18] = r),
        (e[19] = i),
        (e[20] = u.voices),
        (e[21] = a))
      : (a = e[21]),
      (y = a));
  }
  let b;
  e[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, J.jsx)(q.Header, {
        title: (0, J.jsx)(M, {
          id: `settings.general.realtimeVoice`,
          defaultMessage: `Voice chat`,
          description: `Heading for settings that configure live two-way spoken conversations with Codex, distinct from one-way dictation`,
        }),
      })),
      (e[22] = b))
    : (b = e[22]);
  let x;
  return (
    e[23] !== o ||
    e[24] !== r ||
    e[25] !== i ||
    e[26] !== s?.dynamicTools ||
    e[27] !== _ ||
    e[28] !== y
      ? ((x = (0, J.jsxs)(q, {
          children: [
            b,
            (0, J.jsx)(q.Content, {
              children: (0, J.jsx)(U, {
                children: r
                  ? (0, J.jsxs)(J.Fragment, {
                      children: [
                        (0, J.jsx)(P, {
                          label: (0, J.jsx)(M, {
                            id: `settings.general.realtimeVoice.voice.label`,
                            defaultMessage: `Voice`,
                            description: `Label for choosing the synthesized voice Codex uses in live two-way spoken conversations`,
                          }),
                          description: (0, J.jsxs)(`div`, {
                            className: `flex flex-col gap-1`,
                            children: [
                              (0, J.jsx)(M, {
                                id: `settings.general.realtimeVoice.voice.description`,
                                defaultMessage: `Choose the voice Codex uses for new voice chats`,
                                description: `Helper text for choosing the synthesized voice used in future live two-way spoken conversations with Codex`,
                              }),
                              _
                                ? (0, J.jsx)(`span`, {
                                    className: `text-danger`,
                                    children: (0, J.jsx)(M, {
                                      id: `settings.general.realtimeVoice.loadError`,
                                      defaultMessage: `Unable to load voice settings`,
                                      description: `Error shown when realtime voice settings cannot load`,
                                    }),
                                  })
                                : null,
                            ],
                          }),
                          control: y,
                        }),
                        (0, J.jsx)(an, {}),
                        null,
                        i === `macOS` && o && s?.dynamicTools.appshotsEnabled
                          ? (0, J.jsx)(rn, {})
                          : null,
                      ],
                    })
                  : (0, J.jsx)(nn, {}),
              }),
            }),
          ],
        })),
        (e[23] = o),
        (e[24] = r),
        (e[25] = i),
        (e[26] = s?.dynamicTools),
        (e[27] = _),
        (e[28] = y),
        (e[29] = x))
      : (x = e[29]),
    x
  );
}
function nn() {
  let e = (0, on.c)(3),
    t = K(l);
  if (t.status === `loading`) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, J.jsx)(Xt, {
            children: (0, J.jsx)(M, {
              id: `settings.general.realtimeVoice.accessLoading`,
              defaultMessage: `Checking voice chat access…`,
              description: `Settings row label shown while the app checks whether the current account or workspace can use live two-way voice conversations`,
            }),
          })),
          (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  if (t.status === `error`) {
    let t;
    return (
      e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, J.jsx)(P, {
            label: (0, J.jsx)(M, {
              id: `settings.general.realtimeVoice.accessError`,
              defaultMessage: `Unable to verify voice chat access`,
              description: `Settings row label shown when checking whether the current account or workspace can use live two-way voice conversations fails`,
            }),
            control: null,
          })),
          (e[1] = t))
        : (t = e[1]),
      t
    );
  }
  let n;
  return (
    e[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, J.jsx)(P, {
          label: (0, J.jsx)(M, {
            id: `settings.general.realtimeVoice.unavailable.label`,
            defaultMessage: `Voice chat unavailable`,
            description: `Label shown when live two-way voice conversations are unavailable for the current account or workspace`,
          }),
          description: (0, J.jsx)(M, {
            id: `settings.general.realtimeVoice.unavailable.description`,
            defaultMessage: `Your account or workspace does not have access to voice chat`,
            description: `Explanation shown instead of voice selection and voice chat hotkey controls when the current account or workspace cannot use live two-way voice conversations`,
          }),
          control: null,
        })),
        (e[2] = n))
      : (n = e[2]),
    n
  );
}
function rn() {
  let e = (0, on.c)(10),
    t = G(v),
    n = H(),
    r = Ne(cn.screenContextEnabled),
    i,
    a;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, J.jsx)(M, {
        id: `settings.general.realtimeVoiceScreenContext.label`,
        defaultMessage: `Screen context`,
        description: `Label for allowing live voice conversations to use visual context from the foreground app`,
      })),
      (a = (0, J.jsx)(M, {
        id: `settings.general.realtimeVoiceScreenContext.description`,
        defaultMessage: `Let Codex inspect the foreground app when you refer to what's on screen. macOS asks for access the first time Codex needs it`,
        description: `Explains that references to on-screen content during a live voice conversation can let Codex inspect the foreground app and trigger the first-use macOS permission prompt`,
      })),
      (e[0] = i),
      (e[1] = a))
    : ((i = e[0]), (a = e[1]));
  let o;
  e[2] === t
    ? (o = e[3])
    : ((o = (e) => {
        if (!e) {
          p(t, cn.screenContextEnabled, !1);
          return;
        }
        it(t, () => {
          p(t, cn.screenContextEnabled, !0);
        });
      }),
      (e[2] = t),
      (e[3] = o));
  let s;
  e[4] === n
    ? (s = e[5])
    : ((s = n.formatMessage({
        id: `settings.general.realtimeVoiceScreenContext.ariaLabel`,
        defaultMessage: `Enable screen context for voice chat`,
        description: `Aria label for a toggle that lets live voice conversations inspect the foreground app when the user refers to on-screen content`,
      })),
      (e[4] = n),
      (e[5] = s));
  let c;
  return (
    e[6] !== r || e[7] !== o || e[8] !== s
      ? ((c = (0, J.jsx)(P, {
          label: i,
          description: a,
          control: (0, J.jsx)(ze, { checked: r, onChange: o, ariaLabel: s }),
        })),
        (e[6] = r),
        (e[7] = o),
        (e[8] = s),
        (e[9] = c))
      : (c = e[9]),
    c
  );
}
function an() {
  let e = (0, on.c)(40),
    t = H(),
    { platform: n } = F(),
    r = ve(),
    i = Pe(),
    { data: a } = K(pt),
    [o, s] = (0, sn.useState)(!1),
    [l, u] = (0, sn.useState)(null),
    d;
  e[0] !== i || e[1] !== r
    ? ((d = {
        onSuccess: (e) => {
          let t = c(`codex-command-keymap-state`);
          (r.setQueryData(t, e), i(t));
        },
      }),
      (e[0] = i),
      (e[1] = r),
      (e[2] = d))
    : (d = e[2]);
  let f = I(`set-codex-command-keybinding`, d),
    p;
  e[3] !== t || e[4] !== f
    ? ((p = async function (e) {
        u(null);
        try {
          await f.mutateAsync({
            commandId: `realtimeVoice`,
            update:
              e == null ? { type: `clear` } : { type: `set`, accelerator: e },
          });
        } catch (e) {
          let n = e;
          u(
            n instanceof Error
              ? n.message
              : t.formatMessage({
                  id: `settings.general.realtimeVoiceHotkey.errorGeneric`,
                  defaultMessage: `Failed to update voice chat hotkey`,
                  description: `Fallback error shown when realtime voice hotkey update fails`,
                }),
          );
        }
      }),
      (e[3] = t),
      (e[4] = f),
      (e[5] = p))
    : (p = e[5]);
  let m = p;
  if (a?.supported === !1) return null;
  let h, g;
  e[6] !== a || e[7] !== n
    ? ((h = at(`realtimeVoice`, a, n)[0]?.accelerator ?? null),
      (g = h == null ? null : j(h)),
      (e[6] = a),
      (e[7] = n),
      (e[8] = h),
      (e[9] = g))
    : ((h = e[8]), (g = e[9]));
  let _ = g,
    v;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, J.jsx)(M, {
        id: `settings.general.realtimeVoiceHotkey.label`,
        defaultMessage: `Voice chat hotkey`,
        description: `Label for the global keyboard shortcut that starts a live two-way spoken conversation, distinct from dictation shortcuts`,
      })),
      (e[10] = v))
    : (v = e[10]);
  let y;
  e[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, J.jsx)(M, {
        id: `settings.general.realtimeVoiceHotkey.description`,
        defaultMessage: `Start voice chat from anywhere on desktop`,
        description: `Explains that the global shortcut starts a live two-way spoken conversation from any desktop app`,
      })),
      (e[11] = y))
    : (y = e[11]);
  let b;
  e[12] === l
    ? (b = e[13])
    : ((b = l
        ? (0, J.jsx)(`span`, { className: `text-danger`, children: l })
        : null),
      (e[12] = l),
      (e[13] = b));
  let x;
  e[14] === b
    ? (x = e[15])
    : ((x = (0, J.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [y, b],
      })),
      (e[14] = b),
      (e[15] = x));
  let S;
  e[16] === t
    ? (S = e[17])
    : ((S = t.formatMessage({
        id: `settings.general.realtimeVoiceHotkey.captureAriaLabel`,
        defaultMessage: `Voice chat hotkey capture`,
        description: `Aria label for recording the global shortcut that starts a live two-way spoken conversation`,
      })),
      (e[16] = t),
      (e[17] = S));
  let C = f.isPending,
    w;
  e[18] === t
    ? (w = e[19])
    : ((w = t.formatMessage({
        id: `settings.general.realtimeVoiceHotkey.off`,
        defaultMessage: `Off`,
        description: `Status label when realtime voice hotkey is disabled`,
      })),
      (e[18] = t),
      (e[19] = w));
  let T;
  e[20] === t
    ? (T = e[21])
    : ((T = t.formatMessage({
        id: `settings.general.realtimeVoiceHotkey.label`,
        defaultMessage: `Voice chat hotkey`,
        description: `Name of the global shortcut that starts a live two-way spoken conversation, distinct from dictation shortcuts`,
      })),
      (e[20] = t),
      (e[21] = T));
  let E;
  e[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = () => {
        s(!1);
      }),
      (e[22] = E))
    : (E = e[22]);
  let D, O;
  e[23] === m
    ? ((D = e[24]), (O = e[25]))
    : ((D = (e) => {
        (s(!1), m(e));
      }),
      (O = () => {
        m(null);
      }),
      (e[23] = m),
      (e[24] = D),
      (e[25] = O));
  let k;
  e[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = () => {
        (u(null), s(!0));
      }),
      (e[26] = k))
    : (k = e[26]);
  let A;
  e[27] !== _ ||
  e[28] !== h ||
  e[29] !== o ||
  e[30] !== f.isPending ||
  e[31] !== T ||
  e[32] !== D ||
  e[33] !== O ||
  e[34] !== S ||
  e[35] !== w
    ? ((A = (0, J.jsx)(Ft, {
        accelerator: h,
        acceleratorLabel: _,
        allowsBareModifiers: !0,
        captureAriaLabel: S,
        disabled: C,
        emptyLabel: w,
        hotkeyName: T,
        isCapturing: o,
        onCancelCapture: E,
        onCapture: D,
        onClear: O,
        onStartCapture: k,
      })),
      (e[27] = _),
      (e[28] = h),
      (e[29] = o),
      (e[30] = f.isPending),
      (e[31] = T),
      (e[32] = D),
      (e[33] = O),
      (e[34] = S),
      (e[35] = w),
      (e[36] = A))
    : (A = e[36]);
  let N;
  return (
    e[37] !== A || e[38] !== x
      ? ((N = (0, J.jsx)(P, { label: v, description: x, control: A })),
        (e[37] = A),
        (e[38] = x),
        (e[39] = N))
      : (N = e[39]),
    N
  );
}
var on, sn, J, cn;
function ln() {
  return (ln = e(() => {
    ((on = Ge()),
      Ae(),
      De(),
      D(),
      (sn = be()),
      L(),
      gt(),
      Pt(),
      r(),
      ft(),
      z(),
      ke(),
      u(),
      kt(),
      R(),
      Ie(),
      lt(),
      nt(),
      E(),
      Gt(),
      s(),
      Ct(),
      Yt(),
      _(),
      h(),
      m(),
      bt(),
      Ot(),
      $t(),
      (J = Ee()),
      (cn = w()));
  }))();
}
function un(e) {
  let t = (0, dn.c)(11),
    { controlColor: n } = e,
    r = n === void 0 ? `outline` : n,
    i = G(v),
    a = H(),
    { data: o, isError: s, refetch: c } = K(Ue),
    { isPending: l, mutateAsync: u } = K(fn),
    d = o?.voiceMainLanguage ?? `auto`,
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Y.jsx)(M, {
        id: `settings.chatGpt.voice.language`,
        defaultMessage: `Language`,
        description: `Label for ChatGPT voice language`,
      })),
      (t[0] = f))
    : (f = t[0]);
  let p;
  return (
    t[1] !== r ||
    t[2] !== a ||
    t[3] !== s ||
    t[4] !== l ||
    t[5] !== d ||
    t[6] !== u ||
    t[7] !== c ||
    t[8] !== i ||
    t[9] !== o
      ? ((p = (0, Y.jsx)(P, {
          label: f,
          control:
            s && o == null
              ? (0, Y.jsx)(k, {
                  color: `secondary`,
                  size: `toolbar`,
                  onClick: () => void c(),
                  children: (0, Y.jsx)(M, {
                    id: `settings.voice.language.retry`,
                    defaultMessage: `Retry`,
                    description: `Button to retry loading the account's saved voice language in Voice settings`,
                  }),
                })
              : (0, Y.jsx)(He, {
                  align: `end`,
                  triggerButton: (0, Y.jsx)(ct, {
                    color: r,
                    disabled: o == null || l,
                    children:
                      o == null
                        ? (0, Y.jsx)(M, {
                            id: `settings.voice.language.loading`,
                            defaultMessage: `Loading…`,
                            description: `Label while the account's saved voice language is loading in Voice settings`,
                          })
                        : rt(d, a),
                  }),
                  children: vt(a).map((e) => {
                    let { label: t, value: n } = e;
                    return (0, Y.jsx)(
                      W.Item,
                      {
                        RightIcon: d === n ? ee : void 0,
                        disabled: l,
                        onSelect: () => {
                          u(n).catch(() => {
                            i.get(pe).danger(
                              a.formatMessage({
                                id: `settings.voice.language.updateError`,
                                defaultMessage: `Could not update voice language`,
                                description: `Error toast when saving the account's voice language fails`,
                              }),
                              {
                                errorAnalytics: {
                                  toastId: `settings.voice.language.updateError`,
                                },
                              },
                            );
                          });
                        },
                        children: t,
                      },
                      n,
                    );
                  }),
                }),
        })),
        (t[1] = r),
        (t[2] = a),
        (t[3] = s),
        (t[4] = l),
        (t[5] = d),
        (t[6] = u),
        (t[7] = c),
        (t[8] = i),
        (t[9] = o),
        (t[10] = p))
      : (p = t[10]),
    p
  );
}
var dn, Y, fn;
function pn() {
  return (pn = e(() => {
    ((dn = Ge()),
      De(),
      L(),
      b(),
      xe(),
      z(),
      We(),
      Ye(),
      ae(),
      E(),
      _(),
      ot(),
      Wt(),
      ut(),
      (Y = Ee()),
      (fn = f(v, ({ scope: e }) => ({
        mutationFn: async (t) => {
          let n = e.get(he),
            r = e.query.snapshot(Ue);
          (await o.safePatch(`/settings/account_user_setting`, {
            parameters: { query: { feature: `voice_main_language`, value: t } },
            additionalHeaders: n == null ? void 0 : { "ChatGPT-Account-ID": n },
          }),
            await Promise.all([
              r.invalidate(),
              e.queryClient.invalidateQueries({ queryKey: qt }),
            ]));
        },
        mutationKey: [`set-spoken-language`],
      }))));
  }))();
}
function mn(e) {
  let t = (0, gn.c)(5),
    { fallback: n } = e,
    r = n === void 0 ? null : n,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { name: `dictation.composer` }), (t[0] = i))
    : (i = t[0]);
  let { isCapable: a } = ge(oe, i),
    o = fe(`3845962714`),
    s = K(he),
    c = K(Me),
    l = K(Re);
  if (
    !a ||
    !o.get(`dictation_custom_dictionary_enabled`, !1) ||
    s == null ||
    s !== c ||
    l == null
  )
    return r;
  let u = `${s}:${l}`,
    d;
  return (
    t[1] !== s || t[2] !== u || t[3] !== l
      ? ((d = (0, X.jsx)(hn, { accountId: s, userId: l }, u)),
        (t[1] = s),
        (t[2] = u),
        (t[3] = l),
        (t[4] = d))
      : (d = t[4]),
    d
  );
}
function hn(e) {
  let t = (0, gn.c)(9),
    { accountId: n, userId: r } = e,
    [i, a] = (0, _n.useState)(!1),
    o,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, X.jsx)(M, {
        id: `speechSettings.content.customDictionary.page.title`,
        defaultMessage: `Voice dictionary`,
        description: `Title for the voice dictionary settings where users manage words to recognize in their speech`,
      })),
      (s = (0, X.jsx)(M, {
        id: `settings.voice.dictionary.description`,
        defaultMessage: `Words or phrases dictation should recognize`,
        description: `Description of the saved speech recognition vocabulary in Voice settings`,
      })),
      (t[0] = o),
      (t[1] = s))
    : ((o = t[0]), (s = t[1]));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, X.jsx)(q.Content, {
        children: (0, X.jsx)(U, {
          children: (0, X.jsx)(P, {
            label: o,
            description: s,
            control: (0, X.jsx)(k, {
              color: `secondary`,
              size: `toolbar`,
              onClick: () => a(!0),
              children: (0, X.jsx)(M, {
                id: `settings.voice.dictionary.manage`,
                defaultMessage: `Manage`,
                description: `Button opening the voice dictionary editor in Voice settings`,
              }),
            }),
          }),
        }),
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] !== n || t[4] !== i || t[5] !== r
    ? ((l = i
        ? (0, X.jsx)(vn, { accountId: n, userId: r, onClose: () => a(!1) })
        : null),
      (t[3] = n),
      (t[4] = i),
      (t[5] = r),
      (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] === l
      ? (u = t[8])
      : ((u = (0, X.jsxs)(q, { children: [c, l] })), (t[7] = l), (t[8] = u)),
    u
  );
}
var gn, _n, X, vn;
function yn() {
  return (yn = e(() => {
    ((gn = Ge()),
      De(),
      (_n = be()),
      L(),
      x(),
      Ve(),
      xe(),
      z(),
      Xe(),
      Ct(),
      _(),
      h(),
      S(),
      (X = Ee()),
      n(),
      (vn = ie(() =>
        B(
          () =>
            import(`./dictionary-dialog-df0abd7e5b05.js`).then(
              (e) => e.DictionaryDialog,
            ),
          __vite__mapDeps([0, 1, 2, 3, 4, 5]),
          import.meta.url,
        ),
      )));
  }))();
}
function bn() {
  let e = (0, Z.c)(24),
    t;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = { name: `dictation.composer` }), (e[0] = t))
    : (t = e[0]);
  let { isCapable: n } = ge(oe, t),
    r;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = { name: `dictation.global` }), (e[1] = r))
    : (r = e[1]);
  let { isCapable: i } = ge(oe, r),
    a;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, $.jsx)(yt, { slug: `voice` })), (e[2] = a))
    : (a = e[2]);
  let o;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsx)(q.Header, {
        title: (0, $.jsx)(M, {
          id: `settings.voice.general`,
          defaultMessage: `General`,
          description: `Heading for general voice settings`,
        }),
      })),
      (e[3] = o))
    : (o = e[3]);
  let s;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(xn, {})), (e[4] = s))
    : (s = e[4]);
  let c;
  e[5] !== n || e[6] !== i
    ? ((c = i || n ? (0, $.jsx)(un, {}) : null),
      (e[5] = n),
      (e[6] = i),
      (e[7] = c))
    : (c = e[7]);
  let l;
  e[8] === c
    ? (l = e[9])
    : ((l = (0, $.jsxs)(q, {
        children: [
          o,
          (0, $.jsx)(q.Content, {
            children: (0, $.jsxs)(U, { children: [s, c] }),
          }),
        ],
      })),
      (e[8] = c),
      (e[9] = l));
  let u;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(tn, {})), (e[10] = u))
    : (u = e[10]);
  let d;
  e[11] !== n || e[12] !== i
    ? ((d = i || n ? (0, $.jsx)(En, { isGlobalDictationEnabled: i }) : null),
      (e[11] = n),
      (e[12] = i),
      (e[13] = d))
    : (d = e[13]);
  let f;
  e[14] !== l || e[15] !== d
    ? ((f = (0, $.jsxs)($.Fragment, { children: [l, u, d] })),
      (e[14] = l),
      (e[15] = d),
      (e[16] = f))
    : (f = e[16]);
  let p;
  e[17] === i
    ? (p = e[18])
    : ((p = i ? (0, $.jsx)(On, {}) : null), (e[17] = i), (e[18] = p));
  let m;
  e[19] === p
    ? (m = e[20])
    : ((m = (0, $.jsx)(mn, {
        fallback: (0, $.jsx)($.Fragment, { children: p }),
      })),
      (e[19] = p),
      (e[20] = m));
  let h;
  return (
    e[21] !== m || e[22] !== f
      ? ((h = (0, $.jsxs)(wt, { title: a, children: [f, m] })),
        (e[21] = m),
        (e[22] = f),
        (e[23] = h))
      : (h = e[23]),
    h
  );
}
function xn() {
  let e = (0, Z.c)(61),
    n = G(v),
    r = H(),
    i = Ne(me.microphoneInputDeviceId),
    a =
      typeof navigator < `u` &&
      navigator.mediaDevices?.enumerateDevices != null,
    o;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = {
        enabled: a,
        queryFn: Tn,
        queryKey: Bn,
        staleTime: le.FIVE_SECONDS,
      }),
      (e[0] = o))
    : (o = e[0]);
  let s = we(o),
    c,
    l,
    u;
  if (e[1] !== s.data || e[2] !== r || e[3] !== i) {
    c = s.data ?? [];
    let t;
    (e[7] === r
      ? (t = e[8])
      : ((t = r.formatMessage({
          id: `settings.general.microphoneInput.systemDefault`,
          defaultMessage: `System default`,
          description: `Default microphone input option label`,
        })),
        (e[7] = r),
        (e[8] = t)),
      (u = t));
    let n;
    e[9] === i
      ? (n = e[10])
      : ((n = (e) => e.deviceId === i), (e[9] = i), (e[10] = n));
    let a = c.findIndex(n),
      o = c[a];
    if (i == null) l = u;
    else if (c.length === 0) {
      let t;
      (e[11] === r
        ? (t = e[12])
        : ((t = r.formatMessage({
            id: `settings.general.microphoneInput.selected`,
            defaultMessage: `Selected microphone`,
            description: `Microphone input label shown before the selected device name has loaded`,
          })),
          (e[11] = r),
          (e[12] = t)),
        (l = t));
    } else if (o == null) {
      let t;
      (e[13] === r
        ? (t = e[14])
        : ((t = r.formatMessage({
            id: `settings.general.microphoneInput.unavailable`,
            defaultMessage: `Unavailable microphone`,
            description: `Selected microphone input label when the device is no longer available`,
          })),
          (e[13] = r),
          (e[14] = t)),
        (l = t));
    } else l = wn(r, o, a);
    ((e[1] = s.data),
      (e[2] = r),
      (e[3] = i),
      (e[4] = c),
      (e[5] = l),
      (e[6] = u));
  } else ((c = e[4]), (l = e[5]), (u = e[6]));
  let d;
  e[15] === s
    ? (d = e[16])
    : ((d = async function () {
        await t.systemPermissions?.requestMicrophoneAccess();
        let e = await navigator.mediaDevices
          .getUserMedia({ audio: !0 })
          .catch(Cn);
        await s.refetch().finally(() => {
          e?.getTracks().forEach(Sn);
        });
      }),
      (e[15] = s),
      (e[16] = d));
  let f = d,
    m;
  e[17] !== r || e[18] !== n
    ? ((m = function (e) {
        p(n, me.microphoneInputDeviceId, e).catch(() => {
          n.get(pe).danger(
            r.formatMessage({
              id: `settings.general.microphoneInput.saveError`,
              defaultMessage: `Could not save microphone selection`,
              description: `Error toast when the selected microphone cannot be saved`,
            }),
            {
              errorAnalytics: {
                toastId: `voiceSettings.microphoneInput.saveError`,
              },
            },
          );
        });
      }),
      (e[17] = r),
      (e[18] = n),
      (e[19] = m))
    : (m = e[19]);
  let h = m,
    _,
    y;
  e[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, $.jsx)(M, {
        id: `settings.general.microphoneInput.label`,
        defaultMessage: `Microphone`,
        description: `Label for microphone input selection setting`,
      })),
      (y = a
        ? (0, $.jsx)(M, {
            id: `settings.general.microphoneInput.description`,
            defaultMessage: `Used for voice chat and dictation`,
            description: `Description for microphone input selection setting`,
          })
        : (0, $.jsx)(M, {
            id: `settings.general.microphoneInput.unsupported`,
            defaultMessage: `Microphone selection is not available on this device`,
            description: `Description shown when microphone selection is unsupported`,
          })),
      (e[20] = _),
      (e[21] = y))
    : ((_ = e[20]), (y = e[21]));
  let b;
  e[22] === f
    ? (b = e[23])
    : ((b = (e) => {
        e && f();
      }),
      (e[22] = f),
      (e[23] = b));
  let x;
  e[24] === l
    ? (x = e[25])
    : ((x = (0, $.jsx)(ct, {
        disabled: !a,
        children: (0, $.jsx)(`span`, { className: `truncate`, children: l }),
      })),
      (e[24] = l),
      (e[25] = x));
  let S = i == null ? A : void 0,
    C;
  e[26] === h
    ? (C = e[27])
    : ((C = () => {
        h(null);
      }),
      (e[26] = h),
      (e[27] = C));
  let w;
  e[28] !== u || e[29] !== S || e[30] !== C
    ? ((w = (0, $.jsx)(W.Item, {
        rightIconAsset: S,
        onSelect: C,
        children: u,
      })),
      (e[28] = u),
      (e[29] = S),
      (e[30] = C),
      (e[31] = w))
    : (w = e[31]);
  let T;
  e[32] === c.length
    ? (T = e[33])
    : ((T = c.length > 0 ? (0, $.jsx)(W.Separator, {}) : null),
      (e[32] = c.length),
      (e[33] = T));
  let E;
  if (e[34] !== c || e[35] !== r || e[36] !== h || e[37] !== i) {
    let t;
    (e[39] !== r || e[40] !== h || e[41] !== i
      ? ((t = (e, t) => {
          let n = wn(r, e, t);
          return (0, $.jsx)(
            W.Item,
            {
              rightIconAsset: e.deviceId === i ? A : void 0,
              onSelect: () => {
                h(e.deviceId);
              },
              children: n,
            },
            e.deviceId,
          );
        }),
        (e[39] = r),
        (e[40] = h),
        (e[41] = i),
        (e[42] = t))
      : (t = e[42]),
      (E = c.map(t)),
      (e[34] = c),
      (e[35] = r),
      (e[36] = h),
      (e[37] = i),
      (e[38] = E));
  } else E = e[38];
  let D;
  e[43] === s.isFetching
    ? (D = e[44])
    : ((D = s.isFetching
        ? (0, $.jsx)(W.Message, {
            compact: !0,
            children: (0, $.jsxs)(`span`, {
              className: `flex items-center justify-center gap-2`,
              children: [
                (0, $.jsx)(g, { className: `size-3` }),
                (0, $.jsx)(M, {
                  id: `settings.general.microphoneInput.loading`,
                  defaultMessage: `Loading microphones`,
                  description: `Message shown while microphone inputs load`,
                }),
              ],
            }),
          })
        : null),
      (e[43] = s.isFetching),
      (e[44] = D));
  let O;
  e[45] !== s.isError || e[46] !== s.isFetching
    ? ((O =
        !s.isFetching && s.isError
          ? (0, $.jsx)(W.Message, {
              tone: `error`,
              children: (0, $.jsx)(M, {
                id: `settings.general.microphoneInput.loadError`,
                defaultMessage: `Unable to load microphones`,
                description: `Message shown when microphone input devices cannot be loaded`,
              }),
            })
          : null),
      (e[45] = s.isError),
      (e[46] = s.isFetching),
      (e[47] = O))
    : (O = e[47]);
  let k;
  e[48] !== c.length || e[49] !== s.isError || e[50] !== s.isFetching
    ? ((k =
        !s.isFetching && !s.isError && c.length === 0
          ? (0, $.jsx)(W.Message, {
              children: (0, $.jsx)(M, {
                id: `settings.general.microphoneInput.empty`,
                defaultMessage: `No microphones found`,
                description: `Message shown when no microphone inputs are available`,
              }),
            })
          : null),
      (e[48] = c.length),
      (e[49] = s.isError),
      (e[50] = s.isFetching),
      (e[51] = k))
    : (k = e[51]);
  let j;
  return (
    e[52] !== T ||
    e[53] !== E ||
    e[54] !== D ||
    e[55] !== O ||
    e[56] !== k ||
    e[57] !== b ||
    e[58] !== x ||
    e[59] !== w
      ? ((j = (0, $.jsx)(P, {
          label: _,
          description: y,
          control: (0, $.jsxs)(He, {
            contentWidth: `menuWide`,
            align: `end`,
            disabled: !a,
            onOpenChange: b,
            triggerButton: x,
            children: [w, T, E, D, O, k],
          }),
        })),
        (e[52] = T),
        (e[53] = E),
        (e[54] = D),
        (e[55] = O),
        (e[56] = k),
        (e[57] = b),
        (e[58] = x),
        (e[59] = w),
        (e[60] = j))
      : (j = e[60]),
    j
  );
}
function Sn(e) {
  return e.stop();
}
function Cn() {
  return null;
}
function wn(e, t, n) {
  return (
    t.label ||
    e.formatMessage(
      {
        id: `settings.general.microphoneInput.fallbackDeviceLabel`,
        defaultMessage: `Microphone {index}`,
        description: `Fallback microphone input label when the browser does not expose the device name`,
      },
      { index: n + 1 },
    )
  );
}
async function Tn() {
  if (typeof navigator > `u`) return [];
  let e = navigator.mediaDevices;
  return e?.enumerateDevices == null
    ? []
    : (await e.enumerateDevices()).filter(
        (e) =>
          e.kind === `audioinput` &&
          e.deviceId.length > 0 &&
          e.deviceId !== "default",
      );
}
function En(e) {
  let t = (0, Z.c)(13),
    { isGlobalDictationEnabled: n } = e,
    { data: r } = K(Rt),
    i;
  t[0] === r ? (i = t[1]) : ((i = Ut(r)), (t[0] = r), (t[1] = i));
  let a = i,
    o = ce(T),
    s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(q.Header, {
        title: (0, $.jsx)(M, {
          id: `settings.general.dictation`,
          defaultMessage: `Dictation`,
          description: `Heading for global dictation settings group`,
        }),
      })),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === o
    ? (c = t[4])
    : ((c = o ? (0, $.jsx)(U, { children: (0, $.jsx)(Dn, {}) }) : null),
      (t[3] = o),
      (t[4] = c));
  let l;
  t[5] !== r || t[6] !== n || t[7] !== a
    ? ((l =
        n &&
        (a
          ? (0, $.jsx)(U, {
              children: (0, $.jsx)(Pn, { hotkeyState: r, mode: `hold` }),
            })
          : (0, $.jsx)(U, {
              children: (0, $.jsx)(et, {
                layout: `settings-row`,
                children: (0, $.jsx)(M, {
                  id: `settings.voice.dictation.unsupported`,
                  defaultMessage: `Dictation is not available on this device`,
                  description: `Empty state shown when desktop dictation is unsupported`,
                }),
              }),
            }))),
      (t[5] = r),
      (t[6] = n),
      (t[7] = a),
      (t[8] = l))
    : (l = t[8]);
  let u;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(U, { children: (0, $.jsx)(Fn, {}) })), (t[9] = u))
    : (u = t[9]);
  let d;
  return (
    t[10] !== c || t[11] !== l
      ? ((d = (0, $.jsxs)(q, {
          children: [s, (0, $.jsxs)(q.Content, { children: [c, l, u] })],
        })),
        (t[10] = c),
        (t[11] = l),
        (t[12] = d))
      : (d = t[12]),
    d
  );
}
function Dn() {
  let e = (0, Z.c)(10),
    t = G(v),
    n = H(),
    r = Ne(me.dictationSoundsEnabled),
    i,
    a;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(M, {
        id: `settings.voice.dictationSounds.label`,
        defaultMessage: `Dictation sounds`,
        description: `Label for the setting that controls sounds when dictation starts and stops`,
      })),
      (a = (0, $.jsx)(M, {
        id: `settings.voice.dictationSounds.description`,
        defaultMessage: `Play sounds when dictation starts and stops`,
        description: `Explains that the dictation sounds setting controls the start and stop audio cues`,
      })),
      (e[0] = i),
      (e[1] = a))
    : ((i = e[0]), (a = e[1]));
  let o;
  e[2] === t
    ? (o = e[3])
    : ((o = (e) => void p(t, me.dictationSoundsEnabled, e)),
      (e[2] = t),
      (e[3] = o));
  let s;
  e[4] === n
    ? (s = e[5])
    : ((s = n.formatMessage({
        id: `settings.voice.dictationSounds.toggleLabel`,
        defaultMessage: `Toggle dictation sounds`,
        description: `Accessible label for turning dictation start and stop sounds on or off`,
      })),
      (e[4] = n),
      (e[5] = s));
  let c;
  return (
    e[6] !== r || e[7] !== o || e[8] !== s
      ? ((c = (0, $.jsx)(P, {
          label: i,
          description: a,
          control: (0, $.jsx)(ze, { checked: r, onChange: o, ariaLabel: s }),
        })),
        (e[6] = r),
        (e[7] = o),
        (e[8] = s),
        (e[9] = c))
      : (c = e[9]),
    c
  );
}
function On() {
  let e = (0, Z.c)(1),
    { data: t } = K(Rt);
  if (!Ut(t)) return null;
  let n;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(q, {
          children: (0, $.jsx)(q.Content, {
            children: (0, $.jsx)(U, { children: (0, $.jsx)(kn, {}) }),
          }),
        })),
        (e[0] = n))
      : (n = e[0]),
    n
  );
}
function kn() {
  let e = (0, Z.c)(17),
    t = G(v),
    n = H(),
    r = Ne(me.dictationDictionary),
    [i, a] = (0, Q.useState)(null),
    o = (0, Q.useRef)(!1),
    s = i ?? r,
    c = s != null && s.length > 0 ? s : Rn,
    l;
  e[0] === t
    ? (l = e[1])
    : ((l = async function (e) {
        let n = e.map(Nn).filter(Mn);
        (await p(t, me.dictationDictionary, n), a(null));
      }),
      (e[0] = t),
      (e[1] = l));
  let u = l,
    d,
    f;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, $.jsx)(M, {
        id: `settings.general.dictationDictionary.label`,
        defaultMessage: `Dictation dictionary`,
        description: `Label for dictation cleanup dictionary setting`,
      })),
      (f = (0, $.jsx)(M, {
        id: `settings.general.dictationDictionary.description`,
        defaultMessage: `Words or phrases dictation should recognize`,
        description: `Description for dictation cleanup dictionary setting`,
      })),
      (e[2] = d),
      (e[3] = f))
    : ((d = e[2]), (f = e[3]));
  let m;
  e[4] === c
    ? (m = e[5])
    : ((m = () => {
        (a([...c, Ln]),
          requestAnimationFrame(() => {
            document
              .querySelector(
                `[data-dictation-dictionary-entry-index="${c.length}"]`,
              )
              ?.focus();
          }));
      }),
      (e[4] = c),
      (e[5] = m));
  let h, g;
  e[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, $.jsx)(Be, {
        "aria-hidden": !1,
        legacyIcon: St,
        asset16: Qe,
        legacyClassName: `icon-2xs`,
      })),
      (g = (0, $.jsx)(M, {
        id: `settings.general.dictationDictionary.addEntry`,
        defaultMessage: `Add entry`,
        description: `Button label for adding one dictation dictionary entry`,
      })),
      (e[6] = h),
      (e[7] = g))
    : ((h = e[6]), (g = e[7]));
  let _;
  e[8] === m
    ? (_ = e[9])
    : ((_ = (0, $.jsx)(P, {
        label: d,
        description: f,
        control: (0, $.jsxs)(k, {
          type: `button`,
          color: `secondary`,
          size: `toolbar`,
          onMouseDown: jn,
          onClick: m,
          children: [h, g],
        }),
      })),
      (e[8] = m),
      (e[9] = _));
  let y;
  e[10] !== n || e[11] !== u || e[12] !== c
    ? ((y = c.map((e, t) =>
        (0, $.jsx)(
          P,
          {
            variant: `nested`,
            label: null,
            control: (0, $.jsxs)(`div`, {
              className: `flex w-full items-center gap-2`,
              children: [
                (0, $.jsx)(At, {
                  "data-dictation-dictionary-entry-index": t,
                  "aria-label": n.formatMessage(
                    {
                      id: `settings.general.dictationDictionary.entryLabel`,
                      defaultMessage: `Dictionary entry {index}`,
                      description: `Aria label for one dictation dictionary entry`,
                    },
                    { index: t + 1 },
                  ),
                  placeholder: zn[t] ?? zn[0] ?? ``,
                  value: e,
                  onChange: (e) => {
                    let n = [...c];
                    ((n[t] = e.currentTarget.value), a(n));
                  },
                  onBlur: () => {
                    if (o.current) {
                      o.current = !1;
                      return;
                    }
                    u(c);
                  },
                  onKeyDown: (e) => {
                    if (e.key !== `Enter`) return;
                    e.preventDefault();
                    let n = [...c.slice(0, t + 1), Ln, ...c.slice(t + 1)];
                    ((o.current = !0),
                      a(n),
                      requestAnimationFrame(() => {
                        document
                          .querySelector(
                            `[data-dictation-dictionary-entry-index="${t + 1}"]`,
                          )
                          ?.focus();
                      }));
                  },
                }),
                (0, $.jsx)(k, {
                  type: `button`,
                  color: `ghost`,
                  size: `icon`,
                  "aria-label": n.formatMessage(
                    {
                      id: `settings.general.dictationDictionary.removeEntry`,
                      defaultMessage: `Remove dictionary entry {index}`,
                      description: `Button label for removing one dictation dictionary entry`,
                    },
                    { index: t + 1 },
                  ),
                  disabled: c.length === 1 && e.length === 0,
                  onMouseDown: An,
                  onClick: () => {
                    u(c.filter((e, n) => n !== t));
                  },
                  children: (0, $.jsx)(Kt, { className: `icon-2xs` }),
                }),
              ],
            }),
          },
          t,
        ),
      )),
      (e[10] = n),
      (e[11] = u),
      (e[12] = c),
      (e[13] = y))
    : (y = e[13]);
  let b;
  return (
    e[14] !== _ || e[15] !== y
      ? ((b = (0, $.jsxs)($.Fragment, { children: [_, y] })),
        (e[14] = _),
        (e[15] = y),
        (e[16] = b))
      : (b = e[16]),
    b
  );
}
function An(e) {
  e.preventDefault();
}
function jn(e) {
  e.preventDefault();
}
function Mn(e) {
  return e.length > 0;
}
function Nn(e) {
  return e.trim();
}
function Pn(e) {
  let t = (0, Z.c)(57),
    { hotkeyState: n, mode: r } = e,
    i = r === `toggle`,
    [a, o] = (0, Q.useState)(!1),
    s = (0, Q.useId)(),
    l = H(),
    u = ve(),
    d = Pe(),
    [f, p] = (0, Q.useState)(!1),
    [m, h] = (0, Q.useState)(null),
    g;
  t[0] !== d || t[1] !== u
    ? ((g = {
        onSuccess: (e) => {
          let t = c(`global-dictation-hotkey-state`);
          (u.setQueryData(t, e.state),
            Promise.all([d(t), d(c(`codex-command-keymap-state`))]));
        },
      }),
      (t[0] = d),
      (t[1] = u),
      (t[2] = g))
    : (g = t[2]);
  let _ = I(
      r === `hold`
        ? `global-dictation-set-hotkey`
        : `global-dictation-set-toggle-hotkey`,
      g,
    ),
    v;
  t[3] !== l || t[4] !== i || t[5] !== _
    ? ((v = async function (e) {
        h(null);
        try {
          let t = await _.mutateAsync({ hotkey: e });
          t.success ||
            h(
              t.errorCode === `shortcut-conflict`
                ? l.formatMessage({
                    id: `settings.voice.dictation.shortcutConflict`,
                    defaultMessage: `Choose a different shortcut for single-tap dictation`,
                    description: `Error when the optional single-tap dictation shortcut matches the hold and double-tap shortcut`,
                  })
                : t.error,
            );
        } catch (e) {
          let t = e;
          if (t instanceof Error) {
            h(t.message);
            return;
          }
          if (i) {
            h(
              l.formatMessage({
                id: `settings.general.globalDictationToggleHotkey.errorGeneric`,
                defaultMessage: `Failed to update single-tap dictation shortcut`,
                description: `Fallback error shown when single-tap dictation shortcut update fails`,
              }),
            );
            return;
          }
          h(
            l.formatMessage({
              id: `settings.general.globalDictationHotkey.errorGeneric`,
              defaultMessage: `Failed to update dictation shortcut`,
              description: `Fallback error shown when dictation shortcut update fails`,
            }),
          );
        }
      }),
      (t[3] = l),
      (t[4] = i),
      (t[5] = _),
      (t[6] = v))
    : (v = t[6]);
  let y = v,
    b = i ? (n?.configuredToggleHotkey ?? null) : (n?.configuredHotkey ?? null),
    x;
  t[7] === b
    ? (x = t[8])
    : ((x = b == null ? null : j(b)), (t[7] = b), (t[8] = x));
  let S = x,
    C;
  t[9] !== l || t[10] !== i
    ? ((C = i
        ? l.formatMessage(Hn.toggleDictationHotkey)
        : l.formatMessage(Hn.holdToDictateHotkey)),
      (t[9] = l),
      (t[10] = i),
      (t[11] = C))
    : (C = t[11]);
  let w = C,
    T;
  t[12] !== l || t[13] !== i
    ? ((T = i
        ? l.formatMessage({
            id: `settings.general.globalDictationToggleHotkey.captureAriaLabel`,
            defaultMessage: `Single-tap shortcut capture`,
            description: `Aria label for single-tap dictation shortcut capture input`,
          })
        : l.formatMessage({
            id: `settings.general.globalDictationHotkey.captureAriaLabel`,
            defaultMessage: `Dictation shortcut capture`,
            description: `Aria label for dictation shortcut capture input`,
          })),
      (t[12] = l),
      (t[13] = i),
      (t[14] = T))
    : (T = t[14]);
  let E = T,
    D = i ? void 0 : Bt,
    O;
  t[15] === i
    ? (O = t[16])
    : ((O = i
        ? (0, $.jsx)(M, { ...Hn.toggleDictationHotkey })
        : (0, $.jsx)(M, { ...Hn.holdToDictateHotkey })),
      (t[15] = i),
      (t[16] = O));
  let A;
  t[17] === i
    ? (A = t[18])
    : ((A = i
        ? (0, $.jsx)(M, {
            id: `settings.general.globalDictationToggleHotkey.description`,
            defaultMessage: `Press once to start, and again to finish`,
            description: `Description for single-tap dictation shortcut setting`,
          })
        : (0, $.jsx)(M, {
            id: `settings.general.globalDictationHotkey.description`,
            defaultMessage: `Hold to dictate, or double-tap for hands-free`,
            description: `Description for dictation shortcut setting`,
          })),
      (t[17] = i),
      (t[18] = A));
  let N;
  t[19] !== s || t[20] !== a || t[21] !== i
    ? ((N = i
        ? null
        : (0, $.jsx)(`span`, {
            children: (0, $.jsxs)(k, {
              "aria-controls": s,
              "aria-expanded": a,
              color: `ghostTertiary`,
              radius: `small`,
              size: `inline`,
              onClick: () => o(!a),
              children: [
                (0, $.jsx)(M, {
                  id: `settings.voice.dictation.advanced`,
                  defaultMessage: `Advanced`,
                  description: `Button that expands the optional single-tap dictation shortcut`,
                }),
                a ? (0, $.jsx)(je, {}) : (0, $.jsx)(Se, {}),
              ],
            }),
          })),
      (t[19] = s),
      (t[20] = a),
      (t[21] = i),
      (t[22] = N))
    : (N = t[22]);
  let F;
  t[23] === m
    ? (F = t[24])
    : ((F = m
        ? (0, $.jsx)(`span`, { className: `text-danger`, children: m })
        : null),
      (t[23] = m),
      (t[24] = F));
  let L;
  t[25] !== F || t[26] !== A || t[27] !== N
    ? ((L = (0, $.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [A, N, F],
      })),
      (t[25] = F),
      (t[26] = A),
      (t[27] = N),
      (t[28] = L))
    : (L = t[28]);
  let R = _.isPending,
    z;
  t[29] === l
    ? (z = t[30])
    : ((z = l.formatMessage({
        id: `settings.general.globalDictationHotkey.off`,
        defaultMessage: `Off`,
        description: `Status label when global dictation hotkey is disabled`,
      })),
      (t[29] = l),
      (t[30] = z));
  let ee;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = () => {
        p(!1);
      }),
      (t[31] = ee))
    : (ee = t[31]);
  let B, V;
  t[32] === y
    ? ((B = t[33]), (V = t[34]))
    : ((B = (e) => {
        (p(!1), y(e));
      }),
      (V = () => {
        y(null);
      }),
      (t[32] = y),
      (t[33] = B),
      (t[34] = V));
  let te;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = () => {
        (h(null), p(!0));
      }),
      (t[35] = te))
    : (te = t[35]);
  let ne;
  t[36] !== S ||
  t[37] !== E ||
  t[38] !== b ||
  t[39] !== w ||
  t[40] !== f ||
  t[41] !== _.isPending ||
  t[42] !== z ||
  t[43] !== B ||
  t[44] !== V
    ? ((ne = (0, $.jsx)(Ft, {
        accelerator: b,
        acceleratorLabel: S,
        allowsBareModifiers: !0,
        captureAriaLabel: E,
        disabled: R,
        emptyLabel: z,
        hotkeyName: w,
        isCapturing: f,
        onCancelCapture: ee,
        onCapture: B,
        onClear: V,
        onStartCapture: te,
      })),
      (t[36] = S),
      (t[37] = E),
      (t[38] = b),
      (t[39] = w),
      (t[40] = f),
      (t[41] = _.isPending),
      (t[42] = z),
      (t[43] = B),
      (t[44] = V),
      (t[45] = ne))
    : (ne = t[45]);
  let re;
  t[46] !== L || t[47] !== ne || t[48] !== D || t[49] !== O
    ? ((re = (0, $.jsx)(P, { id: D, label: O, description: L, control: ne })),
      (t[46] = L),
      (t[47] = ne),
      (t[48] = D),
      (t[49] = O),
      (t[50] = re))
    : (re = t[50]);
  let ie = re,
    U;
  return (
    t[51] !== s || t[52] !== a || t[53] !== n || t[54] !== i || t[55] !== ie
      ? ((U = i
          ? ie
          : (0, $.jsx)(Qt, {
              content: (0, $.jsx)(Pn, { hotkeyState: n, mode: `toggle` }),
              contentId: s,
              expanded: a,
              children: ie,
            })),
        (t[51] = s),
        (t[52] = a),
        (t[53] = n),
        (t[54] = i),
        (t[55] = ie),
        (t[56] = U))
      : (U = t[56]),
    U
  );
}
function Fn() {
  let e = (0, Z.c)(19),
    t = G(v),
    n = H(),
    { data: r } = K(It),
    [i, o] = (0, Q.useState)(null),
    [s, c] = Ce(),
    l;
  e[0] === s ? (l = e[1]) : ((l = s.get(`recording`)), (e[0] = s), (e[1] = l));
  let u = l,
    d;
  if (
    e[2] !== r?.items ||
    e[3] !== n ||
    e[4] !== i ||
    e[5] !== t ||
    e[6] !== s ||
    e[7] !== u ||
    e[8] !== c
  ) {
    let l =
        u == null ? r?.items.slice(0, Vn) : r?.items.filter((e) => e.id === u),
      f;
    e[10] !== n || e[11] !== t
      ? ((f = async (e, r) => {
          (o({ action: r, id: e }),
            await (async () => {
              try {
                r === `delete`
                  ? await Jt(t, e)
                  : r === `download`
                    ? await Ht(e)
                    : await Lt(t, e);
              } catch (e) {
                let i = e;
                (r === `transcribe` &&
                  t.get(pe).danger(Tt(n, `transcription`, i).message, {
                    errorAnalytics: {
                      toastId: `voiceSettings.handleRecordingAction.transcription`,
                    },
                  }),
                  Le.warning(`Failed to complete dictation history action`, {
                    safe: { action: r },
                    sensitive: { error: i },
                  }));
              }
            })().finally(() => {
              o(null);
            }));
        }),
        (e[10] = n),
        (e[11] = t),
        (e[12] = f))
      : (f = e[12]);
    let p = f,
      m;
    e[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, $.jsx)(M, {
          id: `settings.general.globalDictationHistory.emptyTitle`,
          defaultMessage: `Recent recordings`,
          description: `Heading for saved recent dictation recordings`,
        })),
        (e[13] = m))
      : (m = e[13]);
    let h;
    e[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((h = (0, $.jsx)(P, {
          label: m,
          description: (0, $.jsx)(M, {
            id: `settings.general.globalDictationHistory.recoveryDescription`,
            defaultMessage: `Your last {count} recordings are saved on this device`,
            description: `Description explaining how many recent dictation recordings are saved locally`,
            values: { count: Vn },
          }),
          control: null,
        })),
        (e[14] = h))
      : (h = e[14]);
    let g;
    (e[15] !== s || e[16] !== u || e[17] !== c
      ? ((g =
          u == null
            ? null
            : (0, $.jsx)(k, {
                color: `ghost`,
                size: `compact`,
                onClick: () => {
                  let e = new URLSearchParams(s);
                  (e.delete(`recording`), c(e));
                },
                children: (0, $.jsx)(M, {
                  id: `settings.voice.allRecordings`,
                  defaultMessage: `Show all recordings`,
                  description: `Returns from a recovered recording to the recent dictation recording list`,
                }),
              })),
        (e[15] = s),
        (e[16] = u),
        (e[17] = c),
        (e[18] = g))
      : (g = e[18]),
      (d = (0, $.jsxs)($.Fragment, {
        children: [
          h,
          g,
          l?.map((e) =>
            (0, $.jsx)(
              In,
              {
                selected: e.id === u,
                actionDisabled: i != null,
                isTranscribing: i?.id === e.id && i?.action === `transcribe`,
                item: e,
                timestamp: n.formatDate(e.createdAtMs, {
                  day: `numeric`,
                  hour: `numeric`,
                  minute: `2-digit`,
                  month: `short`,
                }),
                onDelete: () => {
                  p(e.id, `delete`);
                },
                onDownload: () => {
                  p(e.id, `download`);
                },
                onCopy: () => a(e.text),
                onTranscribe: () => {
                  p(e.id, `transcribe`);
                },
              },
              e.id,
            ),
          ),
        ],
      })),
      (e[2] = r?.items),
      (e[3] = n),
      (e[4] = i),
      (e[5] = t),
      (e[6] = s),
      (e[7] = u),
      (e[8] = c),
      (e[9] = d));
  } else d = e[9];
  return d;
}
function In(e) {
  let t = (0, Z.c)(59),
    {
      selected: n,
      actionDisabled: r,
      isTranscribing: a,
      item: o,
      onCopy: s,
      onDelete: c,
      onDownload: l,
      onTranscribe: u,
      timestamp: d,
    } = e,
    f = H(),
    p;
  t[0] === f
    ? (p = t[1])
    : ((p = f.formatMessage({
        id: `settings.general.globalDictationHistory.copy`,
        defaultMessage: `Copy dictation`,
        description: `Tooltip and aria label for copying a dictation transcript`,
      })),
      (t[0] = f),
      (t[1] = p));
  let m = p,
    h;
  t[2] === f
    ? (h = t[3])
    : ((h = f.formatMessage({
        id: `settings.general.globalDictationHistory.retryTranscription`,
        defaultMessage: `Retry transcription`,
        description: `Tooltip and aria label for retrying transcription of a saved dictation recording`,
      })),
      (t[2] = f),
      (t[3] = h));
  let g = h,
    _;
  t[4] === f
    ? (_ = t[5])
    : ((_ = f.formatMessage({
        id: `settings.general.globalDictationHistory.actions`,
        defaultMessage: `Recording actions`,
        description: `Accessible label for the menu containing saved recording actions`,
      })),
      (t[4] = f),
      (t[5] = _));
  let v = _,
    y = n
      ? `block font-normal whitespace-pre-wrap select-text`
      : `block truncate font-normal`,
    b;
  t[6] !== o.status || t[7] !== o.text
    ? ((b =
        o.text.length > 0
          ? o.text
          : (0, $.jsx)(M, {
              id: `settings.general.globalDictationHistory.audioOnly`,
              defaultMessage: `{status, select, recording {Recording in progress} cancelled {Recording cancelled} interrupted {Recording interrupted} other {Recording saved}}`,
              description: `Status shown for a saved dictation recording without a transcript`,
              values: { status: o.status },
            })),
      (t[6] = o.status),
      (t[7] = o.text),
      (t[8] = b))
    : (b = t[8]);
  let x;
  t[9] !== y || t[10] !== b
    ? ((x = (0, $.jsx)(`span`, { className: y, children: b })),
      (t[9] = y),
      (t[10] = b),
      (t[11] = x))
    : (x = t[11]);
  let S;
  t[12] === o.createdAtMs
    ? (S = t[13])
    : ((S = new Date(o.createdAtMs).toISOString()),
      (t[12] = o.createdAtMs),
      (t[13] = S));
  let C;
  t[14] !== S || t[15] !== d
    ? ((C = (0, $.jsx)(`time`, {
        dateTime: S,
        className: `tabular-nums`,
        children: d,
      })),
      (t[14] = S),
      (t[15] = d),
      (t[16] = C))
    : (C = t[16]);
  let w;
  t[17] !== r || t[18] !== m || t[19] !== o.text.length || t[20] !== s
    ? ((w =
        o.text.length === 0
          ? null
          : (0, $.jsx)(O, {
              ariaLabel: m,
              buttonText: m,
              iconOnly: !0,
              isDisabled: r,
              onCopy: s,
            })),
      (t[17] = r),
      (t[18] = m),
      (t[19] = o.text.length),
      (t[20] = s),
      (t[21] = w))
    : (w = t[21]);
  let T;
  t[22] !== r ||
  t[23] !== a ||
  t[24] !== o.sizeBytes ||
  t[25] !== o.status ||
  t[26] !== o.text.length ||
  t[27] !== u ||
  t[28] !== g
    ? ((T =
        o.text.length > 0 || o.sizeBytes === 0 || o.status === `recording`
          ? null
          : (0, $.jsx)(k, {
              "aria-label": g,
              color: `secondary`,
              disabled: r,
              loading: a,
              size: `compact`,
              onClick: u,
              children: (0, $.jsx)(M, {
                id: `settings.general.globalDictationHistory.retry`,
                defaultMessage: `Retry`,
                description: `Button that retries transcription of a saved dictation recording`,
              }),
            })),
      (t[22] = r),
      (t[23] = a),
      (t[24] = o.sizeBytes),
      (t[25] = o.status),
      (t[26] = o.text.length),
      (t[27] = u),
      (t[28] = g),
      (t[29] = T))
    : (T = t[29]);
  let E;
  t[30] !== r || t[31] !== o.sizeBytes || t[32] !== l || t[33] !== n
    ? ((E =
        n && o.sizeBytes > 0
          ? (0, $.jsx)(k, {
              color: `secondary`,
              size: `compact`,
              disabled: r,
              onClick: l,
              children: (0, $.jsx)(M, {
                id: `settings.voice.downloadRecovered`,
                defaultMessage: `Download audio`,
                description: `Downloads the specific recording opened from a dictation failure notice`,
              }),
            })
          : null),
      (t[30] = r),
      (t[31] = o.sizeBytes),
      (t[32] = l),
      (t[33] = n),
      (t[34] = E))
    : (E = t[34]);
  let D;
  t[35] !== r || t[36] !== v
    ? ((D = (0, $.jsx)(i, { disabled: r, label: v })),
      (t[35] = r),
      (t[36] = v),
      (t[37] = D))
    : (D = t[37]);
  let A;
  t[38] !== o.sizeBytes || t[39] !== l
    ? ((A =
        o.sizeBytes === 0
          ? null
          : (0, $.jsx)(W.Item, {
              leftIconAsset: Je,
              onSelect: l,
              children: (0, $.jsx)(M, {
                id: `settings.general.globalDictationHistory.download`,
                defaultMessage: `Download recording`,
                description: `Menu action that downloads a saved dictation recording`,
              }),
            })),
      (t[38] = o.sizeBytes),
      (t[39] = l),
      (t[40] = A))
    : (A = t[40]);
  let j = o.status === `recording`,
    N;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, $.jsx)(M, {
        id: `settings.general.globalDictationHistory.delete`,
        defaultMessage: `Delete recording`,
        description: `Menu action that deletes a saved dictation recording`,
      })),
      (t[41] = N))
    : (N = t[41]);
  let F;
  t[42] !== c || t[43] !== j
    ? ((F = (0, $.jsx)(W.Item, {
        leftIconAsset: $e,
        disabled: j,
        onSelect: c,
        children: N,
      })),
      (t[42] = c),
      (t[43] = j),
      (t[44] = F))
    : (F = t[44]);
  let I;
  t[45] !== r || t[46] !== D || t[47] !== A || t[48] !== F
    ? ((I = (0, $.jsxs)(He, {
        align: `end`,
        contentWidth: `menu`,
        disabled: r,
        triggerButton: D,
        children: [A, F],
      })),
      (t[45] = r),
      (t[46] = D),
      (t[47] = A),
      (t[48] = F),
      (t[49] = I))
    : (I = t[49]);
  let L;
  t[50] !== T || t[51] !== E || t[52] !== I || t[53] !== w
    ? ((L = (0, $.jsxs)($.Fragment, { children: [w, T, E, I] })),
      (t[50] = T),
      (t[51] = E),
      (t[52] = I),
      (t[53] = w),
      (t[54] = L))
    : (L = t[54]);
  let R;
  return (
    t[55] !== L || t[56] !== x || t[57] !== C
      ? ((R = (0, $.jsx)(P, {
          size: `compact`,
          label: x,
          description: C,
          control: L,
        })),
        (t[55] = L),
        (t[56] = x),
        (t[57] = C),
        (t[58] = R))
      : (R = t[58]),
    R
  );
}
var Z, Q, $, Ln, Rn, zn, Bn, Vn, Hn;
function Un() {
  return (Un = e(() => {
    ((Z = Ge()),
      Ze(),
      N(),
      ne(),
      re(),
      Ke(),
      Ae(),
      De(),
      qe(),
      (Q = be()),
      L(),
      de(),
      x(),
      z(),
      te(),
      We(),
      Ye(),
      Et(),
      Fe(),
      C(),
      _e(),
      xt(),
      ae(),
      ke(),
      mt(),
      zt(),
      R(),
      Ie(),
      ln(),
      pn(),
      Te(),
      E(),
      yn(),
      Vt(),
      Gt(),
      s(),
      Mt(),
      Ct(),
      _(),
      Zt(),
      ot(),
      h(),
      ue(),
      S(),
      se(),
      Nt(),
      ye(),
      y(),
      m(),
      ($ = Ee()),
      (Ln = ``),
      (Rn = [Ln]),
      (zn = [`Jane Doe`, `Acme Widget`, `checkout-form.tsx`, `useCartState`]),
      (Bn = [`microphone-input-devices`]),
      (Vn = 20),
      (Hn = d({
        holdToDictateHotkey: {
          id: `settings.general.globalDictationHotkey.label`,
          defaultMessage: `Dictation shortcut`,
          description: `Label for dictation shortcut setting`,
        },
        toggleDictationHotkey: {
          id: `settings.general.globalDictationToggleHotkey.label`,
          defaultMessage: `Single-tap shortcut`,
          description: `Label for single-tap dictation shortcut setting`,
        },
      })));
  }))();
}
Un();
export { bn as VoiceSettings };
//# sourceMappingURL=voice-settings-c6da7e813e0e.js.map
