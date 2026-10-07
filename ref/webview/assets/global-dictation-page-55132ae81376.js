import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  CE as n,
  CEt as r,
  Ein as i,
  FE as a,
  GJt as o,
  HMt as s,
  Hcn as c,
  IE as l,
  JE as u,
  KJt as d,
  ME as f,
  NC as p,
  Nin as m,
  OEt as h,
  Oin as g,
  PC as _,
  PE as v,
  QT as y,
  Rin as b,
  SE as x,
  Ucn as S,
  V0t as C,
  WMt as w,
  XE as ee,
  XT as te,
  YE as ne,
  ZRt as T,
  aC as re,
  b6 as ie,
  cdn as E,
  cfn as D,
  eA as ae,
  eln as O,
  f7t as oe,
  gtt as k,
  iC as se,
  ldn as ce,
  m7t as le,
  nC as ue,
  ndn as A,
  nzt as de,
  rC as fe,
  rdn as pe,
  sfn as me,
  tdn as he,
  vYt as ge,
  vtt as _e,
  y7t as j,
} from "./app-shared-122c56612a72.js";
import {
  $It as ve,
  Axt as M,
  Ct as ye,
  Dxt as N,
  Ext as be,
  Ft as xe,
  It as Se,
  JIt as Ce,
  Lc as we,
  Mc as Te,
  Mxt as P,
  Nc as Ee,
  Oxt as De,
  Pc as Oe,
  Rc as ke,
  St as Ae,
  XIt as je,
  Xc as Me,
  YIt as Ne,
  Zc as Pe,
  bLt as Fe,
  bc as Ie,
  eLt as F,
  jc as Le,
  jxt as I,
  kxt as Re,
  nZt as L,
  qIt as ze,
  tZt as R,
  xc as z,
  yLt as Be,
  zc as Ve,
} from "./app-initial-69cd8dbddec5.js";
import { I_ as He, L_ as Ue } from "./app-primary-1a9a7a89414a.js";
import {
  n as We,
  t as Ge,
} from "./use-floating-window-pointer-interactivity-5bf1568199ec.js";
function Ke(e) {
  let t = (0, Je.c)(38),
    { failure: n, onCopy: r, onOpenSettings: i, onDismiss: a } = e,
    o = b(),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = p(`CmdOrCtrl+V`)), (t[0] = s))
    : (s = t[0]);
  let c = s,
    l = (0, Ye.useRef)(null),
    u;
  (t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = {
        includeInteractiveRegion: !0,
        interactiveRegionRef: l,
        publishInitialNonInteractive: !1,
        onInteractiveChange: qe,
      }),
      (t[1] = u))
    : (u = t[1]),
    We(u));
  let d;
  t[2] === n.copied
    ? (d = t[3])
    : ((d = (0, B.jsx)(`div`, {
        className: `font-medium text-default`,
        children: n.copied
          ? (0, B.jsx)(m, {
              id: `globalDictation.pasteFailed.copiedShortcut`,
              defaultMessage: `Text copied — <shortcut>{keys}</shortcut> to paste`,
              description: `Dictation transcript is on the clipboard; shortcut is the system paste keybinding`,
              values: {
                keys: c,
                shortcut: () => (0, B.jsx)(x, { keysLabel: c }),
              },
            })
          : (0, B.jsx)(m, {
              id: `globalDictation.pasteFailed.notCopied`,
              defaultMessage: `Your clipboard changed`,
              description: `Dictation preserved newer clipboard contents instead of replacing them`,
            }),
      })),
      (t[2] = n.copied),
      (t[3] = d));
  let h;
  t[4] === n.copied
    ? (h = t[5])
    : ((h = n.copied
        ? null
        : (0, B.jsx)(m, {
            id: `globalDictation.pasteFailed.copyToPaste`,
            defaultMessage: `Copy your transcript to paste it`,
            description: `Recovery instruction when the transcript could not be copied automatically`,
          })),
      (t[4] = n.copied),
      (t[5] = h));
  let g;
  t[6] !== n.copied || t[7] !== n.reason
    ? ((g =
        n.copied && n.reason === `accessibility`
          ? (0, B.jsx)(m, {
              id: `globalDictation.pasteFailed.enableAccessibility`,
              defaultMessage: `Enable Accessibility to paste automatically`,
              description: `Explains how to enable automatic insertion after dictation`,
            })
          : null),
      (t[6] = n.copied),
      (t[7] = n.reason),
      (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] !== n.copied || t[10] !== n.reason
    ? ((_ =
        n.copied && n.reason !== `accessibility`
          ? (0, B.jsx)(m, {
              id: `globalDictation.pasteFailed.manualPaste`,
              defaultMessage: `Couldn't paste automatically`,
              description: `Automatic insertion failed but the copied transcript can be pasted manually`,
            })
          : null),
      (t[9] = n.copied),
      (t[10] = n.reason),
      (t[11] = _))
    : (_ = t[11]);
  let v;
  t[12] !== h || t[13] !== g || t[14] !== _
    ? ((v = (0, B.jsxs)(`div`, {
        className: `text-xs text-codex-description`,
        children: [h, g, _],
      })),
      (t[12] = h),
      (t[13] = g),
      (t[14] = _),
      (t[15] = v))
    : (v = t[15]);
  let y;
  t[16] !== d || t[17] !== v
    ? ((y = (0, B.jsxs)(`div`, {
        className: `flex flex-col gap-0.5`,
        children: [d, v],
      })),
      (t[16] = d),
      (t[17] = v),
      (t[18] = y))
    : (y = t[18]);
  let S;
  t[19] !== n.reason || t[20] !== i
    ? ((S =
        n.reason === `accessibility` && i != null
          ? (0, B.jsx)(f, {
              color: `secondary`,
              size: `composer`,
              radius: `large`,
              onClick: i,
              children: (0, B.jsx)(m, {
                id: `globalDictation.pasteFailed.settings`,
                defaultMessage: `Open Settings`,
                description: `Opens macOS settings to allow dictation to paste into other apps`,
              }),
            })
          : null),
      (t[19] = n.reason),
      (t[20] = i),
      (t[21] = S))
    : (S = t[21]);
  let C;
  t[22] !== n.copied || t[23] !== r
    ? ((C = n.copied
        ? null
        : (0, B.jsx)(f, {
            color: `secondary`,
            size: `composer`,
            radius: `large`,
            onClick: r,
            children: (0, B.jsx)(m, {
              id: `globalDictation.pasteFailed.copy`,
              defaultMessage: `Copy transcript`,
              description: `Explicitly copies the recovered dictation transcript`,
            }),
          })),
      (t[22] = n.copied),
      (t[23] = r),
      (t[24] = C))
    : (C = t[24]);
  let w;
  t[25] === o
    ? (w = t[26])
    : ((w = o.formatMessage({
        id: `globalDictation.pasteFailed.dismiss`,
        defaultMessage: `Dismiss`,
        description: `Closes the dictation paste recovery notice`,
      })),
      (t[25] = o),
      (t[26] = w));
  let ee;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, B.jsx)(k, {})), (t[27] = ee))
    : (ee = t[27]);
  let te;
  t[28] !== a || t[29] !== w
    ? ((te = (0, B.jsx)(f, {
        color: `ghost`,
        size: `icon`,
        "aria-label": w,
        onClick: a,
        children: ee,
      })),
      (t[28] = a),
      (t[29] = w),
      (t[30] = te))
    : (te = t[30]);
  let ne;
  t[31] !== C || t[32] !== te || t[33] !== S
    ? ((ne = (0, B.jsxs)(B.Fragment, { children: [S, C, te] })),
      (t[31] = C),
      (t[32] = te),
      (t[33] = S),
      (t[34] = ne))
    : (ne = t[34]);
  let T;
  return (
    t[35] !== ne || t[36] !== y
      ? ((T = (0, B.jsx)(`main`, {
          className: `flex h-screen w-screen items-end justify-center overflow-hidden bg-transparent text-default`,
          children: (0, B.jsx)(`div`, {
            ref: l,
            className: `w-full max-w-xl p-2 select-none`,
            children: (0, B.jsx)(R, {
              role: `status`,
              ariaLive: `polite`,
              Icon: ie,
              content: y,
              customCtas: ne,
            }),
          }),
        })),
        (t[35] = ne),
        (t[36] = y),
        (t[37] = T))
      : (T = t[37]),
    T
  );
}
function qe(e) {
  A.dispatchMessage(`global-dictation-pointer-interaction-changed`, {
    isInteractive: e,
  });
}
var Je, Ye, B;
function V() {
  return (V = e(() => {
    ((Je = me()),
      (Ye = D()),
      g(),
      L(),
      v(),
      _e(),
      n(),
      Ge(),
      _(),
      he(),
      (B = O()));
  }))();
}
async function Xe(e, n, r, i, a, o, s, c, l) {
  if (J?.sessionId === e || X?.sessionId === e) return;
  ((q = e), (Y = null), J != null && Ze(J.sessionId), X?.cancel());
  let u = Re({
      dictationSessionId: e,
      productSurface: `global`,
      startGesture: o,
      surface: `global`,
    }),
    d = C(),
    f = i ? new ve(`global`, u.performance) : null,
    p = c ?? t?.dictationAudio,
    m = Ce();
  m?.catch(() => {});
  let h = {
      sessionId: e,
      cancel: () => {
        (d.resolve(!1), f?.close());
      },
    },
    g = null;
  try {
    X = h;
    let i = (async () => {
      if (
        (await t?.systemPermissions?.requestMicrophoneAccess().catch(() => {}),
        X !== h)
      )
        throw new DOMException(`Dictation start cancelled`, `AbortError`);
      return m == null
        ? Ne({ channelCount: 1 }, p)
        : ze({ channelCount: 1 }, await m, p);
    })();
    i.catch(() => {});
    let o = f?.start(i, d.promise).then(
      () => !0,
      () => (f.close(), !1),
    );
    if (((g = await i), u.performance.mark(`microphone_ready`), X !== h)) {
      g.getTracks().forEach((e) => e.stop());
      return;
    }
    let c = new MediaRecorder(g),
      _ = Date.now(),
      v = C(),
      y = {
        abortController: new AbortController(),
        analytics: u,
        productLogger: a,
        sessionId: e,
        recorder: c,
        stopped: v.promise,
        interrupted: !1,
        recordingPersistence: null,
        stream: g,
        chunks: [],
        startedAtMs: _,
        isStopping: !1,
        confirmed: !1,
        notifiedRecordingStarted: !1,
        cancelled: !1,
        cancelStart: null,
        cleanupEnabled: r,
        streamingStarted: o ?? null,
        streamingSession: f,
        controls: n,
      };
    ((u.recordStartTs = y.startedAtMs),
      c.addEventListener(`dataavailable`, (e) => {
        e.data.size > 0 &&
          !y.cancelled &&
          (y.chunks.push(e.data),
          y.recordingPersistence?.appendChunk(
            e.data,
            c.mimeType || e.data.type || `audio/webm`,
          ));
      }),
      c.addEventListener(
        `stop`,
        () => {
          (v.resolve(void 0),
            !y.isStopping && J === y && ((y.interrupted = !0), Ze(e)));
        },
        { once: !0 },
      ),
      c.start(we),
      u.performance.mark(`recording_started`),
      (J = y),
      (X = null));
    let b = () => {
        ((y.confirmed = !0),
          (y.notifiedRecordingStarted = !0),
          H(n.onRecordingStarted),
          (y.cancelStart = null),
          d.resolve(!0),
          (y.recordingPersistence = ke({
            createdAtMs: _,
            dictationHistory: s,
            id: e,
            productSurface: u.productSurface,
            surface: `global`,
          })));
        for (let e of y.chunks)
          y.recordingPersistence?.appendChunk(
            e,
            c.mimeType || e.type || `audio/webm`,
          );
      },
      x = l == null ? 0 : Math.max(0, K - (Date.now() - l));
    if (x > 0) {
      let e = setTimeout(b, x);
      y.cancelStart = () => {
        (clearTimeout(e), d.resolve(!1));
      };
    } else b();
    (n.startWaveformCapture(g),
      f != null && ((await o) || (y.streamingSession = null)));
  } catch (t) {
    if (
      (h.cancel(),
      g?.getTracks().forEach((e) => {
        e.stop();
      }),
      X !== h && J?.sessionId !== e)
    )
      return;
    throw (
      J?.sessionId === e &&
        (J.cancelStart?.(), J.streamingSession?.close(), (J = null)),
      n.stopWaveformCapture(),
      n.resetWaveformDisplay(),
      X === h && (X = null),
      A.dispatchMessage(`global-dictation-failed`, {
        sessionId: e,
        stage: `recording`,
      }),
      I(a, u, {
        action: `unrecoverable-error`,
        audioLost: !1,
        error: t,
        reason: `activation-failed`,
        retrySameAudioAvailable: !1,
        stopReason: `user`,
      }),
      t
    );
  }
}
function Ze(e, t = !1) {
  if (X?.sessionId === e) {
    let t = X;
    ((X = null),
      t.cancel(),
      A.dispatchMessage(`global-dictation-recording-stopped`, { sessionId: e }),
      A.dispatchMessage(`global-dictation-completed`, {
        sessionId: e,
        text: ``,
      }));
    return;
  }
  let n = J;
  if (n == null || n.sessionId !== e) return;
  if (n.isStopping) {
    t &&
      ((n.cancelled = !0),
      n.abortController.abort(),
      n.streamingSession?.close());
    return;
  }
  (n.analytics.performance.mark(`stop_requested`), (n.isStopping = !0));
  let r = Date.now() - n.startedAtMs;
  ((n.analytics.recordDurationMs = r),
    (n.cancelled = t || !n.confirmed || r < tt),
    n.cancelStart?.(),
    (n.cancelStart = null),
    n.cancelled && n.streamingSession?.close(),
    A.dispatchMessage(`global-dictation-recording-stopped`, { sessionId: e }),
    Qe(n, r));
}
async function Qe(e, t) {
  let n = null,
    r = e.cancelled
      ? void 0
      : e.streamingSession?.stopAndFlush().catch(() => {});
  try {
    try {
      (e.recorder.state !== `inactive` && e.recorder.stop(),
        await e.stopped,
        e.recordingPersistence?.finalize(
          e.cancelled || e.chunks.length === 0,
          t,
        ));
    } finally {
      (e.stream.getTracks().forEach((e) => {
        e.stop();
      }),
        J === e &&
          (e.notifiedRecordingStarted && H(e.controls.onRecordingStopped),
          e.controls.stopWaveformCapture(),
          e.controls.resetWaveformDisplay()));
    }
    if (e.cancelled || e.chunks.length === 0) {
      (e.streamingSession?.close(),
        A.dispatchMessage(`global-dictation-completed`, {
          sessionId: e.sessionId,
          text: ``,
        }),
        I(e.productLogger, e.analytics, {
          action: `cancel`,
          audioLost: !1,
          reason: `cancelled-recording`,
          retrySameAudioAvailable: !1,
          stopReason: e.chunks.length === 0 ? `no-audio` : `too-short`,
        }));
      return;
    }
    ((n = {
      recovery: e.interrupted
        ? {
            recordingId: e.recordingPersistence?.id ?? null,
            saveState:
              e.recordingPersistence == null ? `unavailable` : `saving`,
            phase: `recovering`,
            text: null,
          }
        : void 0,
      onRecoveryChange: e.controls.onRecoveryChange,
      analytics: e.analytics,
      productLogger: e.productLogger,
      sessionId: e.sessionId,
      audio: new Blob(e.chunks, {
        type: e.recorder.mimeType || e.chunks[0]?.type || `audio/webm`,
      }),
      recordingPersistence: e.recordingPersistence,
      onTranscriptionFailed: e.controls.onTranscriptionFailed,
    }),
      e.interrupted
        ? (e.streamingSession?.close(),
          (e.streamingSession = null),
          (e.streamingStarted = null),
          G(n, `recovering`))
        : await r,
      e.streamingStarted != null &&
        !(await e.streamingStarted) &&
        (e.streamingSession = null),
      await U(
        n,
        e.cleanupEnabled,
        e.streamingSession,
        e.abortController.signal,
      ));
  } catch (r) {
    if (e.abortController.signal.aborted) {
      (e.recordingPersistence?.finalize(!0, t),
        A.dispatchMessage(`global-dictation-completed`, {
          sessionId: e.sessionId,
          text: ``,
        }));
      return;
    }
    (n ?? e.recordingPersistence?.finalize(!0, t),
      await W(
        e.sessionId,
        e.controls.onTranscriptionFailed,
        r,
        n,
        e.productLogger,
        e.analytics,
        e.recordingPersistence,
      ));
  } finally {
    J === e && (J = null);
  }
}
function H(e) {
  try {
    e?.();
  } catch {}
}
async function $e(e, t) {
  if (Z === e) return;
  let n = Y;
  if (n == null || n.sessionId !== e)
    throw Error(`No dictation audio to retry`);
  ((Z = e),
    n.recordingPersistence?.finalize(!1, n.analytics.recordDurationMs ?? 0));
  let r = { ...n, analytics: De(n.analytics) };
  Y = r;
  try {
    await U(r, t);
  } catch (t) {
    throw (
      await W(
        e,
        n.onTranscriptionFailed,
        t,
        r,
        n.productLogger,
        r.analytics,
        n.recordingPersistence,
      ),
      t
    );
  } finally {
    Z === e && (Z = null);
  }
}
async function U(e, t, n = null, r) {
  let i = Date.now();
  e.recovery != null && G(e, `recovering`);
  let a = await (n == null
    ? N(e.audio, { signal: r }).then((e) => e.text)
    : et(n, e, r));
  (r?.throwIfAborted(), e.analytics.performance.mark(`final_received`));
  let o = await Oe({ transcript: a, cleanupEnabled: t, signal: r });
  (r?.throwIfAborted(),
    P(e.productLogger, e.analytics, o),
    Y === e && (Y = null),
    o.trim().length > 0 && e.recordingPersistence?.setTranscript(o.trim()),
    e.recovery != null && e.onRecoveryChange != null
      ? (o.trim().length === 0 && q === e.sessionId && (Y = e),
        G(e, o.trim().length > 0 ? `recovered` : `failed`, o.trim() || null))
      : A.dispatchMessage(`global-dictation-completed`, {
          sessionId: e.sessionId,
          text: o,
        }),
    e.analytics.performance.mark(`transcript_dispatched`),
    I(e.productLogger, e.analytics, {
      action: `insert`,
      audioLost: !1,
      reason: `success`,
      retrySameAudioAvailable: !1,
      stopReason: `user`,
      transcript: o,
      transcriptionStartedAtMs: i,
    }));
}
async function et(e, t, n) {
  try {
    return await e.finish();
  } catch {
    return (
      n?.throwIfAborted(),
      e.isSilent()
        ? ``
        : (G(t, `recovering`), (await N(t.audio, { signal: n })).text)
    );
  }
}
async function W(e, t, n, r, i, a, o) {
  (q === e && (Y = r),
    r != null && G(r, `failed`),
    t(n),
    A.dispatchMessage(`global-dictation-failed`, {
      sessionId: e,
      stage: `transcription`,
    }));
  let s = r != null || (await o?.waitForPendingWrites()) === !0;
  I(i, a, {
    action: r == null ? `unrecoverable-error` : `show-retry`,
    audioLost: !s,
    error: n,
    reason: r == null ? `recording-error` : `transcription-error`,
    retrySameAudioAvailable: r != null,
    stopReason: `user`,
  });
}
function G(e, t, n = null) {
  ((e.recovery = {
    recordingId: e.recordingPersistence?.id ?? null,
    saveState:
      e.recordingPersistence == null
        ? `unavailable`
        : (e.recovery?.saveState ?? `saving`),
    phase: t,
    text: n,
  }),
    q === e.sessionId &&
      (e.onRecoveryChange?.(e.recovery),
      A.dispatchMessage(`global-dictation-failed`, {
        sessionId: e.sessionId,
        stage: `transcription`,
      }),
      e.recordingPersistence?.waitForPendingWrites().then((t) => {
        e.recovery != null &&
          q === e.sessionId &&
          ((e.recovery = {
            ...e.recovery,
            saveState: t ? `saved` : `unavailable`,
          }),
          e.onRecoveryChange?.(e.recovery));
      })));
}
var tt, K, q, J, Y, X, Z;
function nt() {
  return (nt = e(() => {
    (ge(),
      he(),
      ae(),
      Ve(),
      M(),
      F(),
      je(),
      Ee(),
      be(),
      (tt = 250),
      (K = 100),
      (q = null),
      (J = null),
      (Y = null),
      (X = null),
      (Z = null),
      ve.prepareAudio().catch(() => {}));
  }))();
}
var rt, it, at, ot;
function st() {
  return (st = e(() => {
    ((rt = `_darkTheme_1aipg_1`),
      (it = `_miniSurface_1aipg_15`),
      (at = `_expandedSurface_1aipg_22`),
      (ot = { darkTheme: rt, miniSurface: it, expandedSurface: at }));
  }))();
}
function ct(e) {
  let n = (0, _t.c)(20),
    { initialStatus: r } = e,
    i = r === void 0 ? `initializing` : r,
    a = j(h),
    [o, s] = (0, Q.useState)(null),
    c;
  (n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (e) => {
        let { failure: t } = e;
        s(t);
      }),
      (n[0] = c))
    : (c = n[0]),
    pe(`global-dictation-paste-failed`, c));
  let l;
  (n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = () => {
        s(null);
      }),
      (n[1] = l))
    : (l = n[1]),
    pe(`global-dictation-start`, l));
  let u;
  n[2] === o
    ? (u = n[3])
    : ((u = async function () {
        if (o != null)
          try {
            (await t.clipboard.writeText(o.text),
              s((e) => (e === o ? { ...e, copied: !0 } : e)));
          } catch (e) {
            let t = e;
            ce.warning(`Failed to copy recovered dictation`, {
              safe: {},
              sensitive: { error: t },
            });
          }
      }),
      (n[2] = o),
      (n[3] = u));
  let d = u,
    f;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = async function () {
        try {
          await t.systemPermissions?.openAccessibilitySettings();
        } catch (e) {
          let t = e;
          ce.warning(`Failed to open dictation Accessibility settings`, {
            safe: {},
            sensitive: { error: t },
          });
        }
      }),
      (n[4] = f))
    : (f = n[4]);
  let p = f,
    m,
    g;
  if (
    (n[5] === a
      ? ((m = n[6]), (g = n[7]))
      : ((m = () => {
          if (a) return;
          let e = !0;
          return (
            queueMicrotask(() => {
              e && A.dispatchMessage(`global-dictation-renderer-ready`, {});
            }),
            () => {
              e = !1;
            }
          );
        }),
        (g = [a]),
        (n[5] = a),
        (n[6] = m),
        (n[7] = g)),
    (0, Q.useEffect)(m, g),
    a)
  )
    return null;
  let _ = o != null,
    v = o != null,
    y;
  n[8] !== i || n[9] !== v
    ? ((y = (0, $.jsx)(lt, { initialStatus: i, recoveryVisible: v })),
      (n[8] = i),
      (n[9] = v),
      (n[10] = y))
    : (y = n[10]);
  let b;
  n[11] !== y || n[12] !== _
    ? ((b = (0, $.jsx)(`div`, { hidden: _, children: y })),
      (n[11] = y),
      (n[12] = _),
      (n[13] = b))
    : (b = n[13]);
  let x;
  n[14] !== d || n[15] !== o
    ? ((x =
        o == null
          ? null
          : (0, $.jsx)(Ke, {
              failure: o,
              onCopy: () => void d(),
              onOpenSettings:
                t.systemPermissions == null ? void 0 : () => void p(),
              onDismiss: () => {
                (s(null),
                  A.dispatchMessage(`global-dictation-close`, {
                    sessionId: null,
                  }));
              },
            })),
      (n[14] = d),
      (n[15] = o),
      (n[16] = x))
    : (x = n[16]);
  let S;
  return (
    n[17] !== b || n[18] !== x
      ? ((S = (0, $.jsxs)($.Fragment, { children: [b, x] })),
        (n[17] = b),
        (n[18] = x),
        (n[19] = S))
      : (S = n[19]),
    S
  );
}
function lt(e) {
  let n = (0, _t.c)(111),
    { initialStatus: r, recoveryVisible: i } = e,
    s = le(o),
    l = b(),
    d = w(u),
    f = w(ne),
    [p, h] = (0, Q.useState)(null),
    g = (0, Q.useRef)(null),
    [_, v] = (0, Q.useState)(null),
    [y, x] = (0, Q.useState)(null),
    [S, C] = (0, Q.useState)(null),
    [ee, T] = (0, Q.useState)(!1),
    [re, ie] = (0, Q.useState)(0),
    [E, D] = (0, Q.useState)(r),
    [ae, O] = (0, Q.useState)(null),
    [oe, k] = (0, Q.useState)(!1),
    se = (0, Q.useRef)(null),
    ce;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = { variant: `dictation` }), (n[0] = ce))
    : (ce = n[0]);
  let {
      waveformCanvasRef: fe,
      startWaveformCapture: me,
      stopWaveformCapture: he,
      resetWaveformDisplay: ge,
    } = Te(ce),
    _e;
  n[1] !== l || n[2] !== d
    ? ((_e = (e, t) => {
        d && Se(`error`);
        let n = Ie(l, e, t);
        (O(n.message), k(n.canRetry), D(`error`));
      }),
      (n[1] = l),
      (n[2] = d),
      (n[3] = _e))
    : (_e = n[3]);
  let j = _e,
    ve;
  n[4] !== _ || n[5] !== j
    ? ((ve = () => {
        _ != null &&
          (D(`transcribing`),
          O(null),
          k(!1),
          $e(_, !1).catch((e) => {
            j(`transcription`, e);
          }));
      }),
      (n[4] = _),
      (n[5] = j),
      (n[6] = ve))
    : (ve = n[6]);
  let M = ve,
    ye;
  n[7] === _
    ? (ye = n[8])
    : ((ye = () => {
        _ != null &&
          (A.dispatchMessage(`global-dictation-dismiss`, { sessionId: _ }),
          (g.current = null),
          h(null),
          v(null),
          O(null),
          k(!1));
      }),
      (n[7] = _),
      (n[8] = ye));
  let N = ye,
    be;
  n[9] !== _ || n[10] !== E
    ? ((be = () => {
        (_ != null || E === `idle`) &&
          A.dispatchMessage(`global-dictation-close`, { sessionId: _ });
      }),
      (n[9] = _),
      (n[10] = E),
      (n[11] = be))
    : (be = n[11]);
  let xe = be,
    Ce;
  n[12] === E
    ? (Ce = n[13])
    : ((Ce = (e) => {
        E === `idle` && T(e);
      }),
      (n[12] = E),
      (n[13] = Ce));
  let we = Ce,
    P;
  n[14] === i ? (P = n[15]) : ((P = () => i), (n[14] = i), (n[15] = P));
  let Ee;
  (n[16] !== re || n[17] !== P
    ? ((Ee = {
        activationNonce: re,
        isPaused: P,
        includeInteractiveRegion: !0,
        interactiveRegionRef: se,
        onInteractiveChange: mt,
        publishInitialNonInteractive: !1,
      }),
      (n[16] = re),
      (n[17] = P),
      (n[18] = Ee))
    : (Ee = n[18]),
    We(Ee));
  let De, Oe;
  (n[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = (e) => {
        ((g.current = null),
          h(null),
          v(null),
          x(e.configuredHotkey),
          C(e.configuredToggleHotkey),
          T(!1),
          O(null),
          k(!1),
          ie(pt),
          D(
            e.configuredHotkey != null || e.configuredToggleHotkey != null
              ? `idle`
              : `initializing`,
          ));
      }),
      (De = []),
      (n[19] = De),
      (n[20] = Oe))
    : ((De = n[19]), (Oe = n[20])),
    pe(`global-dictation-idle`, Oe, De));
  let ke;
  n[21] !== f ||
  n[22] !== d ||
  n[23] !== ge ||
  n[24] !== s ||
  n[25] !== j ||
  n[26] !== me ||
  n[27] !== he
    ? ((ke = (e) => {
        ((g.current = e.sessionId),
          h(null),
          v(e.sessionId),
          T(!1),
          O(null),
          k(!1),
          D(`listening`),
          Xe(
            e.sessionId,
            {
              startWaveformCapture: me,
              stopWaveformCapture: he,
              resetWaveformDisplay: ge,
              onRecordingStarted: d ? ft : void 0,
              onRecordingStopped: d ? dt : void 0,
              onRecoveryChange: (t) => {
                g.current === e.sessionId && (h(t), D(`error`));
              },
              onTranscriptionFailed: (t) => {
                g.current === e.sessionId && j(`transcription`, t);
              },
            },
            !1,
            f,
            s.get(de),
            e.startGesture,
            void 0,
            void 0,
            e.activationStartedAtMs,
          ).catch((t) => {
            g.current === e.sessionId && j(`start`, t);
          }));
      }),
      (n[21] = f),
      (n[22] = d),
      (n[23] = ge),
      (n[24] = s),
      (n[25] = j),
      (n[26] = me),
      (n[27] = he),
      (n[28] = ke))
    : (ke = n[28]);
  let je;
  (n[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = []), (n[29] = je))
    : (je = n[29]),
    pe(`global-dictation-start`, ke, je));
  let Ne;
  n[30] === p
    ? (Ne = n[31])
    : ((Ne = (e) => {
        g.current === e.sessionId &&
          p == null &&
          (D(`transcribing`), O(null), k(!1), Ze(e.sessionId, e.cancel));
      }),
      (n[30] = p),
      (n[31] = Ne));
  let Pe;
  if (
    (n[32] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((Pe = []), (n[32] = Pe))
      : (Pe = n[32]),
    pe(`global-dictation-stop`, Ne, Pe),
    p != null)
  ) {
    let e;
    n[33] === p.text
      ? (e = n[34])
      : ((e = () => {
          t.clipboard.writeText(p.text ?? ``).catch(ut);
        }),
        (n[33] = p.text),
        (n[34] = e));
    let r;
    n[35] === p.recordingId
      ? (r = n[36])
      : ((r =
          p.recordingId == null
            ? void 0
            : () => {
                A.dispatchMessage(`show-settings`, {
                  section: `voice?recording=${encodeURIComponent(p.recordingId ?? ``)}`,
                });
              }),
        (n[35] = p.recordingId),
        (n[36] = r));
    let i;
    return (
      n[37] !== N || n[38] !== M || n[39] !== p || n[40] !== e || n[41] !== r
        ? ((i = (0, $.jsx)(`main`, {
            "data-theme": `dark`,
            className: `flex h-screen w-screen items-end justify-center overflow-hidden bg-transparent text-default`,
            children: (0, $.jsx)(`div`, {
              ref: se,
              className: `w-full max-w-xl p-2 select-none`,
              children: (0, $.jsx)(Ae, {
                recovery: p,
                onCopyText: e,
                onDismiss: N,
                onRetry: M,
                onViewRecording: r,
              }),
            }),
          })),
          (n[37] = N),
          (n[38] = M),
          (n[39] = p),
          (n[40] = e),
          (n[41] = r),
          (n[42] = i))
        : (i = n[42]),
      i
    );
  }
  let Fe = E === `error` && `p-1`,
    F;
  n[43] === Fe
    ? (F = n[44])
    : ((F = c(
        ot.darkTheme,
        `flex h-screen w-screen items-end justify-center overflow-hidden bg-transparent text-default`,
        Fe,
      )),
      (n[43] = Fe),
      (n[44] = F));
  let Le = E !== `idle`,
    I = E === `idle` && ee,
    Re;
  n[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = c(ot.darkTheme, `!rounded-full px-4 py-2`)), (n[45] = Re))
    : (Re = n[45]);
  let L;
  n[46] !== y || n[47] !== S
    ? ((L = (0, $.jsx)(gt, { configuredHotkey: y, configuredToggleHotkey: S })),
      (n[46] = y),
      (n[47] = S),
      (n[48] = L))
    : (L = n[48]);
  let ze = E === `error` ? `w-fit` : `h-[30px] w-[120px]`,
    R;
  n[49] === ze
    ? (R = n[50])
    : ((R = c(`group flex items-end justify-center`, ze)),
      (n[49] = ze),
      (n[50] = R));
  let z;
  n[51] !== l || n[52] !== E
    ? ((z =
        E === `initializing`
          ? void 0
          : E === `idle`
            ? l.formatMessage({
                id: `globalDictation.readyAriaLabel`,
                defaultMessage: `Global dictation ready`,
                description: `Accessible label for the persistent global dictation reminder`,
              })
            : l.formatMessage({
                id: `globalDictation.waveformAriaLabel`,
                defaultMessage: `Global dictation waveform`,
                description: `Accessible label for the minimal global dictation waveform`,
              })),
      (n[51] = l),
      (n[52] = E),
      (n[53] = z))
    : (z = n[53]);
  let Ve = E === `error` ? `draggable` : `no-drag`,
    He = (E === `initializing` || E === `idle`) && ot.miniSurface,
    Ue =
      (E === `initializing` || E === `idle`) &&
      `h-2 w-10 justify-center rounded-[4px] border-text-secondary/70 px-0`,
    Ge =
      E === `idle` &&
      `group-hover:h-[30px] group-hover:w-[72px] group-hover:rounded-full group-hover:border-border/80 group-data-[state=delayed-open]:h-[30px] group-data-[state=delayed-open]:w-[72px] group-data-[state=delayed-open]:rounded-full group-data-[state=delayed-open]:border-border/80`,
    Ke = E !== `initializing` && E !== `idle` && ot.expandedSurface,
    qe = E !== `initializing` && E !== `idle` && `border-border/80`,
    Je =
      (E === `listening` || E === `transcribing`) &&
      `h-[30px] w-[72px] justify-center rounded-full px-2`,
    Ye = E === `error` && `h-8 w-fit max-w-[304px] gap-2 rounded-2xl px-2`,
    B;
  n[54] !== Ve ||
  n[55] !== He ||
  n[56] !== Ue ||
  n[57] !== Ge ||
  n[58] !== Ke ||
  n[59] !== qe ||
  n[60] !== Je ||
  n[61] !== Ye
    ? ((B = c(
        `flex items-center overflow-hidden border shadow-lg shadow-black/20 transition-[width,height,border-radius,background-color] duration-basic [transition-timing-function:cubic-bezier(0.77,0,0.175,1)] forced-colors:bg-[Canvas] forced-colors:backdrop-blur-none motion-reduce:transition-none`,
        Ve,
        He,
        Ue,
        Ge,
        Ke,
        qe,
        Je,
        Ye,
      )),
      (n[54] = Ve),
      (n[55] = He),
      (n[56] = Ue),
      (n[57] = Ge),
      (n[58] = Ke),
      (n[59] = qe),
      (n[60] = Je),
      (n[61] = Ye),
      (n[62] = B))
    : (B = n[62]);
  let V;
  n[63] === E
    ? (V = n[64])
    : ((V =
        E === `idle`
          ? (0, $.jsx)(`span`, {
              className: `relative flex h-full w-full items-center justify-center text-secondary`,
              children: (0, $.jsx)(Me, {
                className: `icon-xs absolute scale-75 opacity-0 transition-[opacity,transform] duration-basic [transition-timing-function:cubic-bezier(0.77,0,0.175,1)] group-hover:scale-100 group-hover:opacity-100 group-data-[state=delayed-open]:scale-100 group-data-[state=delayed-open]:opacity-100 motion-reduce:transition-none`,
              }),
            })
          : null),
      (n[63] = E),
      (n[64] = V));
  let Qe;
  n[65] === E
    ? (Qe = n[66])
    : ((Qe =
        E === `transcribing`
          ? (0, $.jsx)(a, { className: `icon-xs text-secondary` })
          : null),
      (n[65] = E),
      (n[66] = Qe));
  let H;
  n[67] !== oe ||
  n[68] !== ae ||
  n[69] !== N ||
  n[70] !== M ||
  n[71] !== l ||
  n[72] !== E
    ? ((H =
        E === `error`
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`span`, {
                  className: `max-w-[252px] min-w-0 truncate text-xs font-medium text-danger`,
                  children: ae,
                }),
                oe
                  ? (0, $.jsx)(`button`, {
                      type: `button`,
                      className: `flex size-5 shrink-0 cursor-interaction items-center justify-center rounded-full text-secondary no-drag hover:bg-primary-ghost-hover hover:text-default focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
                      "aria-label": l.formatMessage({
                        id: `globalDictation.retry`,
                        defaultMessage: `Retry`,
                        description: `Accessible label for the button that retries global dictation transcription`,
                      }),
                      onClick: M,
                      children: (0, $.jsx)(Be, { className: `icon-2xs` }),
                    })
                  : null,
                (0, $.jsx)(`button`, {
                  type: `button`,
                  className: `flex size-5 shrink-0 cursor-interaction items-center justify-center rounded-full text-secondary no-drag hover:bg-primary-ghost-hover hover:text-default focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0`,
                  "aria-label": l.formatMessage({
                    id: `globalDictation.dismissError`,
                    defaultMessage: `Dismiss`,
                    description: `Accessible label for the button that dismisses the global dictation error window`,
                  }),
                  onClick: N,
                  children: (0, $.jsx)(ue, { className: `icon-2xs` }),
                }),
              ],
            })
          : null),
      (n[67] = oe),
      (n[68] = ae),
      (n[69] = N),
      (n[70] = M),
      (n[71] = l),
      (n[72] = E),
      (n[73] = H))
    : (H = n[73]);
  let U;
  n[74] !== E || n[75] !== fe
    ? ((U =
        E === `listening`
          ? (0, $.jsx)(`canvas`, {
              ref: fe,
              className: `h-4 min-w-0 flex-1 text-default`,
              "aria-hidden": `true`,
            })
          : null),
      (n[74] = E),
      (n[75] = fe),
      (n[76] = U))
    : (U = n[76]);
  let et;
  n[77] === E
    ? (et = n[78])
    : ((et =
        E === `idle`
          ? (0, $.jsx)(m, {
              id: `globalDictation.ready`,
              defaultMessage: `Dictation ready`,
              description: `Status text for the persistent global dictation reminder`,
            })
          : null),
      (n[77] = E),
      (n[78] = et));
  let W;
  n[79] === E
    ? (W = n[80])
    : ((W =
        E === `listening`
          ? (0, $.jsx)(m, {
              id: `globalDictation.listening`,
              defaultMessage: `Listening`,
              description: `Status text shown in the global dictation window while recording`,
            })
          : null),
      (n[79] = E),
      (n[80] = W));
  let G;
  n[81] === E
    ? (G = n[82])
    : ((G =
        E === `transcribing`
          ? (0, $.jsx)(m, {
              id: `globalDictation.transcribing`,
              defaultMessage: `Transcribing…`,
              description: `Status text shown in the global dictation window while audio is being transcribed`,
            })
          : null),
      (n[81] = E),
      (n[82] = G));
  let tt = E === `error` ? ae : null,
    K;
  n[83] !== et || n[84] !== W || n[85] !== G || n[86] !== tt
    ? ((K = (0, $.jsxs)(`span`, {
        className: `sr-only`,
        children: [et, W, G, tt],
      })),
      (n[83] = et),
      (n[84] = W),
      (n[85] = G),
      (n[86] = tt),
      (n[87] = K))
    : (K = n[87]);
  let q;
  n[88] !== z ||
  n[89] !== B ||
  n[90] !== V ||
  n[91] !== Qe ||
  n[92] !== H ||
  n[93] !== U ||
  n[94] !== K
    ? ((q = (0, $.jsxs)(`section`, {
        ref: se,
        "aria-live": `polite`,
        "aria-label": z,
        className: B,
        children: [V, Qe, H, U, K],
      })),
      (n[88] = z),
      (n[89] = B),
      (n[90] = V),
      (n[91] = Qe),
      (n[92] = H),
      (n[93] = U),
      (n[94] = K),
      (n[95] = q))
    : (q = n[95]);
  let J;
  n[96] !== R || n[97] !== q
    ? ((J = (0, $.jsx)(`div`, {
        "data-testid": `global-dictation-hitbox`,
        className: R,
        children: q,
      })),
      (n[96] = R),
      (n[97] = q),
      (n[98] = J))
    : (J = n[98]);
  let Y;
  n[99] !== we || n[100] !== Le || n[101] !== I || n[102] !== L || n[103] !== J
    ? ((Y = (0, $.jsx)(te, {
        delayDuration: 250,
        disableHoverOpen: Le,
        disablePadding: !0,
        open: I,
        sideOffset: 10,
        tooltipClassName: Re,
        tooltipMaxWidth: `36rem`,
        tooltipContent: L,
        onOpenChange: we,
        children: J,
      })),
      (n[99] = we),
      (n[100] = Le),
      (n[101] = I),
      (n[102] = L),
      (n[103] = J),
      (n[104] = Y))
    : (Y = n[104]);
  let X;
  n[105] !== xe || n[106] !== Y
    ? ((X = (0, $.jsx)(ht, { onClose: xe, children: Y })),
      (n[105] = xe),
      (n[106] = Y),
      (n[107] = X))
    : (X = n[107]);
  let Z;
  return (
    n[108] !== F || n[109] !== X
      ? ((Z = (0, $.jsx)(`main`, { className: F, children: X })),
        (n[108] = F),
        (n[109] = X),
        (n[110] = Z))
      : (Z = n[110]),
    Z
  );
}
function ut(e) {
  ce.warning(`Failed to copy recovered dictation`, {
    safe: {},
    sensitive: { error: e },
  });
}
function dt() {
  return Se(`stop`);
}
function ft() {
  return Se(`start`);
}
function pt(e) {
  return e + 1;
}
function mt(e) {
  A.dispatchMessage(`global-dictation-pointer-interaction-changed`, {
    isInteractive: e,
  });
}
function ht(e) {
  let t = (0, _t.c)(6),
    { children: n, onClose: r } = e,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = i({
        id: `globalDictation.closeWindow`,
        defaultMessage: `Close window`,
        description: `Context menu item that closes the global dictation floating window`,
      })),
      (t[0] = a))
    : (a = t[0]);
  let o;
  t[1] === r
    ? (o = t[2])
    : ((o = [{ id: `close-window`, message: a, onSelect: r }]),
      (t[1] = r),
      (t[2] = o));
  let s;
  return (
    t[3] !== n || t[4] !== o
      ? ((s = (0, $.jsx)(se, { items: o, children: n })),
        (t[3] = n),
        (t[4] = o),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function gt(e) {
  let t = (0, _t.c)(11),
    { configuredHotkey: n, configuredToggleHotkey: r } = e;
  if (n != null && r != null) {
    let e;
    t[0] === n
      ? (e = t[1])
      : ((e = (0, $.jsx)(
          x,
          { keysLabel: (0, $.jsx)(He, { accelerator: n }) },
          `hold`,
        )),
        (t[0] = n),
        (t[1] = e));
    let i;
    t[2] === r
      ? (i = t[3])
      : ((i = (0, $.jsx)(
          x,
          { keysLabel: (0, $.jsx)(He, { accelerator: r }) },
          `toggle`,
        )),
        (t[2] = r),
        (t[3] = i));
    let a;
    return (
      t[4] !== e || t[5] !== i
        ? ((a = (0, $.jsx)(m, {
            id: `globalDictation.readyTooltip.holdAndToggle`,
            defaultMessage: `Hold or double-tap {holdShortcut}, or press {toggleShortcut} to dictate`,
            description: `Tooltip explaining both global dictation shortcuts`,
            values: { holdShortcut: e, toggleShortcut: i },
          })),
          (t[4] = e),
          (t[5] = i),
          (t[6] = a))
        : (a = t[6]),
      a
    );
  }
  if (n != null) {
    let e;
    return (
      t[7] === n
        ? (e = t[8])
        : ((e = (0, $.jsx)(m, {
            id: `globalDictation.readyTooltip.hold`,
            defaultMessage: `Hold or double-tap {shortcut} to dictate`,
            description: `Tooltip explaining the hold-to-dictate shortcut`,
            values: {
              shortcut: (0, $.jsx)(
                x,
                { keysLabel: (0, $.jsx)(He, { accelerator: n }) },
                `hold`,
              ),
            },
          })),
          (t[7] = n),
          (t[8] = e)),
      e
    );
  }
  if (r != null) {
    let e;
    return (
      t[9] === r
        ? (e = t[10])
        : ((e = (0, $.jsx)(m, {
            id: `globalDictation.readyTooltip.toggle`,
            defaultMessage: `Press {shortcut} to dictate`,
            description: `Tooltip explaining the toggle dictation shortcut`,
            values: {
              shortcut: (0, $.jsx)(
                x,
                { keysLabel: (0, $.jsx)(He, { accelerator: r }) },
                `toggle`,
              ),
            },
          })),
          (t[9] = r),
          (t[10] = e)),
      e
    );
  }
  return null;
}
var _t, Q, $;
function vt() {
  return (vt = e(() => {
    ((_t = me()),
      S(),
      oe(),
      (Q = D()),
      g(),
      xe(),
      Le(),
      re(),
      n(),
      l(),
      y(),
      ye(),
      Ge(),
      Pe(),
      Fe(),
      fe(),
      Ue(),
      he(),
      T(),
      ae(),
      d(),
      r(),
      ee(),
      s(),
      z(),
      E(),
      V(),
      nt(),
      st(),
      ($ = O()));
  }))();
}
vt();
export { ct as GlobalDictationPage };
//# sourceMappingURL=global-dictation-page-55132ae81376.js.map
