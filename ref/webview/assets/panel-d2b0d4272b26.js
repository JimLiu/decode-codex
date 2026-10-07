import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  GJt as r,
  Hcn as i,
  Jbt as a,
  KJt as o,
  Kbt as s,
  LE as c,
  Lun as l,
  ME as u,
  Nin as d,
  Oin as f,
  P7t as p,
  PE as m,
  QT as h,
  RE as g,
  Rin as _,
  UPt as v,
  Ucn as y,
  Uv as b,
  Wv as x,
  XT as S,
  YPt as C,
  _7t as w,
  axt as T,
  cfn as E,
  cl as ee,
  dxt as D,
  eA as O,
  eln as k,
  f7t as A,
  m7t as j,
  sfn as M,
  sl as te,
  uxt as ne,
} from "./app-shared-122c56612a72.js";
import {
  AU as re,
  CU as ie,
  D2 as ae,
  DU as oe,
  Dhn as se,
  Ehn as N,
  Gjn as ce,
  O2 as le,
  SU as ue,
  TU as de,
  _4 as fe,
  bU as pe,
  eMn as me,
  g4 as he,
  jU as P,
  xU as F,
  yU as I,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as L,
  n as ge,
  r as _e,
  t as R,
} from "./realtime-voice-codex-status-2385f3db873d.js";
function ve(e) {
  let t = (0, z.c)(17),
    { onDismiss: n, onRetry: r, onOpenSettings: i } = e,
    a,
    o;
  t[0] === i
    ? ((a = t[1]), (o = t[2]))
    : ((a = (0, B.jsx)(`p`, {
        className: `text-sm text-secondary`,
        children:
          i == null
            ? (0, B.jsx)(d, {
                id: `orbit.voiceCall.microphonePermissionManual`,
                defaultMessage: `Allow microphone access in your browser or system settings, then try again`,
                description: `Recovery instructions when the app cannot open microphone permission settings directly`,
              })
            : (0, B.jsx)(d, {
                id: `orbit.voiceCall.microphonePermissionSettings`,
                defaultMessage: `Allow microphone access in system settings, then try again`,
                description: `Recovery instructions after microphone permission blocks a dot voice call`,
              }),
      })),
      (o =
        i != null &&
        (0, B.jsx)(u, {
          color: `primary`,
          size: `dialog`,
          radius: `full`,
          onClick: i,
          children: (0, B.jsx)(d, {
            id: `realtimeVoice.launch.openMicrophoneSettings`,
            defaultMessage: `Open system settings`,
            description: `Button that opens the operating-system microphone privacy settings after microphone permission blocks realtime voice chat`,
          }),
        })),
      (t[0] = i),
      (t[1] = a),
      (t[2] = o));
  let s = r == null,
    c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, B.jsx)(d, {
        id: `realtimeVoice.launch.retry`,
        defaultMessage: `Try again`,
        description: `Button that retries a failed realtime voice launch`,
      })),
      (t[3] = c))
    : (c = t[3]);
  let l;
  t[4] !== r || t[5] !== s
    ? ((l = (0, B.jsx)(u, {
        className: `flex-1 justify-center`,
        color: `secondary`,
        size: `dialog`,
        radius: `full`,
        disabled: s,
        onClick: r,
        children: c,
      })),
      (t[4] = r),
      (t[5] = s),
      (t[6] = l))
    : (l = t[6]);
  let f;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, B.jsx)(d, {
        id: `orbit.voiceCall.dismissPermissionError`,
        defaultMessage: `Dismiss`,
        description: `Dismiss the microphone permission error in the dot call card`,
      })),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] === n
    ? (p = t[9])
    : ((p = (0, B.jsx)(u, {
        className: `flex-1 justify-center`,
        color: `secondary`,
        size: `dialog`,
        radius: `full`,
        onClick: n,
        children: f,
      })),
      (t[8] = n),
      (t[9] = p));
  let m;
  t[10] !== l || t[11] !== p
    ? ((m = (0, B.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [l, p],
      })),
      (t[10] = l),
      (t[11] = p),
      (t[12] = m))
    : (m = t[12]);
  let h;
  return (
    t[13] !== a || t[14] !== o || t[15] !== m
      ? ((h = (0, B.jsxs)(B.Fragment, { children: [a, o, m] })),
        (t[13] = a),
        (t[14] = o),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = M()), f(), m(), (B = k()));
  }))();
}
var H, U;
function W() {
  return (W = e(() => {
    (E(),
      (H = k()),
      (U = (e) =>
        (0, H.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, H.jsx)(`path`, {
            d: `M19.5272 12.0709C19.5298 13.3002 18.5344 14.2954 17.3051 14.293L14.2053 14.2868C13.4087 14.2852 12.7625 13.6388 12.7607 12.8422L12.7586 12.1427C12.7581 11.87 12.7052 11.6782 12.6274 11.5378C12.5511 11.4 12.4302 11.2734 12.2345 11.1615C11.8162 10.9223 11.0991 10.7737 9.9744 10.7713C8.84935 10.769 8.13426 10.9152 7.71843 11.1518C7.52421 11.2623 7.40538 11.3873 7.33035 11.5233C7.25387 11.6621 7.20134 11.8526 7.20191 12.1255L7.2026 12.825C7.20417 13.6237 6.55743 14.2704 5.75869 14.2689L2.65888 14.2627C1.43165 14.2601 0.435172 13.2636 0.432602 12.0364V11.8541C0.428139 9.72327 1.62194 8.2775 3.40052 7.40704C5.1401 6.5557 7.4791 6.22313 9.97095 6.2283C12.6502 6.23399 14.9964 6.57466 16.6967 7.43811C17.5564 7.87473 18.2701 8.45489 18.7677 9.20933C19.2676 9.96753 19.5244 10.8636 19.5266 11.8879L19.5272 12.0709Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function ye(e) {
  let t = (0, G.c)(12),
    { locator: n } = e,
    r = _(),
    i = w(J, n),
    a = i?.type === `tool` && i.tool.type === `mcp`,
    o;
  t[0] === a ? (o = t[1]) : ((o = { enabled: a }), (t[0] = a), (t[1] = o));
  let { data: s } = w(ce, n.hostId, o);
  if (i == null) {
    let e;
    return (
      t[2] === n
        ? (e = t[3])
        : ((e = (0, q.jsx)(I, { locator: n })), (t[2] = n), (t[3] = e)),
      e
    );
  }
  let c;
  t[4] !== i || t[5] !== r || t[6] !== s
    ? ((c = _e({ intl: r, resolvedApps: s, status: i })),
      (t[4] = i),
      (t[5] = r),
      (t[6] = s),
      (t[7] = c))
    : (c = t[7]);
  let l = c,
    u;
  t[8] === l?.label
    ? (u = t[9])
    : ((u =
        l?.label ??
        (0, q.jsx)(d, {
          id: `restricted.orbit.voiceCall.thinking`,
          defaultMessage: `Thinking`,
          description: `Status while the dot brain is working during a voice call`,
        })),
      (t[8] = l?.label),
      (t[9] = u));
  let f;
  return (
    t[10] === u
      ? (f = t[11])
      : ((f = (0, q.jsx)(`span`, { role: `status`, children: u })),
        (t[10] = u),
        (t[11] = f)),
    f
  );
}
var G, K, q, J;
function Y() {
  return (Y = e(() => {
    ((G = M()),
      (K = t(l(), 1)),
      A(),
      f(),
      s(),
      me(),
      ge(),
      L(),
      o(),
      pe(),
      (q = k()),
      (J = p(
        r,
        (e, { get: t }) => {
          let n = t(T, { hostId: e.hostId, threadId: e.conversationId })?.at(
            -1,
          );
          if (n == null || t(D, n) !== `inProgress`) return null;
          let r = t(ne, n);
          if (r == null)
            return { type: `thinking`, reasoningSummaryLine: null };
          let i = r.flatMap((e) => {
            let r = t(a, { ...n, itemId: e });
            return r == null ? [] : [r];
          });
          return R(
            { status: `inProgress`, items: i },
            { hideWhileResponding: !1 },
          );
        },
        { isEqual: K.default },
      )));
  }))();
}
function be(e) {
  let t = (0, X.c)(24),
    { locator: i } = e,
    a = j(r),
    o = _(),
    s = w(oe, i),
    c = w(re, i),
    l = w(F, i),
    u = n.systemPermissions,
    [d, f] = (0, Z.useOptimistic)(s?.microphoneMuted ?? !1),
    p = w(se, i.conversationId),
    m = w(he, i.conversationId),
    h;
  t[0] !== o || t[1] !== i || t[2] !== a
    ? ((h = async (e) => {
        try {
          (e.type === `set-microphone-muted` && f(e.muted), await ue(a, i, e));
        } catch {
          a.get(C).danger(
            o.formatMessage({
              id: `restricted.orbit.voiceCall.controlFailed`,
              defaultMessage: `Couldn’t update the call. Please try again`,
              description: `Error when a dot call control fails`,
            }),
            {
              errorAnalytics: {
                toastId: `restricted.orbit.voiceCall.controlFailed`,
              },
            },
          );
        }
      }),
      (t[0] = o),
      (t[1] = i),
      (t[2] = a),
      (t[3] = h))
    : (h = t[3]);
  let g = h,
    v = m?.avatar ?? null,
    y;
  t[4] !== i.conversationId || t[5] !== v
    ? ((y = (0, Q.jsx)(ae, {
        className: `size-8`,
        avatar: v,
        identity: i.conversationId,
      })),
      (t[4] = i.conversationId),
      (t[5] = v),
      (t[6] = y))
    : (y = t[6]);
  let b;
  t[7] !== l || t[8] !== i || t[9] !== c || t[10] !== a
    ? ((b = c
        ? {
            onDismiss: () => ie(a),
            onRetry: l
              ? () => {
                  P(a, i);
                }
              : void 0,
            onOpenSettings:
              u == null
                ? void 0
                : () => {
                    u.openMicrophoneSettings().catch(xe);
                  },
          }
        : void 0),
      (t[7] = l),
      (t[8] = i),
      (t[9] = c),
      (t[10] = a),
      (t[11] = b))
    : (b = t[11]);
  let x;
  t[12] === i
    ? (x = t[13])
    : ((x = (0, Q.jsx)(ye, { locator: i })), (t[12] = i), (t[13] = x));
  let S = s?.phase ?? `starting`,
    T;
  t[14] === g
    ? (T = t[15])
    : ((T = (e) => (0, Z.startTransition)(() => g(e))),
      (t[14] = g),
      (t[15] = T));
  let E;
  return (
    t[16] !== d ||
    t[17] !== p ||
    t[18] !== y ||
    t[19] !== b ||
    t[20] !== x ||
    t[21] !== S ||
    t[22] !== T
      ? ((E = (0, Q.jsx)(Se, {
          avatar: y,
          permissionError: b,
          name: p,
          status: x,
          phase: S,
          microphoneMuted: d,
          onControl: T,
        })),
        (t[16] = d),
        (t[17] = p),
        (t[18] = y),
        (t[19] = b),
        (t[20] = x),
        (t[21] = S),
        (t[22] = T),
        (t[23] = E))
      : (E = t[23]),
    E
  );
}
function xe() {}
function Se(e) {
  let t = (0, X.c)(35),
    {
      avatar: n,
      name: r,
      status: a,
      phase: o,
      microphoneMuted: s,
      onControl: l,
      permissionError: f,
    } = e,
    p = _(),
    m;
  t[0] !== p || t[1] !== s
    ? ((m = s
        ? p.formatMessage({
            id: `restricted.orbit.voiceCall.unmuteMic`,
            defaultMessage: `Unmute microphone`,
            description: `Enable the microphone in the dot call`,
          })
        : p.formatMessage({
            id: `restricted.orbit.voiceCall.muteMic`,
            defaultMessage: `Mute microphone`,
            description: `Mute the microphone in the dot call`,
          })),
      (t[0] = p),
      (t[1] = s),
      (t[2] = m))
    : (m = t[2]);
  let h = m,
    g;
  t[3] === p
    ? (g = t[4])
    : ((g = p.formatMessage({
        id: `restricted.orbit.voiceCall.hangUp`,
        defaultMessage: `Hang up`,
        description: `End the dot voice call`,
      })),
      (t[3] = p),
      (t[4] = g));
  let v = g,
    y = a;
  if (f != null) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(d, {
          id: `realtimeVoice.launch.microphonePermissionDeniedTitle`,
          defaultMessage: `Microphone permission denied`,
          description: `Title shown when realtime voice chat cannot start because the operating system denied microphone permission`,
        })),
        (t[5] = e))
      : (e = t[5]),
      (y = e));
  } else if (o === `starting`) {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(d, {
          id: `restricted.orbit.voiceCall.calling`,
          defaultMessage: `Calling…`,
          description: `Status while connecting a dot voice call`,
        })),
        (t[6] = e))
      : (e = t[6]),
      (y = e));
  }
  let x;
  t[7] === p
    ? (x = t[8])
    : ((x = p.formatMessage({
        id: `restricted.orbit.voiceCall.controls`,
        defaultMessage: `Call controls`,
        description: `Accessible label for the in-window dot call panel`,
      })),
      (t[7] = p),
      (t[8] = x));
  let C;
  t[9] === r
    ? (C = t[10])
    : ((C = (0, Q.jsx)(`div`, {
        className: `truncate font-medium`,
        children: r,
      })),
      (t[9] = r),
      (t[10] = C));
  let w = f == null && `truncate`,
    T;
  t[11] === w
    ? (T = t[12])
    : ((T = i(`text-secondary`, w)), (t[11] = w), (t[12] = T));
  let E = f == null ? void 0 : `alert`,
    D;
  t[13] !== y || t[14] !== T || t[15] !== E
    ? ((D = (0, Q.jsx)(`div`, { className: T, role: E, children: y })),
      (t[13] = y),
      (t[14] = T),
      (t[15] = E),
      (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] !== C || t[18] !== D
    ? ((O = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col text-start text-sm`,
        children: [C, D],
      })),
      (t[17] = C),
      (t[18] = D),
      (t[19] = O))
    : (O = t[19]);
  let k;
  t[20] !== n || t[21] !== O
    ? ((k = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 items-start gap-2`,
        children: [n, O],
      })),
      (t[20] = n),
      (t[21] = O),
      (t[22] = k))
    : (k = t[22]);
  let A;
  t[23] !== v || t[24] !== h || t[25] !== s || t[26] !== l || t[27] !== f
    ? ((A =
        f == null
          ? (0, Q.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                (0, Q.jsx)(S, {
                  tooltipContent: h,
                  children: (0, Q.jsx)(u, {
                    className: `flex-1 justify-center`,
                    size: `dialog`,
                    color: s ? `mediaSolid` : `secondary`,
                    radius: `full`,
                    "aria-label": h,
                    "aria-pressed": s,
                    onClick: () =>
                      l({ type: `set-microphone-muted`, muted: !s }),
                    children: (0, Q.jsx)(c, {
                      asset: ee,
                      className: s
                        ? `text-(--color-background-danger-solid)`
                        : void 0,
                    }),
                  }),
                }),
                (0, Q.jsx)(S, {
                  tooltipContent: v,
                  children: (0, Q.jsx)(u, {
                    className: `flex-1 justify-center`,
                    size: `dialog`,
                    color: `dangerSolid`,
                    radius: `full`,
                    "aria-label": v,
                    onClick: () => l({ type: `stop` }),
                    children: (0, Q.jsx)(U, { "aria-hidden": `true` }),
                  }),
                }),
              ],
            })
          : (0, Q.jsx)(ve, { ...f })),
      (t[23] = v),
      (t[24] = h),
      (t[25] = s),
      (t[26] = l),
      (t[27] = f),
      (t[28] = A))
    : (A = t[28]);
  let j;
  t[29] !== k || t[30] !== A
    ? ((j = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-3 p-3 text-default select-none`,
        children: [k, A],
      })),
      (t[29] = k),
      (t[30] = A),
      (t[31] = j))
    : (j = t[31]);
  let M;
  return (
    t[32] !== j || t[33] !== x
      ? ((M = (0, Q.jsx)(`div`, {
          className: `shrink-0`,
          "data-theme": `dark`,
          children: (0, Q.jsx)(b, {
            variant: `island`,
            role: `region`,
            "aria-label": x,
            children: j,
          }),
        })),
        (t[32] = j),
        (t[33] = x),
        (t[34] = M))
      : (M = t[34]),
    M
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = M()),
      te(),
      y(),
      A(),
      (Z = E()),
      f(),
      m(),
      x(),
      g(),
      v(),
      h(),
      N(),
      O(),
      o(),
      le(),
      fe(),
      V(),
      W(),
      de(),
      Y(),
      (Q = k()));
  }))();
}
export { $ as n, be as t };
//# sourceMappingURL=panel-d2b0d4272b26.js.map
