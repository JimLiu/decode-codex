import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  BT as n,
  DG as r,
  Dtn as i,
  Ein as a,
  GJt as o,
  Gjt as s,
  Hcn as c,
  KJt as l,
  LE as u,
  ME as d,
  Mst as f,
  Nin as p,
  Nst as m,
  OG as h,
  Oin as g,
  Otn as _,
  PE as v,
  RE as y,
  RM as b,
  Rin as x,
  Stn as S,
  Ucn as C,
  Wjt as w,
  Y5t as T,
  cE as E,
  cfn as D,
  d6t as O,
  dYt as ee,
  eA as k,
  eln as A,
  f7t as j,
  i7t as te,
  lE as M,
  m7t as ne,
  sfn as N,
  uYt as P,
  vYt as F,
  xtn as I,
  y7t as L,
  zM as R,
  zT as z,
} from "./app-shared-122c56612a72.js";
import {
  H5 as re,
  I5 as ie,
  J5 as B,
  L5 as ae,
  QFt as oe,
  R5 as se,
  X5 as ce,
  ZFt as le,
  eyn as ue,
  tyn as de,
  z5 as fe,
} from "./app-initial-69cd8dbddec5.js";
import { Ls as pe, Rs as me, Vs as he } from "./app-primary-1a9a7a89414a.js";
import { o as ge, r as _e } from "./codex-micro-layout-b39ab82f7c44.js";
import {
  a as ve,
  c as ye,
  i as be,
  o as xe,
  r as Se,
  t as Ce,
} from "./codex-micro-onboarding-animation-1aa6e58a9110.js";
import {
  a as we,
  c as Te,
  d as Ee,
  f as De,
  i as Oe,
  l as ke,
  n as Ae,
  o as je,
  p as Me,
  r as Ne,
  s as Pe,
  t as Fe,
  u as Ie,
} from "./codex-micro-keyboard-surface-b02b4de98a0b.js";
function Le() {
  return (Le = e(() => {
    `` + new URL(`app-f483cb0295ed.png`, import.meta.url).href;
  }))();
}
function Re() {
  let e = (0, V.c)(36),
    t = n(),
    r = L(se),
    i = L(Ce) ?? Ve,
    a;
  e[0] === t
    ? (a = e[1])
    : ((a = t ? void 0 : { y: [0, -3, 0] }), (e[0] = t), (e[1] = a));
  let o;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { duration: 6, ease: [0.77, 0, 0.175, 1], repeat: 1 / 0 }),
      (e[2] = o))
    : (o = e[2]);
  let s;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, H.jsx)(Ae, {})), (e[3] = s))
    : (s = e[3]);
  let c;
  if (e[4] !== i.agentSlots || e[5] !== t) {
    let n;
    (e[7] === t
      ? (n = e[8])
      : ((n = (e) => {
          let { id: n, status: r } = e;
          return (0, H.jsx)(
            ze,
            { position: n + 1, shouldReduceMotion: t, status: r },
            n,
          );
        }),
        (e[7] = t),
        (e[8] = n)),
      (c = i.agentSlots.slice(0, 2).map(n)),
      (e[4] = i.agentSlots),
      (e[5] = t),
      (e[6] = c));
  } else c = e[6];
  let l;
  e[9] === r
    ? (l = e[10])
    : ((l = (0, H.jsx)(Fe, { className: `m-auto size-[92%]`, joystick: r })),
      (e[9] = r),
      (e[10] = l));
  let u;
  if (e[11] !== i.agentSlots || e[12] !== t) {
    let n;
    (e[14] === t
      ? (n = e[15])
      : ((n = (e) => {
          let { id: n, status: r } = e;
          return (0, H.jsx)(
            ze,
            { position: n + 1, shouldReduceMotion: t, status: r },
            n,
          );
        }),
        (e[14] = t),
        (e[15] = n)),
      (u = i.agentSlots.slice(2).map(n)),
      (e[11] = i.agentSlots),
      (e[12] = t),
      (e[13] = u));
  } else u = e[13];
  let d;
  if (e[16] !== i.actionKeycapIds || e[17] !== t) {
    let n;
    (e[19] === t
      ? (n = e[20])
      : ((n = (e, n) =>
          (0, H.jsx)(Be, { keycapId: e, shouldReduceMotion: t }, n)),
        (e[19] = t),
        (e[20] = n)),
      (d = i.actionKeycapIds.slice(0, 4).map(n)),
      (e[16] = i.actionKeycapIds),
      (e[17] = t),
      (e[18] = d));
  } else d = e[18];
  let f;
  e[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, H.jsx)(Ne, {})), (e[21] = f))
    : (f = e[21]);
  let p;
  if (e[22] !== i.actionKeycapIds || e[23] !== t) {
    let n;
    (e[25] === t
      ? (n = e[26])
      : ((n = (e, n) =>
          (0, H.jsx)(
            Be,
            {
              className: n === 0 ? `col-span-2` : void 0,
              keycapId: e,
              shouldReduceMotion: t,
            },
            n + 4,
          )),
        (e[25] = t),
        (e[26] = n)),
      (p = i.actionKeycapIds.slice(4).map(n)),
      (e[22] = i.actionKeycapIds),
      (e[23] = t),
      (e[24] = p));
  } else p = e[24];
  let m;
  e[27] !== c || e[28] !== l || e[29] !== u || e[30] !== d || e[31] !== p
    ? ((m = (0, H.jsxs)(Oe, {
        className: `max-w-[14rem] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.72),0_14px_32px_rgba(25,28,38,0.18)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),0_14px_34px_rgba(0,0,0,0.36)]`,
        children: [s, c, l, u, d, f, p],
      })),
      (e[27] = c),
      (e[28] = l),
      (e[29] = u),
      (e[30] = d),
      (e[31] = p),
      (e[32] = m))
    : (m = e[32]);
  let h;
  return (
    e[33] !== a || e[34] !== m
      ? ((h = (0, H.jsx)(S.div, {
          animate: a,
          className: `flex h-full items-center justify-center px-12 py-5`,
          transition: o,
          children: m,
        })),
        (e[33] = a),
        (e[34] = m),
        (e[35] = h))
      : (h = e[35]),
    h
  );
}
function ze(e) {
  let t = (0, V.c)(22),
    { position: n, shouldReduceMotion: r, status: a } = e,
    o = x(),
    s;
  t[0] !== o || t[1] !== n
    ? ((s = o.formatMessage(
        {
          id: `codexMicro.onboarding.animatedAgentKey`,
          defaultMessage: `Agent key {position} changing status color`,
          description: `Accessible label for an animated agent key in Codex Micro onboarding`,
        },
        { position: n },
      )),
      (t[0] = o),
      (t[1] = n),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { opacity: 1 }), (t[3] = c))
    : (c = t[3]);
  let l, u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { opacity: 0 }), (u = { opacity: 0 }), (t[4] = l), (t[5] = u))
    : ((l = t[4]), (u = t[5]));
  let d = r ? 0 : U,
    f;
  t[6] === d
    ? (f = t[7])
    : ((f = { duration: d, ease: `easeInOut` }), (t[6] = d), (t[7] = f));
  let p = n - 1,
    m = `onboarding-agent-${n}`,
    h;
  t[8] !== a || t[9] !== p || t[10] !== m
    ? ((h = { id: p, threadKey: m, title: null, status: a, selected: !0 }),
      (t[8] = a),
      (t[9] = p),
      (t[10] = m),
      (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] !== n || t[13] !== h
    ? ((g = (0, H.jsx)(je, {
        isPressed: !1,
        position: n,
        showTooltip: !1,
        slot: h,
      })),
      (t[12] = n),
      (t[13] = h),
      (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] !== a || t[16] !== g || t[17] !== f
    ? ((_ = (0, H.jsx)(i, {
        initial: !1,
        children: (0, H.jsx)(
          S.div,
          {
            animate: c,
            "aria-hidden": !0,
            className: `absolute inset-0`,
            exit: l,
            initial: u,
            transition: f,
            children: g,
          },
          a,
        ),
      })),
      (t[15] = a),
      (t[16] = g),
      (t[17] = f),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  return (
    t[19] !== s || t[20] !== _
      ? ((v = (0, H.jsx)(`div`, {
          "aria-label": s,
          className: `relative z-10 aspect-square w-full`,
          role: `img`,
          children: _,
        })),
        (t[19] = s),
        (t[20] = _),
        (t[21] = v))
      : (v = t[21]),
    v
  );
}
function Be(e) {
  let t = (0, V.c)(21),
    { className: n, keycapId: r, shouldReduceMotion: a } = e,
    o = x(),
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = o.formatMessage({
        id: `codexMicro.onboarding.animatedActionKey.generic`,
        defaultMessage: `Animated keyboard action key`,
        description: `Accessible label for a changing action key in keyboard onboarding`,
      })),
      (t[0] = o),
      (t[1] = s));
  let l;
  t[2] === n
    ? (l = t[3])
    : ((l = c(`overflow-hidden`, n)), (t[2] = n), (t[3] = l));
  let u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { opacity: 1 }), (t[4] = u))
    : (u = t[4]);
  let d, f;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { opacity: 0 }), (f = { opacity: 0 }), (t[5] = d), (t[6] = f))
    : ((d = t[5]), (f = t[6]));
  let p = a ? 0 : U,
    m;
  t[7] === p
    ? (m = t[8])
    : ((m = { duration: p, ease: `easeInOut` }), (t[7] = p), (t[8] = m));
  let h;
  t[9] === r ? (h = t[10]) : ((h = _e(r)), (t[9] = r), (t[10] = h));
  let g;
  t[11] === h
    ? (g = t[12])
    : ((g = (0, H.jsx)(ke, { keycap: h, className: `size-5` })),
      (t[11] = h),
      (t[12] = g));
  let _;
  t[13] !== r || t[14] !== m || t[15] !== g
    ? ((_ = (0, H.jsx)(Te, {
        className: `size-full overflow-hidden`,
        children: (0, H.jsx)(i, {
          initial: !1,
          children: (0, H.jsx)(
            S.div,
            {
              animate: u,
              "aria-hidden": !0,
              className: `absolute inset-0 flex flex-col items-center justify-center gap-0.5`,
              exit: d,
              initial: f,
              transition: m,
              children: g,
            },
            r,
          ),
        }),
      })),
      (t[13] = r),
      (t[14] = m),
      (t[15] = g),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  return (
    t[17] !== s || t[18] !== _ || t[19] !== l
      ? ((v = (0, H.jsx)(`div`, {
          "aria-label": s,
          className: l,
          role: `img`,
          children: _,
        })),
        (t[17] = s),
        (t[18] = _),
        (t[19] = l),
        (t[20] = v))
      : (v = t[20]),
    v
  );
}
var V, H, Ve, U;
function W() {
  return (W = e(() => {
    ((V = N()),
      C(),
      _(),
      I(),
      j(),
      g(),
      ge(),
      re(),
      z(),
      Pe(),
      we(),
      Ie(),
      be(),
      (H = A()),
      (Ve = Se(0)),
      (U = 0.96));
  }))();
}
function He(e) {
  let t = (0, G.c)(15),
    { appIconMedium: n, appName: r, permissionSettingsName: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a =
        n == null
          ? null
          : (0, K.jsx)(`img`, {
              alt: ``,
              "aria-hidden": !0,
              className: `size-12 object-contain`,
              src: n,
            })),
      (t[0] = n),
      (t[1] = a));
  let o;
  t[2] === a
    ? (o = t[3])
    : ((o = (0, K.jsx)(`div`, {
        className: `flex size-14 shrink-0 items-center justify-center`,
        children: a,
      })),
      (t[2] = a),
      (t[3] = o));
  let s;
  t[4] !== r || t[5] !== i
    ? ((s = (0, K.jsx)(`p`, {
        className: `text-sm text-codex-description`,
        children: (0, K.jsx)(p, {
          id: `permissions.revealApp`,
          defaultMessage: `If {appName} doesn't appear in {permissionSettingsName}, reveal it in Finder, then drag the app into the open System Settings panel`,
          values: { appName: r, permissionSettingsName: i },
          description: `Instructions for dragging the app from Finder into a macOS permission settings page when it is missing`,
        }),
      })),
      (t[4] = r),
      (t[5] = i),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] === r
    ? (c = t[8])
    : ((c = (0, K.jsx)(d, {
        color: `secondary`,
        onClick: Ue,
        children: (0, K.jsx)(p, {
          id: `permissions.showAppInFinder`,
          defaultMessage: `Show {appName} in Finder`,
          values: { appName: r },
          description: `Button that reveals the current app bundle in Finder`,
        }),
      })),
      (t[7] = r),
      (t[8] = c));
  let l;
  t[9] !== s || t[10] !== c
    ? ((l = (0, K.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col items-start gap-2`,
        children: [s, c],
      })),
      (t[9] = s),
      (t[10] = c),
      (t[11] = l))
    : (l = t[11]);
  let u;
  return (
    t[12] !== o || t[13] !== l
      ? ((u = (0, K.jsxs)(`div`, {
          className: `flex items-center gap-3 rounded-lg border border-default bg-primary-soft-alpha p-2.5 text-start`,
          children: [o, l],
        })),
        (t[12] = o),
        (t[13] = l),
        (t[14] = u))
      : (u = t[14]),
    u
  );
}
function Ue() {
  t.systemPermissions?.showPermissionSettingsAppInFinder().catch(We);
}
function We() {}
var G, K;
function Ge() {
  return (Ge = e(() => {
    ((G = N()), g(), v(), k(), (K = A()));
  }))();
}
function Ke(e) {
  let t = (0, Xe.c)(26),
    {
      appIconMedium: n,
      appName: r,
      inputMonitoringPermissionStatus: i,
      model: a,
      onOpenInputMonitoringSettings: o,
      step: s,
    } = e,
    c = x();
  if (s === `welcome`) {
    let e = i === `denied`,
      s;
    t[0] === a
      ? (s = t[1])
      : ((s = (0, q.jsx)(`p`, {
          className: `text-sm leading-5 text-secondary`,
          children:
            a === `creator-micro-v2`
              ? (0, q.jsx)(p, {
                  id: `creatorMicro.onboarding.body`,
                  defaultMessage: `Congrats on getting your hands on the original Creator Micro 2, the base platform on which the Codex Micro was built! Get ready to dial up the fun, efficiency, and tactility of your whole Codex experience!`,
                  description: `Welcome message shown when Creator Micro is detected for the first time`,
                })
              : (0, q.jsx)(p, {
                  id: `codexMicro.onboarding.body`,
                  defaultMessage: `Congrats on getting your hands on a <deviceName>kbd-1.0-codex-micro</deviceName>, a unique collaboration product between Codex & Work Louder. Get ready to dial up the fun, efficiency, and tactility on your whole Codex experience!`,
                  description: `Welcome message shown when Codex Micro is detected for the first time`,
                  values: { deviceName: Je },
                }),
        })),
        (t[0] = a),
        (t[1] = s));
    let l;
    t[2] !== n ||
    t[3] !== r ||
    t[4] !== i ||
    t[5] !== c ||
    t[6] !== a ||
    t[7] !== e ||
    t[8] !== o
      ? ((l = e
          ? (0, q.jsxs)(`div`, {
              className: `flex flex-col gap-3`,
              children: [
                (0, q.jsxs)(`div`, {
                  className: `flex flex-col gap-1 text-start`,
                  children: [
                    (0, q.jsx)(`span`, {
                      className: `text-sm font-medium text-default`,
                      children: (0, q.jsx)(p, {
                        id: `codexMicro.onboarding.inputMonitoring.title`,
                        defaultMessage: `Enable key presses`,
                        description: `Title for the Input Monitoring permission step in Codex Micro onboarding`,
                      }),
                    }),
                    (0, q.jsx)(`span`, {
                      className: `text-xs leading-4 text-secondary`,
                      children:
                        a === `creator-micro-v2`
                          ? (0, q.jsx)(p, {
                              id: `creatorMicro.onboarding.inputMonitoring.description`,
                              defaultMessage: `Creator Micro needs Input Monitoring permission to respond when you press a key on your keyboard`,
                              description: `Description of why Creator Micro needs Input Monitoring permission`,
                            })
                          : (0, q.jsx)(p, {
                              id: `codexMicro.onboarding.inputMonitoring.description`,
                              defaultMessage: `Codex Micro needs Input Monitoring permission to respond when you press a key on your keyboard`,
                              description: `Description of why Codex Micro needs Input Monitoring permission`,
                            }),
                    }),
                  ],
                }),
                (0, q.jsx)(He, {
                  appIconMedium:
                    n ??
                    `` + new URL(`app-f483cb0295ed.png`, import.meta.url).href,
                  appName: r,
                  permissionSettingsName: c.formatMessage({
                    id: `codexMicro.onboarding.inputMonitoring.settingsName`,
                    defaultMessage: `Input Monitoring`,
                    description: `Name of the macOS Input Monitoring permission settings page`,
                  }),
                }),
                (0, q.jsx)(d, {
                  className: `justify-center self-center`,
                  color: `secondary`,
                  onClick: o,
                  size: `large`,
                  children: (0, q.jsx)(p, {
                    id: `codexMicro.onboarding.openSettings`,
                    defaultMessage: `Open System Settings`,
                    description: `Button that opens macOS Input Monitoring settings from Codex Micro onboarding`,
                  }),
                }),
              ],
            })
          : i === `granted`
            ? (0, q.jsxs)(`div`, {
                className: `flex items-center justify-center gap-2 text-sm text-chart-green`,
                children: [
                  (0, q.jsx)(`span`, {
                    className: `flex size-5 items-center justify-center rounded-full bg-chart-green/10`,
                    children: (0, q.jsx)(u, { "aria-hidden": !1, asset: f }),
                  }),
                  (0, q.jsx)(p, {
                    id: `codexMicro.onboarding.inputMonitoring.granted`,
                    defaultMessage: `Input Monitoring is ready`,
                    description: `Confirmation that Codex Micro has Input Monitoring permission`,
                  }),
                ],
              })
            : null),
        (t[2] = n),
        (t[3] = r),
        (t[4] = i),
        (t[5] = c),
        (t[6] = a),
        (t[7] = e),
        (t[8] = o),
        (t[9] = l))
      : (l = t[9]);
    let m;
    return (
      t[10] !== s || t[11] !== l
        ? ((m = (0, q.jsxs)(`div`, {
            className: `flex w-full flex-col gap-4`,
            children: [s, l],
          })),
          (t[10] = s),
          (t[11] = l),
          (t[12] = m))
        : (m = t[12]),
      m
    );
  }
  if (s === `agent-keys`) {
    let e;
    t[13] === a
      ? (e = t[14])
      : ((e = (0, q.jsx)(`p`, {
          className: `text-sm leading-5 text-secondary`,
          children:
            a === `creator-micro-v2`
              ? (0, q.jsx)(p, {
                  id: `creatorMicro.onboarding.agentKeys.body`,
                  defaultMessage: `The frosted Agent Keys give you a live status of your Codex agents. Single-tap a key to focus it in the background, or double-tap to bring your ChatGPT window front and center.`,
                  description: `Explanation of Creator Micro agent key behavior`,
                })
              : (0, q.jsx)(p, {
                  id: `codexMicro.onboarding.agentKeys.body`,
                  defaultMessage: `The 6 frosted Agent Keys give you a live status of your Codex threads/agents. Single-tap a key to focus it in the background, or double-tap to bring your Codex window front and center.`,
                  description: `Explanation that the six physical Codex Micro Agent Keys show status for Codex task conversations and agents, and how single- and double-tapping a key focuses that task`,
                }),
        })),
        (t[13] = a),
        (t[14] = e));
    let n;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, q.jsx)(`p`, {
          className: `mb-2 text-xs font-medium text-default`,
          children: (0, q.jsx)(p, {
            id: `codexMicro.onboarding.agentKeys.legend.title`,
            defaultMessage: `Legend`,
            description: `Title for the Codex Micro agent key status legend`,
          }),
        })),
        (t[15] = n))
      : (n = t[15]);
    let r;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, q.jsxs)(`div`, {
          className: `rounded-xl border border-default bg-primary-soft-alpha px-4 py-3`,
          children: [
            n,
            (0, q.jsx)(`div`, {
              className: `grid grid-cols-2 gap-x-5 gap-y-2`,
              children: Y.map(qe),
            }),
          ],
        })),
        (t[16] = r))
      : (r = t[16]);
    let i;
    return (
      t[17] === e
        ? (i = t[18])
        : ((i = (0, q.jsxs)(`div`, {
            className: `flex w-full flex-col gap-4 text-start`,
            children: [e, r],
          })),
          (t[17] = e),
          (t[18] = i)),
      i
    );
  }
  let l;
  t[19] === a
    ? (l = t[20])
    : ((l = (0, q.jsx)(`p`, {
        className: `text-sm leading-5 text-secondary`,
        children:
          a === `creator-micro-v2`
            ? (0, q.jsx)(p, {
                id: `creatorMicro.onboarding.commandKeys.body`,
                defaultMessage: `The Command Keys put your most-used Codex actions right at your fingertips. You can easily customize what your keys, dial, and joystick does by long-pressing the dial to open the configuration page.`,
                description: `Explanation of Creator Micro command key customization`,
              })
            : (0, q.jsx)(p, {
                id: `codexMicro.onboarding.commandKeys.body`,
                defaultMessage: `The Command Keys put your most-used Codex actions right at your fingertips. You can easily customize what your keys, dial, and joystick do by long-pressing the dial to open the configuration page.`,
                description: `Explanation of Codex Micro command key customization`,
              }),
      })),
      (t[19] = a),
      (t[20] = l));
  let m;
  t[21] === a
    ? (m = t[22])
    : ((m = (0, q.jsx)(`p`, {
        className: `text-xs leading-5 text-tertiary`,
        children: (0, q.jsx)(`em`, {
          children:
            a === `creator-micro-v2`
              ? (0, q.jsx)(p, {
                  id: `creatorMicro.onboarding.commandKeys.input`,
                  defaultMessage: `ps. Get more from your Creator Micro with <input>Input</input>, Work Louder’s dedicated configurator for customizing controls across all your creative apps`,
                  description: `Link to Work Louder Input from Creator Micro onboarding`,
                  values: { input: Ye },
                })
              : (0, q.jsx)(p, {
                  id: `codexMicro.onboarding.commandKeys.input`,
                  defaultMessage: `ps. Get more from your Codex Micro with <input>Input</input>, Work Louder’s dedicated configurator for customizing controls across all your creative apps`,
                  description: `Link to Work Louder Input from Codex Micro onboarding`,
                  values: { input: Ye },
                }),
        }),
      })),
      (t[21] = a),
      (t[22] = m));
  let h;
  return (
    t[23] !== l || t[24] !== m
      ? ((h = (0, q.jsxs)(`div`, {
          className: `flex w-full flex-col gap-4 text-start`,
          children: [l, m],
        })),
        (t[23] = l),
        (t[24] = m),
        (t[25] = h))
      : (h = t[25]),
    h
  );
}
function qe(e) {
  let { message: t, status: n } = e,
    r = O(n);
  return (0, q.jsxs)(
    `div`,
    {
      className: `flex min-w-0 items-center gap-2 text-xs text-secondary`,
      children: [
        (0, q.jsx)(`span`, {
          "aria-hidden": !0,
          className: c(
            `size-2.5 shrink-0 rounded-full border`,
            n === `off`
              ? `border-text-tertiary bg-transparent`
              : `border-black/10 dark:border-white/15`,
          ),
          style:
            n === `off`
              ? void 0
              : { backgroundColor: `#${r.toString(16).padStart(6, `0`)}` },
        }),
        (0, q.jsx)(`span`, { children: (0, q.jsx)(p, { ...t }) }),
      ],
    },
    n,
  );
}
function Je(e) {
  return (0, q.jsx)(
    `span`,
    { className: `font-mono text-default`, children: e },
    `device-name`,
  );
}
function Ye(e) {
  return (0, q.jsx)(
    `a`,
    {
      className: `cursor-interaction font-medium text-info underline underline-offset-2`,
      href: J,
      onClick: (e) => {
        de({
          event: e,
          href: J,
          initiator: `open_in_browser_bridge`,
          openTarget: `external-browser`,
        });
      },
      rel: `noreferrer`,
      target: `_blank`,
      children: e,
    },
    `input-link`,
  );
}
var Xe, q, J, Y;
function Ze() {
  return (Ze = e(() => {
    ((Xe = N()),
      m(),
      C(),
      F(),
      g(),
      Le(),
      v(),
      ue(),
      y(),
      Ge(),
      (q = A()),
      (J = `https://worklouder.cc/micro-setup`),
      (Y = [
        {
          message: a({
            id: `codexMicro.onboarding.agentKeys.legend.idle`,
            defaultMessage: `White – Idle`,
            description: `Legend entry for an idle Codex Micro agent key`,
          }),
          status: `idle`,
        },
        {
          message: a({
            id: `codexMicro.onboarding.agentKeys.legend.thinking`,
            defaultMessage: `Blue – Thinking`,
            description: `Legend entry for a thinking Codex Micro agent key`,
          }),
          status: `working`,
        },
        {
          message: a({
            id: `codexMicro.onboarding.agentKeys.legend.complete`,
            defaultMessage: `Green – Complete`,
            description: `Legend entry for a completed Codex Micro agent key`,
          }),
          status: `unread`,
        },
        {
          message: a({
            id: `codexMicro.onboarding.agentKeys.legend.requiresInput`,
            defaultMessage: `Amber – Requires input`,
            description: `Legend entry for a Codex Micro agent key requiring input`,
          }),
          status: `awaiting-approval`,
        },
        {
          message: a({
            id: `codexMicro.onboarding.agentKeys.legend.error`,
            defaultMessage: `Red – Error`,
            description: `Legend entry for a Codex Micro agent key with an error`,
          }),
          status: `error`,
        },
        {
          message: a({
            id: `codexMicro.onboarding.agentKeys.legend.unassigned`,
            defaultMessage: `Off – No Assigned Agent`,
            description: `Legend entry for an unassigned Codex Micro agent key`,
          }),
          status: `off`,
        },
      ]));
  }))();
}
function Qe(e) {
  let t = (0, $e.c)(39),
    {
      appIconMedium: n,
      appName: r,
      inputMonitoringPermissionStatus: i,
      model: a,
      onComplete: o,
      onCompleteAndOpenSettings: s,
      onLifecycleStep: c,
      onOpenInputMonitoringSettings: l,
    } = e,
    [u, d] = (0, et.useState)(`welcome`),
    f;
  t[0] !== o || t[1] !== c || t[2] !== u
    ? ((f = () => {
        u === `welcome`
          ? (c(`screen-continued`, u),
            d(`agent-keys`),
            c(`screen-shown`, `agent-keys`))
          : u === `agent-keys`
            ? (c(`screen-continued`, u),
              d(`command-keys`),
              c(`screen-shown`, `command-keys`))
            : (c(`flow-completed`, u), o());
      }),
      (t[0] = o),
      (t[1] = c),
      (t[2] = u),
      (t[3] = f))
    : (f = t[3]);
  let m = f,
    h;
  t[4] !== c || t[5] !== l || t[6] !== u
    ? ((h = () => {
        (c(`input-monitoring-settings-opened`, u), l());
      }),
      (t[4] = c),
      (t[5] = l),
      (t[6] = u),
      (t[7] = h))
    : (h = t[7]);
  let g;
  t[8] !== n ||
  t[9] !== r ||
  t[10] !== i ||
  t[11] !== a ||
  t[12] !== u ||
  t[13] !== h
    ? ((g = (0, X.jsx)(Ke, {
        appIconMedium: n,
        appName: r,
        inputMonitoringPermissionStatus: i,
        model: a,
        onOpenInputMonitoringSettings: h,
        step: u,
      })),
      (t[8] = n),
      (t[9] = r),
      (t[10] = i),
      (t[11] = a),
      (t[12] = u),
      (t[13] = h),
      (t[14] = g))
    : (g = t[14]);
  let _;
  t[15] === u
    ? (_ = t[16])
    : ((_ =
        u === `welcome`
          ? (0, X.jsx)(p, {
              id: `codexMicro.onboarding.skip`,
              defaultMessage: `Skip`,
              description: `Button that skips the Codex Micro feature tour`,
            })
          : u === `command-keys`
            ? (0, X.jsx)(p, {
                id: `codexMicro.onboarding.settings`,
                defaultMessage: `Settings`,
                description: `Button that opens Codex Micro settings from the feature tour`,
              })
            : void 0),
      (t[15] = u),
      (t[16] = _));
  let v;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, X.jsx)(Re, {})), (t[17] = v))
    : (v = t[17]);
  let y;
  t[18] !== o || t[19] !== c || t[20] !== u
    ? ((y = () => {
        (c(`flow-dismissed`, u), o());
      }),
      (t[18] = o),
      (t[19] = c),
      (t[20] = u),
      (t[21] = y))
    : (y = t[21]);
  let b;
  t[22] !== s || t[23] !== c || t[24] !== u
    ? ((b =
        u === `command-keys`
          ? () => {
              (c(`flow-completed`, u), c(`settings-opened`, u), s());
            }
          : void 0),
      (t[22] = s),
      (t[23] = c),
      (t[24] = u),
      (t[25] = b))
    : (b = t[25]);
  let x;
  t[26] === u
    ? (x = t[27])
    : ((x =
        u === `welcome`
          ? (0, X.jsx)(p, {
              id: `codexMicro.onboarding.takeTour`,
              defaultMessage: `Take 2-step tour`,
              description: `Button that starts the Codex Micro feature tour`,
            })
          : u === `agent-keys`
            ? (0, X.jsx)(p, {
                id: `codexMicro.onboarding.lastStep`,
                defaultMessage: `Last step`,
                description: `Button that advances to the final Codex Micro feature tour step`,
              })
            : (0, X.jsx)(p, {
                id: `codexMicro.onboarding.build`,
                defaultMessage: `Let’s build!`,
                description: `Button that completes the Codex Micro feature tour`,
              })),
      (t[26] = u),
      (t[27] = x));
  let S;
  t[28] !== a || t[29] !== u
    ? ((S =
        u === `welcome`
          ? a === `creator-micro-v2`
            ? (0, X.jsx)(p, {
                id: `creatorMicro.onboarding.title`,
                defaultMessage: `Welcome to Creator Micro`,
                description: `Title shown when Creator Micro is detected for the first time`,
              })
            : (0, X.jsx)(p, {
                id: `codexMicro.onboarding.title`,
                defaultMessage: `Welcome to Codex Micro`,
                description: `Title shown when Codex Micro is detected for the first time`,
              })
          : u === `agent-keys`
            ? (0, X.jsx)(p, {
                id: `codexMicro.onboarding.agentKeys.title`,
                defaultMessage: `The Agent Keys`,
                description: `Title for the tour step explaining the six physical Agent Keys on the Codex Micro hardware keypad`,
              })
            : (0, X.jsx)(p, {
                id: `codexMicro.onboarding.commandKeys.title`,
                defaultMessage: `The Command Keys`,
                description: `Title for the Codex Micro command key tour step`,
              })),
      (t[28] = a),
      (t[29] = u),
      (t[30] = S))
    : (S = t[30]);
  let C;
  return (
    t[31] !== m ||
    t[32] !== g ||
    t[33] !== _ ||
    t[34] !== y ||
    t[35] !== b ||
    t[36] !== x ||
    t[37] !== S
      ? ((C = (0, X.jsx)(le, {
          body: g,
          closeButtonClassName: `dark:text-white`,
          closeButtonTone: `dark`,
          dismissLabel: _,
          media: v,
          mediaClassName: `h-[266px] bg-surface-secondary dark:bg-primary-soft-alpha`,
          onDismiss: y,
          onSecondaryAction: b,
          onPrimaryAction: m,
          primaryActionLabel: x,
          title: S,
        })),
        (t[31] = m),
        (t[32] = g),
        (t[33] = _),
        (t[34] = y),
        (t[35] = b),
        (t[36] = x),
        (t[37] = S),
        (t[38] = C))
      : (C = t[38]),
    C
  );
}
var $e, et, X;
function tt() {
  return (tt = e(() => {
    (($e = N()), (et = D()), g(), oe(), W(), Ze(), (X = A()));
  }))();
}
function nt(e) {
  let n = (0, Z.c)(2),
    { dismissAnnouncement: r } = e,
    i = t.codexMicro;
  if (i == null) return null;
  let a;
  return (
    n[0] === r
      ? (a = n[1])
      : ((a = (0, $.jsx)(rt, { codexMicro: i, dismissAnnouncement: r })),
        (n[0] = r),
        (n[1] = a)),
    a
  );
}
function rt(e) {
  let t = (0, Z.c)(33),
    { codexMicro: r, dismissAnnouncement: i } = e,
    a = ne(o),
    s = n(),
    c = te(),
    { data: l } = L(b),
    { status: u } = L(ie),
    d = L(ae),
    f = L(B),
    p = L(pe),
    { platform: m } = h(),
    g = L(fe),
    _;
  t[0] !== u || t[1] !== f || t[2] !== p || t[3] !== g
    ? ((_ =
        he({ deviceStatus: u, hasEverBeenDetected: f, onboardingState: p }) &&
        g === !0),
      (t[0] = u),
      (t[1] = f),
      (t[2] = p),
      (t[3] = g),
      (t[4] = _))
    : (_ = t[4]);
  let v = _,
    y = v && m === `macOS`,
    x;
  t[5] === r
    ? (x = t[6])
    : ((x = () => r.getInputMonitoringPermissionStatus()),
      (t[5] = r),
      (t[6] = x));
  let S;
  t[7] !== y || t[8] !== x
    ? ((S = {
        enabled: y,
        queryFn: x,
        queryKey: Ee,
        refetchInterval: De,
        refetchIntervalInBackground: !0,
        refetchOnMount: `always`,
        staleTime: w.FIVE_SECONDS,
      }),
      (t[7] = y),
      (t[8] = x),
      (t[9] = S))
    : (S = t[9]);
  let C = ee(S),
    T = v && (m !== `macOS` || !C.isPending),
    E,
    D;
  if (
    (t[10] !== T || t[11] !== a || t[12] !== s
      ? ((E = () => {
          if (T) return ve(a, s);
        }),
        (D = [T, a, s]),
        (t[10] = T),
        (t[11] = a),
        (t[12] = s),
        (t[13] = E),
        (t[14] = D))
      : ((E = t[13]), (D = t[14])),
    (0, Q.useEffect)(E, D),
    !T)
  )
    return null;
  let O;
  t[15] !== i || t[16] !== a
    ? ((O = () => {
        (a.set(pe, `complete`), a.set(B, !0), i());
      }),
      (t[15] = i),
      (t[16] = a),
      (t[17] = O))
    : (O = t[17]);
  let k = O,
    A;
  t[18] !== k || t[19] !== c
    ? ((A = () => {
        (k(), c(`/settings/codex-micro`));
      }),
      (t[18] = k),
      (t[19] = c),
      (t[20] = A))
    : (A = t[20]);
  let j = A,
    M = m === `macOS` ? (C.data ?? `unavailable`) : `unavailable`,
    N = l?.appIconMedium ?? null,
    P = l?.appName ?? `ChatGPT`,
    F = m === `macOS` ? M : `not-applicable`,
    I = d ?? `codex-micro`,
    R;
  t[21] === r
    ? (R = t[22])
    : ((R = () => {
        r.openInputMonitoringSettings();
      }),
      (t[21] = r),
      (t[22] = R));
  let z;
  return (
    t[23] !== r ||
    t[24] !== k ||
    t[25] !== j ||
    t[26] !== M ||
    t[27] !== P ||
    t[28] !== F ||
    t[29] !== I ||
    t[30] !== R ||
    t[31] !== N
      ? ((z = (0, $.jsx)(it, {
          appIconMedium: N,
          appName: P,
          codexMicro: r,
          inputMonitoringAnalyticsState: F,
          inputMonitoringPermissionStatus: M,
          model: I,
          onComplete: k,
          onCompleteAndOpenSettings: j,
          onOpenInputMonitoringSettings: R,
        })),
        (t[23] = r),
        (t[24] = k),
        (t[25] = j),
        (t[26] = M),
        (t[27] = P),
        (t[28] = F),
        (t[29] = I),
        (t[30] = R),
        (t[31] = N),
        (t[32] = z))
      : (z = t[32]),
    z
  );
}
function it(e) {
  let t = (0, Z.c)(24),
    {
      appIconMedium: n,
      appName: r,
      codexMicro: i,
      inputMonitoringAnalyticsState: a,
      inputMonitoringPermissionStatus: s,
      model: c,
      onComplete: l,
      onCompleteAndOpenSettings: u,
      onOpenInputMonitoringSettings: d,
    } = e,
    f = ne(o),
    [p] = (0, Q.useState)(ot),
    [m] = (0, Q.useState)(a),
    [h] = (0, Q.useState)(c),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = Promise.resolve()), (t[0] = g))
    : (g = t[0]);
  let _ = (0, Q.useRef)(g),
    v;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = new Set()), (t[1] = v))
    : (v = t[1]);
  let y = (0, Q.useRef)(v),
    b = (0, Q.useRef)(a),
    x;
  t[2] !== i || t[3] !== p || t[4] !== a || t[5] !== f
    ? ((x = (e, t, n) => {
        let r = n === void 0 ? a : n;
        _.current = _.current
          .then(async () => {
            (await i.ownsPrimaryWindow()) &&
              ((e === `screen-shown` && y.current.has(t)) ||
                (e !== `screen-shown` &&
                  !y.current.has(t) &&
                  (y.current.add(t),
                  ye(f, {
                    flowId: p,
                    inputMonitoringPermissionState: r,
                    screen: t,
                    step: `screen-shown`,
                  })),
                y.current.add(t),
                ye(f, {
                  flowId: p,
                  inputMonitoringPermissionState: r,
                  screen: t,
                  step: e,
                })));
          })
          .catch(at);
      }),
      (t[2] = i),
      (t[3] = p),
      (t[4] = a),
      (t[5] = f),
      (t[6] = x))
    : (x = t[6]);
  let S = M(x),
    C,
    w;
  (t[7] !== m || t[8] !== S
    ? ((C = () => {
        S(`screen-shown`, `welcome`, m);
      }),
      (w = [m, S]),
      (t[7] = m),
      (t[8] = S),
      (t[9] = C),
      (t[10] = w))
    : ((C = t[9]), (w = t[10])),
    (0, Q.useEffect)(C, w));
  let T, E;
  (t[11] !== a || t[12] !== S
    ? ((T = () => {
        let e = b.current;
        ((b.current = a),
          e !== `granted` &&
            a === `granted` &&
            S(`input-monitoring-permission-granted`, `welcome`, a));
      }),
      (E = [a, S]),
      (t[11] = a),
      (t[12] = S),
      (t[13] = T),
      (t[14] = E))
    : ((T = t[13]), (E = t[14])),
    (0, Q.useEffect)(T, E));
  let D;
  return (
    t[15] !== n ||
    t[16] !== r ||
    t[17] !== s ||
    t[18] !== S ||
    t[19] !== l ||
    t[20] !== u ||
    t[21] !== d ||
    t[22] !== h
      ? ((D = (0, $.jsx)(Qe, {
          appIconMedium: n,
          appName: r,
          inputMonitoringPermissionStatus: s,
          model: h,
          onComplete: l,
          onCompleteAndOpenSettings: u,
          onLifecycleStep: S,
          onOpenInputMonitoringSettings: d,
        })),
        (t[15] = n),
        (t[16] = r),
        (t[17] = s),
        (t[18] = S),
        (t[19] = l),
        (t[20] = u),
        (t[21] = d),
        (t[22] = h),
        (t[23] = D))
      : (D = t[23]),
    D
  );
}
function at() {}
function ot() {
  return crypto.randomUUID();
}
var Z, Q, $;
function st() {
  return (st = e(() => {
    ((Z = N()),
      P(),
      j(),
      (Q = D()),
      T(),
      re(),
      r(),
      z(),
      R(),
      k(),
      l(),
      s(),
      E(),
      xe(),
      ce(),
      Me(),
      be(),
      tt(),
      me(),
      ($ = A()));
  }))();
}
st();
export { nt as CodexMicroOnboardingHost };
//# sourceMappingURL=codex-micro-onboarding-host-adbd4c36b529.js.map
