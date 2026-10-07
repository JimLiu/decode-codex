import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $k as n,
  AA as r,
  Cvt as i,
  ELt as a,
  GJt as o,
  IEt as s,
  KJt as c,
  Nin as l,
  Oin as u,
  QMt as d,
  REt as f,
  Rbt as p,
  Rin as m,
  TLt as h,
  Tvt as ee,
  U0t as g,
  UJt as te,
  UPt as _,
  Vj as v,
  W$t as y,
  WJt as b,
  XA as ne,
  YPt as re,
  ZA as ie,
  _7t as x,
  _gt as ae,
  awt as S,
  cdn as oe,
  cfn as C,
  dgt as se,
  eA as w,
  eln as ce,
  f7t as le,
  fgt as ue,
  g3t as T,
  ggt as E,
  h3t as D,
  ldn as de,
  lgt as fe,
  m7t as pe,
  nTt as me,
  ndn as he,
  owt as O,
  pFt as k,
  rTt as A,
  ryt as j,
  sfn as M,
  tM as ge,
  tdn as N,
  tyt as _e,
  vYt as P,
  yM as ve,
  zbt as ye,
} from "./app-shared-122c56612a72.js";
import {
  Sp as F,
  TE as I,
  fpn as be,
  nRt as L,
  ppn as xe,
  rRt as Se,
  wE as R,
} from "./app-initial-69cd8dbddec5.js";
function z(e, i, a) {
  let c = (0, De.c)(48),
    u = pe(o),
    d = m(),
    f = x(t, `4226282475`),
    { activeMode: p } = Se(e),
    h = x(r, e),
    g = x(v, e),
    _;
  c[0] !== g || c[1] !== e
    ? ((_ = e == null ? null : { hostId: g, threadId: e }),
      (c[0] = g),
      (c[1] = e),
      (c[2] = _))
    : (_ = c[2]);
  let b = x(ve, _),
    [ie, S] = (0, V.useState)(h),
    [oe, C] = (0, V.useState)(null),
    [se, w] = (0, V.useState)(null),
    [ce, le] = (0, V.useState)(null),
    T = (0, V.useRef)(null),
    E = (0, V.useRef)(null),
    D = (0, V.useRef)(U),
    O = (0, V.useRef)(!1),
    k = (0, V.useRef)(null),
    A = (0, V.useRef)(null),
    j = (0, V.useRef)(null),
    [M, N] = (0, V.useState)(0),
    P;
  c[3] === e
    ? (P = c[4])
    : ((P = function () {
        e != null &&
          (A.current?.close(),
          (A.current = null),
          (O.current = !1),
          (k.current = null),
          (D.current = U),
          j.current === e && (j.current = null),
          E.current != null && (clearTimeout(E.current), (E.current = null)),
          N(we));
      }),
      (c[3] = e),
      (c[4] = P));
  let F = P,
    L;
  c[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = function () {
        E.current ??
          ((E.current = setTimeout(() => {
            ((E.current = null), N(Ce));
          }, D.current)),
          (D.current = Math.min(D.current * 2, 6e4)));
      }),
      (c[5] = L))
    : (L = c[5]);
  let xe = L,
    R;
  c[6] !== p ||
  c[7] !== d ||
  c[8] !== a ||
  c[9] !== F ||
  c[10] !== u ||
  c[11] !== i ||
  c[12] !== f
    ? ((R = async (e) => {
        await (async () => {
          let t, o;
          try {
            (S(!0), C(null), w(null), (T.current = e));
            let n = ye.isPending(e),
              c = !n && s.isInitialThread(e),
              l = (n ? ye.getTrace(e) : s.getTrace(e)) ?? void 0,
              d = await ae(u, e, { allowProjectSourceRoots: !0 });
            if (T.current !== e || !u.get(r, e)) return;
            t = u.get(v, e);
            let m = u.get(ee, e),
              h = m?.hostId === t && m?.threadId === e ? m : void 0;
            o = a?.onStart();
            let g = await te(u, t).resumeConversation(
              {
                conversationId: e,
                threadAccess: i,
                model: null,
                reasoningEffort: null,
                workspaceRoots: d,
                useAppServerPermissionDefault: f,
                collaborationMode: p,
                showThreadGoalResumeConfirmation: !1,
                trace: l,
                startupResume: c,
                ...(h == null ? {} : { knownCatalogEntry: h }),
              },
              { readResumeInputs: me(u, t) },
            );
            (o?.(g.status === `ready`), le((t) => (t === e ? null : t)));
          } catch (s) {
            let c = s;
            (a?.onSkipped(), o?.(!1));
            let f = T.current === e;
            if (
              f &&
              i === `shared` &&
              y(c).toLowerCase().includes(`thread not found`)
            ) {
              ((j.current = e), w(e));
              return;
            }
            if (f && t != null && _e(u, { hostId: t, threadId: e }, c)) {
              ((j.current = e),
                (A.current = u.get(re).danger(
                  (0, H.jsx)(l, {
                    id: `pullRequestChat.missingTask`,
                    defaultMessage: `This review task is no longer available. Send a message from the pull request to start a new review`,
                    description: `Recovery instructions after the server confirms that the task associated with a pull request no longer exists; sending a message from the pull request's composer starts a new review task`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `pullRequestChat.missingTask`,
                    },
                    id: `resume-task-error-${e}`,
                  },
                )));
              return;
            }
            let p = ue(),
              m = y(c).includes(`session ${e} is archived.`);
            if (
              ((!f || !m) &&
                y(c) !==
                  `FailedPrecondition: history_notes_extension_unsupported` &&
                de.error(`Failed to resume conversation`, {
                  safe: {},
                  sensitive: { conversationId: e, error: c },
                }),
              !f)
            )
              return;
            if (m) {
              if (p) {
                await n.hotkeyWindowHotkeys?.collapseToHome();
                return;
              }
              return;
            }
            let h = u.get(ne, e) ?? (i === `shared` ? t : null),
              ee = h != null && (await te(u, h).isConversationArchiving(e)),
              g = Ee(c);
            if (T.current !== e || h == null || ee || (g && !u.get(r, e))) {
              O.current = !1;
              return;
            }
            let _ = u.get(ge, e) != null,
              v = I(c);
            (v && (A.current?.close(), (A.current = null), le(e)),
              g || ((j.current = e), C(e)));
            let b = Date.now();
            ((k.current ??= b),
              !v &&
                !_ &&
                (!g || (!O.current && b - k.current >= Oe)) &&
                ((A.current = u.get(re).danger(Te(d, c), {
                  errorAnalytics: {
                    toastId: `useResumeConversationIfNeeded.resumeConversationEvent`,
                  },
                  duration: g ? void 0 : 0,
                  id: `resume-task-error-${e}`,
                  primaryAction: g
                    ? void 0
                    : {
                        label: (0, H.jsx)(l, {
                          id: `localTaskRow.resumeError.retry`,
                          defaultMessage: `Retry`,
                          description: `Button to reconnect to a task after resuming it failed`,
                        }),
                        onClick: F,
                      },
                })),
                (O.current = !0)),
              g && xe());
          }
        })().finally(() => {
          T.current === e && ((T.current = null), E.current ?? S(!1));
        });
      }),
      (c[6] = p),
      (c[7] = d),
      (c[8] = a),
      (c[9] = F),
      (c[10] = u),
      (c[11] = i),
      (c[12] = f),
      (c[13] = R))
    : (R = c[13]);
  let z = (0, V.useEffectEvent)(R),
    B,
    W;
  (c[14] !== e || c[15] !== h || c[16] !== a || c[17] !== b
    ? ((B = () => {
        h ||
          (a?.onSkipped(),
          b === `resumed` &&
            (A.current?.close(),
            (A.current = null),
            (O.current = !1),
            (k.current = null),
            (D.current = U),
            j.current === e && (j.current = null),
            E.current != null &&
              (clearTimeout(E.current), (E.current = null))));
      }),
      (W = [e, h, b, a]),
      (c[14] = e),
      (c[15] = h),
      (c[16] = a),
      (c[17] = b),
      (c[18] = B),
      (c[19] = W))
    : ((B = c[18]), (W = c[19])),
    (0, V.useEffect)(B, W));
  let G;
  c[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = () => {
        j.current = null;
      }),
      (c[20] = G))
    : (G = c[20]);
  let K;
  (c[21] === e ? (K = c[22]) : ((K = [e]), (c[21] = e), (c[22] = K)),
    (0, V.useEffect)(G, K));
  let q, J;
  (c[23] !== e || c[24] !== u
    ? ((q = () => {
        if (e != null)
          return u.watch((t) => {
            let { get: n } = t,
              r = n(ne, e);
            if (r != null && n(ge, e) != null)
              return (
                he.dispatchMessage(`subagent-thread-full-fidelity-changed`, {
                  hostId: r,
                  conversationId: e,
                  enabled: !0,
                }),
                () => {
                  he.dispatchMessage(`subagent-thread-full-fidelity-changed`, {
                    hostId: r,
                    conversationId: e,
                    enabled: !1,
                  });
                }
              );
          });
      }),
      (J = [e, u]),
      (c[23] = e),
      (c[24] = u),
      (c[25] = q),
      (c[26] = J))
    : ((q = c[25]), (J = c[26])),
    (0, V.useEffect)(q, J));
  let Y;
  c[27] !== e || c[28] !== h || c[29] !== z || c[30] !== u
    ? ((Y = () => {
        let t = () => {
          e != null &&
            h &&
            E.current == null &&
            e !== T.current &&
            e !== j.current &&
            z(e);
        };
        if (!ue()) {
          t();
          return;
        }
        return u.watch((e) => {
          let { get: n } = e;
          fe({ isHotkeyWindow: !0, isWindowActive: n(be) }) && t();
        });
      }),
      (c[27] = e),
      (c[28] = h),
      (c[29] = z),
      (c[30] = u),
      (c[31] = Y))
    : (Y = c[31]);
  let X;
  (c[32] !== e || c[33] !== h || c[34] !== M || c[35] !== u
    ? ((X = [e, h, M, u]),
      (c[32] = e),
      (c[33] = h),
      (c[34] = M),
      (c[35] = u),
      (c[36] = X))
    : (X = c[36]),
    (0, V.useEffect)(Y, X));
  let Z;
  c[37] === a
    ? (Z = c[38])
    : ((Z = () => () => {
        (a?.onDispose(),
          (T.current = null),
          A.current?.close(),
          (A.current = null),
          (O.current = !1),
          (k.current = null),
          (D.current = U),
          E.current != null && (clearTimeout(E.current), (E.current = null)));
      }),
      (c[37] = a),
      (c[38] = Z));
  let Q;
  (c[39] !== e || c[40] !== a
    ? ((Q = [e, a]), (c[39] = e), (c[40] = a), (c[41] = Q))
    : (Q = c[41]),
    (0, V.useEffect)(Z, Q));
  let ke = h && ie,
    Ae = h && e != null && oe === e,
    je = h && e != null && se === e,
    Me = h && e != null && ce === e,
    $;
  return (
    c[42] !== F || c[43] !== ke || c[44] !== Ae || c[45] !== je || c[46] !== Me
      ? (($ = {
          isResuming: ke,
          hasResumeFailed: Ae,
          isUnavailable: je,
          isWriterConflict: Me,
          retryResume: F,
        }),
        (c[42] = F),
        (c[43] = ke),
        (c[44] = Ae),
        (c[45] = je),
        (c[46] = Me),
        (c[47] = $))
      : ($ = c[47]),
    $
  );
}
function Ce(e) {
  return e + 1;
}
function we(e) {
  return e + 1;
}
function Te(e, t) {
  if (y(t) === `FailedPrecondition: history_notes_extension_unsupported`)
    return e.formatMessage(O.unsupportedVersion);
  let n = B(t);
  return n == null
    ? I(t)
      ? e.formatMessage(
          {
            id: `localTaskRow.resumeLiveWriterError`,
            defaultMessage: `This task is active elsewhere.{br}Close it there, then retry here.`,
            description: `Error shown when a Codex task cannot resume because it is active elsewhere`,
          },
          { br: (0, H.jsx)(`br`, {}) },
        )
      : e.formatMessage(
          {
            id: `localTaskRow.resumeError.v2`,
            defaultMessage: `Failed to resume chat{br}{error}`,
            description: `Error shown when resuming a local Codex task fails`,
          },
          { br: (0, H.jsx)(`br`, {}), error: y(t) },
        )
    : e.formatMessage(
        {
          id: `localTaskRow.resumeConfigError`,
          defaultMessage: `ChatGPT can't load config.toml, so this thread can't resume.{br}Fix {location}: {detail}. After saving the file, reopen the thread.`,
          description: `Error shown when a local Codex task cannot resume because config.toml is invalid`,
        },
        { br: (0, H.jsx)(`br`, {}), location: n.location, detail: n.detail },
      );
}
function Ee(e) {
  let t = y(e).toLowerCase();
  return (
    B(e) == null &&
    !I(e) &&
    !t.startsWith(`failedprecondition:`) &&
    t !== `cloud aeon access is not enabled` &&
    !t.includes(` is failed and cannot be resumed`) &&
    !a(e) &&
    !(e instanceof Error && T(e)) &&
    !t.includes(`no rollout found for thread id`) &&
    !(
      t.startsWith(`failed to resolve rollout path `) &&
      t.endsWith(`: file does not exist`)
    )
  );
}
function B(e) {
  let t = g(e);
  return t == null
    ? null
    : {
        location:
          t.filePath == null
            ? `config.toml`
            : t.line == null || t.column == null
              ? t.filePath
              : `${t.filePath}:${t.line}:${t.column}`,
        detail: t.detail,
      };
}
var De, V, H, Oe, U;
function W() {
  return (W = e(() => {
    ((De = M()),
      k(),
      le(),
      P(),
      h(),
      D(),
      (V = C()),
      u(),
      b(),
      ie(),
      F(),
      A(),
      E(),
      S(),
      R(),
      xe(),
      L(),
      _(),
      se(),
      N(),
      f(),
      p(),
      j(),
      w(),
      c(),
      i(),
      d(),
      oe(),
      (H = ce()),
      (Oe = 1e4),
      (U = 750));
  }))();
}
export { z as n, W as t };
//# sourceMappingURL=use-resume-conversation-if-needed-557460b8cd01.js.map
