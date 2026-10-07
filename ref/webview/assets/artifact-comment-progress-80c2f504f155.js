import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A1 as n,
  BSt as r,
  D$ as i,
  GJt as a,
  Jbt as o,
  KJt as s,
  Kbt as c,
  Lun as l,
  Oin as u,
  P$ as d,
  P7t as f,
  QFt as p,
  RSt as m,
  Rin as h,
  UPt as g,
  YPt as _,
  ZFt as v,
  axt as y,
  cfn as b,
  eln as x,
  f7t as S,
  hln as C,
  k1 as w,
  kQt as T,
  m7t as ee,
  mln as E,
  sfn as D,
  sxt as O,
  uxt as k,
} from "./app-shared-122c56612a72.js";
import {
  $kn as A,
  Cc as te,
  Gc as j,
  Kkn as M,
  Oc as N,
  Q_t as P,
  Sc as F,
  Uc as ne,
  Vkn as I,
  Wc as re,
  Wxn as L,
  X_t as R,
  kc as ie,
  zkn as z,
} from "./app-initial-69cd8dbddec5.js";
import { Ic as B, Lc as V, Xf as ae } from "./app-primary-1a9a7a89414a.js";
import {
  a as oe,
  i as se,
  o as ce,
  r as H,
  s as le,
} from "./generation-progress-118d7fb30917.js";
async function ue({
  getPending: e,
  removePending: t,
  handleRef: n,
  isCurrent: r,
  getDestination: i,
  intl: a,
  directComment: o,
  body: s,
  onAccepted: c,
  onBatchOutcome: l,
}) {
  let u = o == null ? e() : [o],
    d = u[0],
    f = n.current;
  if (d == null || f == null || !r()) return;
  let p = !1,
    m;
  try {
    await U({
      comments: u,
      body:
        s ??
        (o == null
          ? a.formatMessage(
              {
                id: `artifactAnnotationBatch.applyAnnotationsPrompt`,
                defaultMessage: `Apply {count, plural, one {this annotation} other {these # annotations}}`,
                description: `Prompt submitted to the existing conversation when the user applies a batch of artifact annotations`,
              },
              { count: u.length },
            )
          : v(o)),
      getDestination: async () => {
        let e = await i();
        return ((m = e.threadId), e);
      },
      isCurrent: () =>
        r() &&
        n.current != null &&
        (o != null || u.every((t) => e().includes(t))),
      onAccepted: (i) => {
        if (
          p ||
          (o ??
            l?.({
              annotationCount: u.length,
              outcome: `sent`,
              threadId: i ?? m,
            }),
          (p = !0),
          o != null)
        )
          return;
        let a = e().filter((e) => u.includes(e));
        if ((t(a), n.current != null && r())) {
          for (let e of a) {
            let t = e.localArtifactAnnotationContext?.annotationId;
            t != null && n.current.dismissAnnotation(t);
          }
          e().length === 0 && c?.();
        }
      },
    });
  } catch (e) {
    throw (
      !p &&
        o == null &&
        l?.({ annotationCount: u.length, outcome: `failed`, threadId: m }),
      e
    );
  }
}
async function U({
  comments: e,
  body: t,
  turnTrigger: n,
  isCurrent: r,
  getDestination: i,
  onAccepted: a,
}) {
  let o = e[0];
  if (o == null || !r()) throw Error(`Artifact request is no longer available`);
  let s = await i(),
    c = () => r() && s.isCurrent();
  if (!c()) throw Error(`Artifact destination is no longer available`);
  let l = !1;
  if (
    (await s.submit({
      type: `artifact-annotation-direct-submit`,
      turnTrigger: n,
      comment: o,
      comments: e,
      body: t,
      isCurrent: c,
      onAccepted: (e, t) => {
        ((l = !0), a?.(e, t));
      },
    }),
    !l)
  )
    throw Error(`Artifact submission was not accepted`);
}
function W() {
  return (W = e(() => {
    p();
  }))();
}
async function de({
  scope: e,
  artifactKey: t,
  progressKey: n,
  hostId: r,
  request: i,
  handleRef: a,
  intl: o,
  isCurrent: s,
  createComment: c,
  getDestination: l,
}) {
  let { requestId: u, ...d } = i;
  if (a.current == null || !s()) return !1;
  let f = c({ ...d, annotationId: u });
  if (f == null) return !1;
  let p =
    i.target.type === `presentation-element-selection` &&
    i.target.primaryElementKind === `image`;
  p &&
    ((f.localArtifactAnnotationMetadata = {
      ...f.localArtifactAnnotationMetadata,
      target: i.target,
      generation: `image`,
    }),
    ce(e, t, { annotationId: u, target: i.target, body: i.body }));
  let m = le(e, n, r, i),
    h = !1;
  try {
    let n;
    return (
      await U({
        comments: [f],
        body: i.body,
        turnTrigger: `artifact_creation`,
        isCurrent: () => a.current != null && s(),
        getDestination: async () => {
          let e = await l();
          return ((n = e.threadId), e);
        },
        onAccepted: (i, a) => {
          let o = i ?? n;
          (m.accepted(o, a),
            (h = o != null),
            p && (o == null ? H(e, t, u) : se(e, t, u, r, o)));
        },
      }),
      !0
    );
  } catch {
    return h
      ? !0
      : (m.finish(),
        H(e, t, u),
        e.get(_).danger(
          o.formatMessage({
            id: `artifactGeneration.sendFailed`,
            defaultMessage: `Couldn't send this request. Check the chat and try again.`,
            description: `Error when an image or chart creation prompt could not be sent; the prompt stays open for retry`,
          }),
          { errorAnalytics: { toastId: `artifactGeneration.sendFailed` } },
        ),
        !1);
  }
}
async function fe(e, t) {
  let n = e.get(B, t);
  if (n == null) throw Error(`Artifact composer is unavailable`);
  return {
    submit: n.submit,
    threadId: n.threadId ?? t,
    isCurrent: () => e.get(B, t) === n,
  };
}
function G() {
  return (G = e(() => {
    (V(), g(), oe(), W());
  }))();
}
function pe(e) {
  let t = (0, K.c)(51),
    {
      children: n,
      onBusyChange: r,
      onChange: a,
      onSubmit: o,
      tooltipPortalContainer: s,
      value: c,
    } = e,
    l = ee(i),
    u = h(),
    d = (0, q.useRef)(c),
    f,
    p;
  (t[0] === c
    ? ((f = t[1]), (p = t[2]))
    : ((f = () => {
        d.current = c;
      }),
      (p = [c]),
      (t[0] = c),
      (t[1] = f),
      (t[2] = p)),
    (0, q.useEffect)(f, p));
  let m = te(),
    g = m === !0,
    v;
  t[3] === l.value
    ? (v = t[4])
    : ((v = ae(l.value)), (t[3] = l.value), (t[4] = v));
  let y;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = () => d.current), (t[5] = y))
    : (y = t[5]);
  let b;
  t[6] === a
    ? (b = t[7])
    : ((b = (e) => {
        let t = R(d.current, e);
        ((d.current = t), a(t));
      }),
      (t[6] = a),
      (t[7] = b));
  let x;
  t[8] !== a || t[9] !== o
    ? ((x = (e) => {
        let t = R(d.current, e);
        d.current = t;
        let n = t.trim();
        n.length !== 0 && (a(t), o(n));
      }),
      (t[8] = a),
      (t[9] = o),
      (t[10] = x))
    : (x = t[10]);
  let S, C, w;
  t[11] !== u || t[12] !== l
    ? ((S = () => {
        l.get(_).danger(
          u.formatMessage({
            id: `composer.dictation.startError`,
            defaultMessage: `Unable to start dictation`,
            description: `Toast text shown when dictation could not be started`,
          }),
          { errorAnalytics: { toastId: `composer.dictation.startError` } },
        );
      }),
      (C = () => {
        l.get(_).danger(
          u.formatMessage({
            id: `composer.dictation.transcribeError`,
            defaultMessage: `Unable to transcribe audio`,
            description: `Toast text shown when dictation audio transcription fails`,
          }),
          { errorAnalytics: { toastId: `composer.dictation.transcribeError` } },
        );
      }),
      (w = () => {
        l.get(_).danger(
          u.formatMessage({
            id: `composer.dictation.unsupported`,
            defaultMessage: `Dictation is not available on this device`,
            description: `Toast text shown when dictation is not supported on the current device`,
          }),
          { errorAnalytics: { toastId: `composer.dictation.unsupported` } },
        );
      }),
      (t[11] = u),
      (t[12] = l),
      (t[13] = S),
      (t[14] = C),
      (t[15] = w))
    : ((S = t[13]), (C = t[14]), (w = t[15]));
  let T;
  t[16] !== g ||
  t[17] !== v ||
  t[18] !== b ||
  t[19] !== x ||
  t[20] !== S ||
  t[21] !== C ||
  t[22] !== w
    ? ((T = {
        productSurface: v,
        enabled: g,
        getSurroundingText: y,
        onTranscriptInsert: b,
        onTranscriptSend: x,
        onStartError: S,
        onTranscribeError: C,
        onUnsupported: w,
      }),
      (t[16] = g),
      (t[17] = v),
      (t[18] = b),
      (t[19] = x),
      (t[20] = S),
      (t[21] = C),
      (t[22] = w),
      (t[23] = T))
    : (T = t[23]);
  let {
      isDictationStarting: E,
      isDictating: D,
      isTranscribing: O,
      transcriptionAction: k,
      canRetryDictation: A,
      retryDictation: j,
      waveformCanvasRef: M,
      startDictation: N,
      stopDictation: P,
    } = ie(T),
    F = E || D || O,
    I,
    L;
  (t[24] !== F || t[25] !== r
    ? ((I = () => (
        r?.(F),
        () => {
          r?.(!1);
        }
      )),
      (L = [F, r]),
      (t[24] = F),
      (t[25] = r),
      (t[26] = I),
      (t[27] = L))
    : ((I = t[26]), (L = t[27])),
    (0, q.useEffect)(I, L));
  let z;
  t[28] !== A ||
  t[29] !== m ||
  t[30] !== E ||
  t[31] !== g ||
  t[32] !== O ||
  t[33] !== j ||
  t[34] !== N ||
  t[35] !== P ||
  t[36] !== s
    ? ((z =
        m == null || g
          ? (0, J.jsx)(ne, {
              isVisible: !0,
              isStarting: E,
              isTranscribing: O,
              canRetryDictation: A,
              disabled: m == null,
              retryDictation: j,
              startDictation: N,
              stopDictation: P,
              tooltipPortalContainer: s,
            })
          : null),
      (t[28] = A),
      (t[29] = m),
      (t[30] = E),
      (t[31] = g),
      (t[32] = O),
      (t[33] = j),
      (t[34] = N),
      (t[35] = P),
      (t[36] = s),
      (t[37] = z))
    : (z = t[37]);
  let B;
  t[38] !== D ||
  t[39] !== O ||
  t[40] !== P ||
  t[41] !== s ||
  t[42] !== k ||
  t[43] !== M
    ? ((B =
        D || O
          ? (0, J.jsx)(`div`, {
              className: `absolute inset-0 z-20 flex flex-col justify-center bg-surface-elevated-secondary`,
              children: (0, J.jsx)(re, {
                transcriptionAction: k,
                waveformCanvasRef: M,
                stopDictation: P,
                noBottomMargin: !0,
                tooltipPortalContainer: s,
              }),
            })
          : null),
      (t[38] = D),
      (t[39] = O),
      (t[40] = P),
      (t[41] = s),
      (t[42] = k),
      (t[43] = M),
      (t[44] = B))
    : (B = t[44]);
  let V;
  return (
    t[45] !== n || t[46] !== F || t[47] !== D || t[48] !== z || t[49] !== B
      ? ((V = n({
          dictationButton: z,
          recordingOverlay: B,
          isBusy: F,
          isDictating: D,
        })),
        (t[45] = n),
        (t[46] = F),
        (t[47] = D),
        (t[48] = z),
        (t[49] = B),
        (t[50] = V))
      : (V = t[50]),
    V
  );
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = D()), S(), (q = b()), u(), j(), P(), N(), F(), g(), d(), (J = x()));
  }))();
}
var X, Z, Q, me, $, he;
function ge() {
  return (ge = e(() => {
    ((X = t(T(), 1)),
      (Z = t(l(), 1)),
      S(),
      C(),
      c(),
      L(),
      w(),
      s(),
      (Q = f(
        a,
        (e, { get: t }) => {
          if (!t(A, e)) return null;
          let n = t(M, e);
          if (n == null) return null;
          let i = m({ current_node: t(z, e), mapping: n }).find(
            (e) => e.author.role === `user`,
          );
          return i == null ? null : { turnId: i.id, text: r(i) };
        },
        { isEqual: Z.default },
      )),
      (me = f(
        a,
        (e, { get: t }) => {
          if (t(I, e.threadId)) {
            let r = t(Q, e.threadId);
            return r == null ? null : { turnId: r.turnId, comments: n(r.text) };
          }
          let r = (0, X.default)(
            t(y, e),
            (e) => !t(O, e)?.pendingUserMessageAdmission,
          );
          if (r == null) return null;
          let i = t(O, r);
          if (i?.status !== `inProgress` || i.turnId == null) return null;
          let a = i.params.input;
          if (
            a.length === 0 &&
            (i.params.commentAttachments?.length ?? 0) === 0
          )
            for (let e of t(k, r) ?? []) {
              let n = t(o, { ...r, itemId: e });
              if (n?.type === `userMessage`) {
                a = n.content;
                break;
              }
            }
          return {
            turnId: i.turnId,
            comments: n(E({ input: a }).rawText, {
              commentAttachments: i.params.commentAttachments,
            }),
          };
        },
        { isEqual: Z.default },
      )),
      ($ = f(
        a,
        (e, { get: t }) => {
          let n = new Map();
          if (e == null) return n;
          let r = t(me, { hostId: e.hostId, threadId: e.threadId });
          for (let t of r?.comments ?? []) {
            let i;
            ((i =
              `pageId` in e
                ? t.pageId === e.pageId
                : `artifactRef` in e
                  ? t.artifactRef === e.artifactRef
                  : t.artifactAnnotationFilePath === e.path),
              i &&
                t.commentThreadId != null &&
                r?.turnId != null &&
                n.set(t.commentThreadId, r.turnId));
          }
          return n;
        },
        { isEqual: Z.default },
      )),
      (he = f(a, (e, { get: t }) => new Set(t($, e).keys()), {
        isEqual: Z.default,
      })));
  }))();
}
export {
  Y as a,
  de as c,
  pe as i,
  W as l,
  he as n,
  fe as o,
  $ as r,
  G as s,
  ge as t,
  ue as u,
};
//# sourceMappingURL=artifact-comment-progress-80c2f504f155.js.map
