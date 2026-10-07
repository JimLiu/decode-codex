import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A$ as t,
  Bh as n,
  D$ as r,
  Dv as i,
  Fan as a,
  GJt as o,
  Ian as s,
  KJt as c,
  Kbt as l,
  L4 as u,
  LE as d,
  LNt as f,
  Lan as p,
  ME as m,
  Nan as h,
  Nin as g,
  O5t as _,
  Oin as v,
  Ov as y,
  P$ as b,
  P7t as x,
  PE as S,
  Pan as C,
  QJt as w,
  RE as T,
  RNt as E,
  Rin as ee,
  SK as te,
  UPt as D,
  Vh as O,
  YPt as k,
  ZA as A,
  ZJt as j,
  _7t as M,
  _E as N,
  _K as P,
  _Yt as F,
  aK as I,
  axt as L,
  bK as R,
  cK as ne,
  cfn as z,
  dE as B,
  dK as re,
  dxt as V,
  eln as H,
  f7t as U,
  fK as W,
  gYt as G,
  gtt as ie,
  hK as ae,
  i$ as K,
  lj as oe,
  lxt as se,
  m7t as ce,
  mE as q,
  nC as J,
  ndn as le,
  o6 as Y,
  oK as ue,
  pE as de,
  rC as fe,
  rK as pe,
  sfn as me,
  t$ as he,
  tdn as ge,
  uK as _e,
  vYt as ve,
  vtt as ye,
  xK as be,
  yK as xe,
} from "./app-shared-122c56612a72.js";
import {
  Brt as Se,
  GCn as Ce,
  Gkn as we,
  KCn as Te,
  MEt as Ee,
  PEt as De,
  Ust as Oe,
  Wst as ke,
  Wxn as Ae,
  iAn as je,
  oAn as Me,
  uAn as Ne,
  zrt as Pe,
} from "./app-initial-69cd8dbddec5.js";
import { L as Fe, _ as Ie, f as Le } from "./PopcornIcons-fca0954ea5ae.js";
import {
  bp as Re,
  gh as ze,
  mh as Be,
  ph as Ve,
  xp as He,
} from "./app-primary-1a9a7a89414a.js";
import { n as Ue, t as We } from "./use-command-hotkey-93eac5e896c5.js";
import { n as Ge, t as Ke } from "./arrow-rotate-ccw-cd80242ce931.js";
function qe({
  annotationCount: e,
  phase: t,
  isSubmitting: n = !1,
  isAnnotating: r = !1,
  embedded: i = !1,
  sendDisabled: a = !1,
  previewContent: o,
  previewOpen: s,
  previewDisabled: c = !1,
  stopControl: l,
  completedReview: u,
  labels: d,
  navigationIcons: f,
  dismissIcon: p,
  windowZoom: m = 1,
  portalContainerElement: h,
  onNavigate: g,
  onCancel: _,
  onSend: v,
  onSeeLatestChanges: y,
  onDismissLatestChanges: b,
}) {
  let x = (0, Z.jsxs)(Z.Fragment, {
    children: [
      (0, Z.jsx)(`button`, {
        type: `button`,
        className: `popcorn-annotation-batch-button`,
        "data-action": `cancel`,
        onClick: _,
        children: d.cancel,
      }),
      (0, Z.jsx)(`button`, {
        type: `button`,
        className: `popcorn-annotation-batch-button`,
        "data-action": `send`,
        disabled: a,
        onClick: v,
        children: d.send,
      }),
    ],
  });
  if (r && e === 0 && t === `idle` && !n)
    return (0, Z.jsxs)(`div`, {
      className: `popcorn-annotation-batch`,
      "data-variant": `review`,
      "data-embedded": i || void 0,
      role: i ? void 0 : `toolbar`,
      "aria-label": i ? void 0 : d.review,
      children: [
        (0, Z.jsx)(`span`, {
          className: `popcorn-annotation-batch-review-count`,
          children: d.selectContent,
        }),
        (0, Z.jsx)(`button`, {
          type: `button`,
          className: `popcorn-annotation-batch-button`,
          "data-action": `cancel`,
          onClick: _,
          children: d.cancel,
        }),
      ],
    });
  if (g != null && (t !== `latest` || e > 0)) {
    let r = n || (e === 0 && t === `working`);
    return !r && e === 0
      ? null
      : (0, Z.jsx)(`div`, {
          className: `popcorn-annotation-batch`,
          "data-variant": `review`,
          "data-embedded": i || void 0,
          "data-artifact-review-bar": `annotation`,
          "data-testid": `artifact-annotation-review-bar`,
          role: i ? void 0 : `toolbar`,
          "aria-label": i ? void 0 : d.review,
          children: r
            ? (0, Z.jsxs)(Z.Fragment, {
                children: [
                  (0, Z.jsx)(`span`, {
                    className: `popcorn-annotation-batch-status`,
                    role: `status`,
                    children: d.working,
                  }),
                  l,
                ],
              })
            : (0, Z.jsxs)(Z.Fragment, {
                children: [
                  (0, Z.jsx)(Je, {
                    countLabel: d.annotationCount,
                    previewLabel: d.annotationPreview,
                    previewContent: o,
                    previewOpen: s,
                    previewDisabled: c,
                    windowZoom: m,
                    portalContainerElement: h,
                  }),
                  e > 1 &&
                    (0, Z.jsxs)(`div`, {
                      className: `popcorn-annotation-batch-navigation`,
                      children: [
                        (0, Z.jsx)(`button`, {
                          type: `button`,
                          className: `popcorn-annotation-batch-button`,
                          "data-action": `navigate`,
                          "aria-label": d.previous,
                          onClick: () => g(-1),
                          children:
                            f?.previous ??
                            (0, Z.jsx)(Le, {
                              "aria-hidden": !0,
                              className: `popcorn-annotation-batch-chevron-previous`,
                            }),
                        }),
                        (0, Z.jsx)(`button`, {
                          type: `button`,
                          className: `popcorn-annotation-batch-button`,
                          "data-action": `navigate`,
                          "aria-label": d.next,
                          onClick: () => g(1),
                          children:
                            f?.next ??
                            (0, Z.jsx)(Le, {
                              "aria-hidden": !0,
                              className: `popcorn-annotation-batch-chevron`,
                            }),
                        }),
                      ],
                    }),
                  (0, Z.jsx)(`span`, {
                    className: `popcorn-annotation-batch-divider`,
                    "aria-hidden": !0,
                  }),
                  x,
                ],
              }),
        });
  }
  return n
    ? null
    : e === 0 && t === `latest`
      ? u == null
        ? (0, Z.jsxs)(`div`, {
            className: `popcorn-annotation-batch`,
            "data-variant": `latest`,
            "data-testid": `artifact-annotation-batch-latest`,
            children: [
              (0, Z.jsx)(`button`, {
                type: `button`,
                className: `popcorn-annotation-batch-latest-action`,
                "data-popcorn-annotation-refresh": `true`,
                onClick: y,
                children: d.seeLatestChanges,
              }),
              (0, Z.jsx)(`span`, {
                className: `popcorn-annotation-batch-divider`,
                "aria-hidden": !0,
              }),
              (0, Z.jsx)(`button`, {
                type: `button`,
                className: `popcorn-annotation-batch-latest-dismiss`,
                "aria-label": d.dismissLatestChanges,
                onClick: b,
                children:
                  p ??
                  (0, Z.jsx)(Ie, {
                    "aria-hidden": !0,
                    className: `popcorn-annotation-batch-cross`,
                  }),
              }),
            ],
          })
        : (0, Z.jsxs)(`div`, {
            className: `popcorn-annotation-batch`,
            "data-variant": `review`,
            "data-embedded": i || void 0,
            role: i ? void 0 : `toolbar`,
            "aria-label": i ? void 0 : d.review,
            children: [
              (0, Z.jsx)(`span`, {
                className: `popcorn-annotation-batch-review-count`,
                children: u.changeCount,
              }),
              (0, Z.jsx)(`span`, {
                className: `popcorn-annotation-batch-divider`,
                "aria-hidden": !0,
              }),
              (0, Z.jsx)(`button`, {
                type: `button`,
                className: `popcorn-annotation-batch-button`,
                "data-action": `undo`,
                "aria-disabled": `true`,
                children: u.undo,
              }),
              (0, Z.jsx)(`button`, {
                type: `button`,
                className: `popcorn-annotation-batch-button`,
                "data-action": `accept`,
                "aria-disabled": `true`,
                children: u.acceptAll,
              }),
              (0, Z.jsx)(`button`, {
                type: `button`,
                className: `popcorn-annotation-batch-button`,
                "data-action": `dismiss`,
                "aria-label": u.dismiss,
                "aria-disabled": `true`,
                children:
                  p ??
                  (0, Z.jsx)(Ie, {
                    "aria-hidden": !0,
                    className: `popcorn-annotation-batch-cross`,
                  }),
              }),
            ],
          })
      : e === 0
        ? null
        : (0, Z.jsxs)(`div`, {
            className: `popcorn-annotation-batch`,
            "data-variant": `batch`,
            "data-embedded": i || void 0,
            "data-testid": `artifact-annotation-batch-controls`,
            children: [
              (0, Z.jsx)(Je, {
                countLabel: d.annotationCount,
                previewLabel: d.annotationPreview,
                previewContent: o,
                previewOpen: s,
                previewDisabled: c,
                windowZoom: m,
                portalContainerElement: h,
              }),
              x,
            ],
          });
}
function Je({
  countLabel: e,
  previewLabel: t,
  previewContent: n,
  previewOpen: r,
  previewDisabled: i,
  windowZoom: o,
  portalContainerElement: c,
}) {
  let [l, u] = (0, X.useState)(`closed`);
  i && l !== `dragged` && u(`dragged`);
  let d = (0, X.useRef)(null),
    f = (0, X.useRef)(null),
    p = (0, X.useRef)(!1);
  (0, X.useEffect)(
    () => () => {
      f.current != null && window.clearTimeout(f.current);
    },
    [],
  );
  let m = () => {
      f.current != null && (window.clearTimeout(f.current), (f.current = null));
    },
    g = () => {
      (m(), !i && n != null && u(`open`));
    },
    _ = () => {
      (m(),
        (f.current = window.setTimeout(() => {
          ((f.current = null),
            d.current?.contains(document.activeElement) ||
              u((e) => (e === `dragged` ? e : `closed`)));
        }, Ye)));
    },
    v = !i && n != null && (r ?? l === `open`);
  return (0, Z.jsxs)(a, {
    open: v,
    onOpenChange: (e) => {
      i || u(e ? `open` : `closed`);
    },
    children: [
      (0, Z.jsx)(s, {
        asChild: !0,
        children: (0, Z.jsx)(`button`, {
          type: `button`,
          className: `popcorn-annotation-batch-count`,
          onFocus: (e) => {
            if (p.current) {
              p.current = !1;
              return;
            }
            e.currentTarget.matches(`:focus-visible`) && g();
          },
          onKeyDown: (e) => {
            e.key === `Tab` &&
              !e.shiftKey &&
              v &&
              (e.preventDefault(), d.current?.focus());
          },
          onMouseEnter: l === `dragged` ? void 0 : g,
          onMouseLeave: _,
          onPointerMove: g,
          children: e,
        }),
      }),
      (0, Z.jsx)(C, {
        container: c ?? void 0,
        children: (0, Z.jsx)(h, {
          ref: d,
          className: `popcorn-annotation-batch`,
          "data-variant": `preview`,
          "aria-label": t,
          align: `center`,
          side: `bottom`,
          sideOffset: 4,
          collisionPadding: 6,
          tabIndex: 0,
          style: { zoom: c == null && o !== 1 ? o : void 0 },
          onCloseAutoFocus: (e) => {
            (i || (!p.current && document.activeElement !== document.body)) &&
              e.preventDefault();
          },
          onEscapeKeyDown: () => {
            p.current = !0;
          },
          onMouseEnter: g,
          onMouseLeave: _,
          onOpenAutoFocus: (e) => {
            e.preventDefault();
          },
          children: n,
        }),
      }),
    ],
  });
}
var X, Z, Ye;
function Xe() {
  return (Xe = e(() => {
    (p(), (X = z()), Fe(), (Z = H()), (Ye = 100));
  }))();
}
var Ze, Qe;
function $e() {
  return ($e = e(() => {
    (U(),
      ve(),
      A(),
      f(),
      Ae(),
      K(),
      c(),
      _e(),
      (Ze = x(
        o,
        (e, { get: t }) => {
          let n = t(I, e)?.execution;
          if (n?.type === `chatgpt`) {
            let { conversationId: e, streamRequestId: r } = n.completion,
              i = t(we, e);
            if (r != null && i?.streamRequestId === r)
              return {
                isResponseInProgress: !1,
                hasPendingTurnStart: !1,
                recoveryTurnInterrupted: i.status === `interrupted`,
              };
            let a = t(Me, e),
              o = t(je, e);
            return {
              isResponseInProgress: r != null && a === r && Ne(o) ? !0 : null,
              hasPendingTurnStart: !1,
              recoveryTurnInterrupted: !1,
            };
          }
          if (n == null)
            return {
              isResponseInProgress: !1,
              hasPendingTurnStart: !1,
              recoveryTurnInterrupted: !1,
            };
          let r = n.turn ?? n.queuedBehindTurn,
            i = r?.threadId ?? _(e.conversationId);
          return {
            isResponseInProgress: t(oe, i),
            hasPendingTurnStart: t(he, i) != null,
            recoveryTurnInterrupted: r?.turnId != null && t(E, i).has(r.turnId),
          };
        },
        {
          isEqual: (e, t) =>
            e.isResponseInProgress === t.isResponseInProgress &&
            e.hasPendingTurnStart === t.hasPendingTurnStart &&
            e.recoveryTurnInterrupted === t.recoveryTurnInterrupted,
        },
      )),
      (Qe = x(o, (e, { get: t }) => {
        let n = t(I, e);
        if (n == null) return !1;
        let r = t(Ze, e);
        return (
          n.isSubmitting ||
          r.hasPendingTurnStart ||
          r.isResponseInProgress === !0
        );
      })));
  }))();
}
function et(e, t, n, r, i) {
  r?.(`send`);
  let a = e.get(pe, n),
    o = a[0];
  if (
    o == null ||
    Ve(n.conversationId, `direct-comment`) === !1 ||
    e.get(I, n)?.isSubmitting
  )
    return;
  let s = { ...n, sessionId: globalThis.crypto.randomUUID() };
  ue(e, s, i);
  try {
    le.dispatchHostMessage({
      type: `artifact-direct-comment`,
      artifactBatch: { hostId: n.hostId, path: n.path },
      body: ``,
      comment: o,
      comments: a,
      conversationId: n.conversationId,
      sessionId: s.sessionId,
    });
  } catch {
    (W(e, s),
      e.get(k).danger(
        t.formatMessage({
          id: `artifactAnnotationBatch.sendFailed`,
          defaultMessage: `Could not send requests. Try again.`,
          description: `Error shown when an artifact request batch could not be sent; saved requests are retained for retry`,
        }),
        { errorAnalytics: { toastId: `artifactAnnotationBatch.sendFailed` } },
      ));
  }
}
function tt() {
  return (tt = e(() => {
    (Be(), D(), ge(), _e());
  }))();
}
function nt(e) {
  let t = (0, rt.c)(19),
    n = ce(r),
    i = ee(),
    a = M(at, e),
    o;
  t[0] !== i || t[1] !== n || t[2] !== e
    ? ((o = async () => {
        if (!n.get(at, e)) return;
        let { hostId: t, execution: r } = e;
        if (r.type === `chatgpt`) {
          let { conversationId: e, streamRequestId: t } = r.completion;
          if (t == null) return;
          await De(
            n,
            e,
            i.formatMessage({
              id: `artifactReviewBar.stopFailed`,
              defaultMessage: `Could not stop this turn`,
              description: `Error shown when stopping the conversation turn for an artifact review fails`,
            }),
            { expectedStreamRequestId: t },
          );
          return;
        }
        let a = r.turn;
        a?.threadId != null &&
          a.turnId != null &&
          (await Se(n, {
            conversationId: a.threadId,
            hostId: t,
            initiatedBy: `user`,
            expectedTurnId: a.turnId ?? void 0,
          }));
      }),
      (t[0] = i),
      (t[1] = n),
      (t[2] = e),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] !== i || t[5] !== n
    ? ((s = () => {
        n.get(k).danger(
          i.formatMessage({
            id: `artifactReviewBar.stopFailed`,
            defaultMessage: `Could not stop this turn`,
            description: `Error shown when stopping the conversation turn for an artifact review fails`,
          }),
          { errorAnalytics: { toastId: `artifactReviewBar.stopFailed` } },
        );
      }),
      (t[4] = i),
      (t[5] = n),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] !== o || t[8] !== s
    ? ((c = { mutationFn: o, onError: s }), (t[7] = o), (t[8] = s), (t[9] = c))
    : (c = t[9]);
  let { mutate: l, isPending: u } = w(c);
  if (!a) return null;
  let f;
  t[10] === i
    ? (f = t[11])
    : ((f = i.formatMessage({
        id: `artifactReviewBar.stop`,
        defaultMessage: `Stop`,
        description: `Stop the conversation turn processing these artifact annotations`,
      })),
      (t[10] = i),
      (t[11] = f));
  let p;
  t[12] === l ? (p = t[13]) : ((p = () => l()), (t[12] = l), (t[13] = p));
  let h;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, it.jsx)(d, { className: `shrink-0`, asset: O })), (t[14] = h))
    : (h = t[14]);
  let g;
  return (
    t[15] !== u || t[16] !== f || t[17] !== p
      ? ((g = (0, it.jsx)(m, {
          "aria-label": f,
          color: `tinted`,
          size: `composerSm`,
          disabled: u,
          onClick: p,
          children: h,
        })),
        (t[15] = u),
        (t[16] = f),
        (t[17] = p),
        (t[18] = g))
      : (g = t[18]),
    g
  );
}
var rt, it, at;
function ot() {
  return (ot = e(() => {
    ((rt = me()),
      n(),
      j(),
      U(),
      v(),
      Pe(),
      l(),
      Ae(),
      Ee(),
      S(),
      T(),
      D(),
      c(),
      b(),
      (it = H()),
      (at = x(o, ({ hostId: e, execution: t }, { get: n }) => {
        if (t.type === `chatgpt`) {
          let { conversationId: e, streamRequestId: r } = t.completion;
          return r != null && n(Me, e) === r && Ne(n(je, e));
        }
        let r = t.turn;
        if (r?.threadId == null || r.turnId == null) return !1;
        let i = { hostId: e, threadId: r.threadId },
          a = n(L, i)?.at(-1);
        return a != null && n(se, a) === r.turnId && n(V, a) === `inProgress`;
      })));
  }))();
}
var st, ct;
function lt() {
  return (lt = e(() => {
    ((st = `_working_1p6lt_1 loading-shimmer-pure-text`),
      (ct = { working: st }));
  }))();
}
function ut(e) {
  let t = (0, Q.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(`div`, {
          className: `contents`,
          "data-artifact-annotation-shortcuts": !0,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function dt(e) {
  let t = (0, Q.c)(54),
    {
      annotationCount: n,
      isSubmitting: r,
      isAnnotating: i,
      embedded: a,
      sendDisabled: o,
      phase: s,
      previewContent: c,
      previewOpen: l,
      previewDisabled: d,
      stopTarget: f,
      completedChangeCount: p,
      onCancel: m,
      onDismissLatestChanges: h,
      onNavigate: _,
      onSeeLatestChanges: v,
      onSend: y,
    } = e,
    b = r !== void 0 && r,
    x = i !== void 0 && i,
    S = a !== void 0 && a,
    C = o !== void 0 && o,
    w = ee(),
    T = de(),
    E;
  t[0] === f
    ? (E = t[1])
    : ((E = f == null ? void 0 : (0, $.jsx)(nt, { ...f })),
      (t[0] = f),
      (t[1] = E));
  let te;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = {
        previous: (0, $.jsx)(Y, { className: `rotate-180` }),
        next: (0, $.jsx)(Y, {}),
      }),
      (t[2] = te))
    : (te = t[2]);
  let D;
  t[3] !== p || t[4] !== w
    ? ((D =
        p == null
          ? void 0
          : {
              changeCount: (0, $.jsx)(g, {
                id: `artifactAnnotationBatch.completedChangeCount`,
                defaultMessage: `{count, plural, one {# change} other {# changes}}`,
                description: `Number of model changes in the completed artifact annotation batch awaiting review`,
                values: { count: p },
              }),
              undo: (0, $.jsx)(g, {
                id: `artifactAnnotationBatch.undoChanges`,
                defaultMessage: `Undo`,
                description: `Action to undo the completed batch of model changes to an artifact`,
              }),
              acceptAll: (0, $.jsx)(g, {
                id: `artifactAnnotationBatch.acceptAllChanges`,
                defaultMessage: `Accept all`,
                description: `Action to accept all model changes in the completed artifact annotation batch`,
              }),
              dismiss: w.formatMessage({
                id: `artifactAnnotationBatch.dismissCompletedReview`,
                defaultMessage: `Close change review`,
                description: `Accessible label for closing the completed artifact annotation review toolbar`,
              }),
            }),
      (t[3] = p),
      (t[4] = w),
      (t[5] = D))
    : (D = t[5]);
  let O, k;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, $.jsx)(q, {
        "aria-hidden": !1,
        legacyIcon: J,
        icon16: ie,
        legacyClassName: `size-3.5`,
      })),
      (k = (0, $.jsx)(g, {
        id: `artifactAnnotationBatch.selectContent`,
        defaultMessage: `Select content and ask for changes`,
        description: `Instruction shown in the artifact annotation toolbar before any requests have been saved`,
      })),
      (t[6] = O),
      (t[7] = k))
    : ((O = t[6]), (k = t[7]));
  let A;
  t[8] === n
    ? (A = t[9])
    : ((A = (0, $.jsx)(g, {
        id: `artifactAnnotationBatch.annotationCount`,
        defaultMessage: `{count, plural, one {# annotation} other {# annotations}}`,
        description: `Number of distinct artifact annotations saved in the current unsent batch`,
        values: { count: n },
      })),
      (t[8] = n),
      (t[9] = A));
  let j;
  t[10] === _
    ? (j = t[11])
    : ((j =
        _ == null
          ? (0, $.jsx)(g, {
              id: `artifactAnnotationBatch.cancel`,
              defaultMessage: `Cancel`,
              description: `Action to discard the current batch of saved artifact annotations`,
            })
          : (0, $.jsx)(g, {
              id: `artifactReviewBar.cancel`,
              defaultMessage: `Cancel`,
              description: `Cancel the queued artifact requests without sending them to ChatGPT`,
            })),
      (t[10] = _),
      (t[11] = j));
  let M, N;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, $.jsx)(g, {
        id: `artifactAnnotationBatch.send`,
        defaultMessage: `Send`,
        description: `Action to submit all saved artifact annotations together in the existing conversation`,
      })),
      (N = (0, $.jsxs)($.Fragment, {
        children: [
          (0, $.jsx)(q, {
            "aria-hidden": !1,
            legacyIcon: Ke,
            icon16: u,
            legacyClassName: `size-3.5`,
          }),
          (0, $.jsx)(g, {
            id: `artifactAnnotationBatch.seeLatestChanges`,
            defaultMessage: `See latest changes`,
            description: `Artifact preview action shown when the file has changed after submitting a batch of annotations`,
          }),
        ],
      })),
      (t[12] = M),
      (t[13] = N))
    : ((M = t[12]), (N = t[13]));
  let P;
  t[14] === w
    ? (P = t[15])
    : ((P = w.formatMessage({
        id: `artifactAnnotationBatch.dismissLatestChanges`,
        defaultMessage: `Dismiss latest changes`,
        description: `Accessible label for dismissing the completed artifact annotation batch action`,
      })),
      (t[14] = w),
      (t[15] = P));
  let F;
  t[16] === w
    ? (F = t[17])
    : ((F = w.formatMessage({
        id: `artifactAnnotationBatch.annotationPreview`,
        defaultMessage: `Annotation preview`,
        description: `Accessible label for the focus-managed preview of pending artifact annotations shown before sending a batch`,
      })),
      (t[16] = w),
      (t[17] = F));
  let I;
  t[18] === w
    ? (I = t[19])
    : ((I = w.formatMessage({
        id: `artifactReviewBar.label`,
        defaultMessage: `Artifact review`,
        description: `Review and send artifact annotations`,
      })),
      (t[18] = w),
      (t[19] = I));
  let L;
  t[20] === w
    ? (L = t[21])
    : ((L = w.formatMessage({
        id: `artifactReviewBar.previous`,
        defaultMessage: `Previous request`,
        description: `Navigate to the previous queued annotation on the artifact`,
      })),
      (t[20] = w),
      (t[21] = L));
  let R;
  t[22] === w
    ? (R = t[23])
    : ((R = w.formatMessage({
        id: `artifactReviewBar.next`,
        defaultMessage: `Next request`,
        description: `Navigate to the next queued annotation on the artifact`,
      })),
      (t[22] = w),
      (t[23] = R));
  let ne;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, $.jsx)(`span`, {
        className: ct.working,
        children: (0, $.jsx)(g, {
          id: `artifactAnnotationBatch.working`,
          defaultMessage: `Working`,
          description: `Artifact annotation batch status while Codex is processing the saved annotations`,
        }),
      })),
      (t[24] = ne))
    : (ne = t[24]);
  let z;
  t[25] !== A ||
  t[26] !== j ||
  t[27] !== P ||
  t[28] !== F ||
  t[29] !== I ||
  t[30] !== L ||
  t[31] !== R
    ? ((z = {
        selectContent: k,
        annotationCount: A,
        cancel: j,
        send: M,
        seeLatestChanges: N,
        dismissLatestChanges: P,
        annotationPreview: F,
        review: I,
        previous: L,
        next: R,
        working: ne,
      }),
      (t[25] = A),
      (t[26] = j),
      (t[27] = P),
      (t[28] = F),
      (t[29] = I),
      (t[30] = L),
      (t[31] = R),
      (t[32] = z))
    : (z = t[32]);
  let B;
  t[33] === y ? (B = t[34]) : ((B = () => y()), (t[33] = y), (t[34] = B));
  let re;
  return (
    t[35] !== n ||
    t[36] !== S ||
    t[37] !== x ||
    t[38] !== b ||
    t[39] !== m ||
    t[40] !== h ||
    t[41] !== _ ||
    t[42] !== v ||
    t[43] !== s ||
    t[44] !== c ||
    t[45] !== d ||
    t[46] !== l ||
    t[47] !== C ||
    t[48] !== z ||
    t[49] !== B ||
    t[50] !== E ||
    t[51] !== D ||
    t[52] !== T
      ? ((re = (0, $.jsx)(qe, {
          annotationCount: n,
          isSubmitting: b,
          isAnnotating: x,
          embedded: S,
          sendDisabled: C,
          phase: s,
          previewContent: c,
          previewOpen: l,
          previewDisabled: d,
          windowZoom: T,
          stopControl: E,
          navigationIcons: te,
          completedReview: D,
          dismissIcon: O,
          labels: z,
          onNavigate: _,
          onCancel: m,
          onSend: B,
          onSeeLatestChanges: v,
          onDismissLatestChanges: h,
        })),
        (t[35] = n),
        (t[36] = S),
        (t[37] = x),
        (t[38] = b),
        (t[39] = m),
        (t[40] = h),
        (t[41] = _),
        (t[42] = v),
        (t[43] = s),
        (t[44] = c),
        (t[45] = d),
        (t[46] = l),
        (t[47] = C),
        (t[48] = z),
        (t[49] = B),
        (t[50] = E),
        (t[51] = D),
        (t[52] = T),
        (t[53] = re))
      : (re = t[53]),
    re
  );
}
function ft(e) {
  let t = (0, Q.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, $.jsx)(mt, { ...e, children: pt })), (t[0] = e), (t[1] = n)),
    n
  );
}
function pt(e) {
  return (0, $.jsx)(gt, { ...e });
}
function mt(e) {
  let n = (0, Q.c)(96),
    {
      children: i,
      annotationCount: a,
      isAnnotating: o,
      isAnnotationInteractionActive: s,
      conversationId: c,
      hostId: l,
      onBatchAction: u,
      onAnnotationsSubmitted: d,
      onDismissAnnotations: f,
      onRefresh: p,
      path: m,
      refreshQueryCacheKey: h,
      onNavigate: g,
    } = e,
    _ = o !== void 0 && o,
    v = s !== void 0 && s,
    y = ce(r),
    b = ee(),
    x = F(),
    S;
  n[0] !== c || n[1] !== l || n[2] !== m
    ? ((S = { conversationId: c, hostId: l, path: m }),
      (n[0] = c),
      (n[1] = l),
      (n[2] = m),
      (n[3] = S))
    : (S = n[3]);
  let C = S,
    T = M(pe, C),
    E = M(I, C),
    D = E?.isSubmitting === !0,
    O;
  n[4] === c ? (O = n[5]) : ((O = (e) => ze(c, e)), (n[4] = c), (n[5] = O));
  let k = O,
    A;
  n[6] === c
    ? (A = n[7])
    : ((A = () => Ve(c, `direct-comment`)), (n[6] = c), (n[7] = A));
  let j = (0, _t.useSyncExternalStore)(k, A, ht),
    N = E == null ? `idle` : `working`,
    {
      isResponseInProgress: P,
      hasPendingTurnStart: L,
      recoveryTurnInterrupted: z,
    } = M(Ze, C),
    B;
  n[8] !== l || n[9] !== m
    ? ((B = ae({ hostId: l, path: m })), (n[8] = l), (n[9] = m), (n[10] = B))
    : (B = n[10]);
  let V = M(te, B),
    H;
  n[11] !== C || n[12] !== y
    ? ((H = () => y.get(I, C)?.sessionId),
      (n[11] = C),
      (n[12] = y),
      (n[13] = H))
    : (H = n[13]);
  let U;
  n[14] !== l || n[15] !== p || n[16] !== m || n[17] !== x || n[18] !== h
    ? ((U = async () => {
        if (p != null) return p();
        await be({
          cacheKey: h,
          openFiles: [{ hostId: l, path: m }],
          queryClient: x,
          throwOnError: !0,
        });
      }),
      (n[14] = l),
      (n[15] = p),
      (n[16] = m),
      (n[17] = x),
      (n[18] = h),
      (n[19] = U))
    : (U = n[19]);
  let W;
  n[20] !== l || n[21] !== m || n[22] !== y
    ? ((W = () => {
        xe(y, { hostId: l, path: m });
      }),
      (n[20] = l),
      (n[21] = m),
      (n[22] = y),
      (n[23] = W))
    : (W = n[23]);
  let G;
  n[24] !== C || n[25] !== y
    ? ((G = (e, t, n) => {
        ne(y, C, n, e !== !1);
      }),
      (n[24] = C),
      (n[25] = y),
      (n[26] = G))
    : (G = n[26]);
  let ie;
  n[27] !== G || n[28] !== H || n[29] !== U || n[30] !== W
    ? ((ie = { onMutate: H, mutationFn: U, onError: W, onSuccess: G }),
      (n[27] = G),
      (n[28] = H),
      (n[29] = U),
      (n[30] = W),
      (n[31] = ie))
    : (ie = n[31]);
  let K = w(ie),
    oe;
  n[32] !== C ||
  n[33] !== T.length ||
  n[34] !== L ||
  n[35] !== V ||
  n[36] !== P ||
  n[37] !== D ||
  n[38] !== N ||
  n[39] !== z ||
  n[40] !== y ||
  n[41] !== E?.execution?.type
    ? ((oe = () => {
        let e = T.length > 0 && z;
        N !== `working` ||
          (E?.execution?.type === `chatgpt` && !e) ||
          D ||
          (!e && (T.length !== 0 || V)) ||
          P !== !1 ||
          L ||
          re(y, C);
      }),
      (n[32] = C),
      (n[33] = T.length),
      (n[34] = L),
      (n[35] = V),
      (n[36] = P),
      (n[37] = D),
      (n[38] = N),
      (n[39] = z),
      (n[40] = y),
      (n[41] = E?.execution?.type),
      (n[42] = oe))
    : (oe = n[42]);
  let se = E?.execution?.type,
    q;
  (n[43] !== C ||
  n[44] !== T.length ||
  n[45] !== L ||
  n[46] !== V ||
  n[47] !== P ||
  n[48] !== D ||
  n[49] !== N ||
  n[50] !== z ||
  n[51] !== y ||
  n[52] !== se
    ? ((q = [T.length, C, V, P, D, L, N, z, se, y]),
      (n[43] = C),
      (n[44] = T.length),
      (n[45] = L),
      (n[46] = V),
      (n[47] = P),
      (n[48] = D),
      (n[49] = N),
      (n[50] = z),
      (n[51] = y),
      (n[52] = se),
      (n[53] = q))
    : (q = n[53]),
    (0, _t.useEffect)(oe, q));
  let J = N;
  N === `working` &&
    !D &&
    !L &&
    (V && (P === !1 || (E?.execution?.type === `chatgpt` && P == null))
      ? (J = `latest`)
      : E?.execution?.type === `chatgpt` && P !== !0 && (J = `idle`));
  let le = j === !1,
    Y;
  if (
    n[54] !== a ||
    n[55] !== C ||
    n[56] !== i ||
    n[57] !== T ||
    n[58] !== l ||
    n[59] !== b ||
    n[60] !== _ ||
    n[61] !== v ||
    n[62] !== D ||
    n[63] !== d ||
    n[64] !== u ||
    n[65] !== f ||
    n[66] !== g ||
    n[67] !== m ||
    n[68] !== K ||
    n[69] !== y ||
    n[70] !== E ||
    n[71] !== le ||
    n[72] !== J
  ) {
    let e;
    n[74] !== T || n[75] !== l
      ? ((e =
          T.length > 0
            ? (0, $.jsx)(Re, { commentAttachments: T, cwd: null, hostId: l })
            : void 0),
        (n[74] = T),
        (n[75] = l),
        (n[76] = e))
      : (e = n[76]);
    let r;
    n[77] !== T.length ||
    n[78] !== u ||
    n[79] !== f ||
    n[80] !== m ||
    n[81] !== y
      ? ((r = () => {
          if (f() === !1) return !1;
          u?.(`cancel`);
          let e = Ce(m);
          e != null &&
            T.length > 0 &&
            ke(
              y,
              { ...e, threadId: t(y.value) },
              { annotationCount: T.length, outcome: `canceled` },
            );
        }),
        (n[77] = T.length),
        (n[78] = u),
        (n[79] = f),
        (n[80] = m),
        (n[81] = y),
        (n[82] = r))
      : (r = n[82]);
    let o;
    n[83] !== C || n[84] !== l || n[85] !== m || n[86] !== y
      ? ((o = () => {
          (R(y, { hostId: l, path: m }), re(y, C));
        }),
        (n[83] = C),
        (n[84] = l),
        (n[85] = m),
        (n[86] = y),
        (n[87] = o))
      : (o = n[87]);
    let s;
    n[88] === K
      ? (s = n[89])
      : ((s = () => K.mutate()), (n[88] = K), (n[89] = s));
    let c;
    (n[90] !== C || n[91] !== b || n[92] !== d || n[93] !== u || n[94] !== y
      ? ((c = (e) => et(y, b, C, u, e ?? d)),
        (n[90] = C),
        (n[91] = b),
        (n[92] = d),
        (n[93] = u),
        (n[94] = y),
        (n[95] = c))
      : (c = n[95]),
      (Y = i({
        annotationCount: a,
        isAnnotationInteractionActive: v,
        isAnnotating: _,
        isSubmitting: D,
        sendDisabled: le,
        stopTarget:
          E?.execution == null ? void 0 : { execution: E.execution, hostId: l },
        onNavigate: g,
        phase: J,
        previewContent: e,
        onCancel: r,
        onDismissLatestChanges: o,
        onSeeLatestChanges: s,
        onSend: c,
      })),
      (n[54] = a),
      (n[55] = C),
      (n[56] = i),
      (n[57] = T),
      (n[58] = l),
      (n[59] = b),
      (n[60] = _),
      (n[61] = v),
      (n[62] = D),
      (n[63] = d),
      (n[64] = u),
      (n[65] = f),
      (n[66] = g),
      (n[67] = m),
      (n[68] = K),
      (n[69] = y),
      (n[70] = E),
      (n[71] = le),
      (n[72] = J),
      (n[73] = Y));
  } else Y = n[73];
  return Y;
}
function ht() {}
function gt(e) {
  let t = (0, Q.c)(24),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ isAnnotationInteractionActive: r, ...n } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r));
  let a = r !== void 0 && r,
    o = ee(),
    [s, c] = (0, _t.useState)(null),
    {
      annotationCount: l,
      isAnnotating: u,
      isSubmitting: d,
      onNavigate: f,
      phase: p,
    } = n,
    [m, h] = (0, _t.useState)(null),
    g = l > 0 && p === `idle` && !d && !n.sendDisabled,
    _;
  t[3] === n
    ? (_ = t[4])
    : ((_ = (e) => {
        e.defaultPrevented ||
          e.isComposing ||
          (e.preventDefault(), e.stopPropagation(), n.onSend());
      }),
      (t[3] = n),
      (t[4] = _));
  let v;
  (t[5] !== m || t[6] !== g || t[7] !== _
    ? ((v = {
        commandId: `artifact.sendAnnotations`,
        keyboardEventTarget: m,
        enabled: g,
        ignoreWithin: `form, [data-popcorn-annotation-editor-placement], input, textarea, select, [contenteditable]:not([contenteditable='false']), [role='textbox'], [role='combobox'], [role='menu']`,
        onKeyDown: _,
      }),
      (t[5] = m),
      (t[6] = g),
      (t[7] = _),
      (t[8] = v))
    : (v = t[8]),
    Ue(v));
  let y = f != null && p === `idle` && !d && (u || l > 0),
    b;
  t[9] !== y || t[10] !== n
    ? ((b = (e) => {
        let t = e !== void 0 && e;
        return (0, $.jsx)(dt, { ...n, embedded: y, previewDisabled: t });
      }),
      (t[9] = y),
      (t[10] = n),
      (t[11] = b))
    : (b = t[11]);
  let x = b,
    S;
  t[12] !== l ||
  t[13] !== x ||
  t[14] !== o ||
  t[15] !== u ||
  t[16] !== a ||
  t[17] !== y ||
  t[18] !== f ||
  t[19] !== s
    ? ((S =
        f == null
          ? x()
          : (0, $.jsx)(i, {
              draggable: y,
              variant: `annotation`,
              enterFromBottom: u && l === 0,
              attention: u && l === 0 && !a,
              label: o.formatMessage({
                id: `artifactReviewBar.label`,
                defaultMessage: `Artifact review`,
                description: `Review and send artifact annotations`,
              }),
              dragHandleLabel: o.formatMessage({
                id: `artifactReviewBar.moveToolbar`,
                defaultMessage: `Move toolbar`,
                description: `Accessible label for the drag handle of the artifact annotation toolbar`,
              }),
              dragHandleDescription: o.formatMessage({
                id: `artifactReviewBar.moveToolbarDescription`,
                defaultMessage: `Drag or use arrow keys to move. Press Home to reset.`,
                description: `Keyboard and pointer instructions for moving the artifact annotation toolbar`,
              }),
              position: s,
              onPositionChange: c,
              children: x,
            })),
      (t[12] = l),
      (t[13] = x),
      (t[14] = o),
      (t[15] = u),
      (t[16] = a),
      (t[17] = y),
      (t[18] = f),
      (t[19] = s),
      (t[20] = S))
    : (S = t[20]);
  let C = S,
    w;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (e) => {
        h(e?.closest(`[data-artifact-annotation-shortcuts]`) ?? null);
      }),
      (t[21] = w))
    : (w = t[21]);
  let T;
  return (
    t[22] === C
      ? (T = t[23])
      : ((T = (0, $.jsx)(`div`, {
          ref: w,
          className: `contents`,
          children: C,
        })),
        (t[22] = C),
        (t[23] = T)),
    T
  );
}
var Q, _t, $;
function vt() {
  return (vt = e(() => {
    ((Q = me()),
      Xe(),
      j(),
      G(),
      U(),
      (_t = z()),
      v(),
      B(),
      Oe(),
      $e(),
      _e(),
      Te(),
      Be(),
      We(),
      ye(),
      N(),
      Ge(),
      fe(),
      He(),
      P(),
      b(),
      y(),
      tt(),
      ot(),
      lt(),
      ($ = H()));
  }))();
}
export {
  gt as a,
  et as c,
  ut as i,
  Qe as l,
  ft as n,
  vt as o,
  mt as r,
  tt as s,
  dt as t,
  $e as u,
};
//# sourceMappingURL=artifact-annotation-batch-controls-97361ca4b4b6.js.map
