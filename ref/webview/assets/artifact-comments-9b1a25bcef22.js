import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BT as n,
  Ev as r,
  GG as i,
  GJt as a,
  HMt as o,
  IT as s,
  KG as c,
  KJt as l,
  LE as u,
  M9t as d,
  ME as f,
  MKt as p,
  Nin as m,
  Oin as h,
  P9t as g,
  PE as _,
  Q3 as v,
  QT as y,
  Qcn as b,
  Qpt as x,
  R9t as S,
  RE as C,
  Rin as w,
  Stn as T,
  UPt as E,
  W9t as D,
  WMt as O,
  XT as k,
  Xtn as A,
  YPt as j,
  ZRt as M,
  Ztn as N,
  _7t as P,
  _E as F,
  _m as I,
  cBt as L,
  cC as R,
  cfn as z,
  e8 as B,
  eln as V,
  f7t as H,
  gm as U,
  h8 as W,
  j9t as G,
  jT as ee,
  lBt as K,
  m7t as te,
  mE as ne,
  nBt as re,
  nMt as ie,
  nnn as ae,
  ntt as oe,
  o3 as se,
  pC as ce,
  px as le,
  qzt as ue,
  rBt as de,
  rnn as fe,
  sfn as pe,
  tBt as me,
  uBt as he,
  vtt as ge,
  xtn as _e,
  z9t as ve,
  zT as ye,
} from "./app-shared-122c56612a72.js";
import {
  Brt as be,
  Cl as xe,
  Hst as Se,
  MEt as Ce,
  Nm as we,
  P2t as Te,
  PEt as Ee,
  Qc as De,
  S2t as Oe,
  Ust as ke,
  Vkn as Ae,
  Wxn as je,
  cl as Me,
  fX as Ne,
  fmt as Pe,
  jX as Fe,
  jm as Ie,
  kX as Le,
  oAn as Re,
  pmt as ze,
  sl as Be,
  uX as Ve,
  w2t as He,
  zrt as Ue,
} from "./app-initial-69cd8dbddec5.js";
import { au as We, ou as Ge } from "./app-primary-1a9a7a89414a.js";
import {
  c as Ke,
  g as qe,
  i as Je,
  m as Ye,
  n as Xe,
  p as Ze,
  r as Qe,
  s as $e,
  t as et,
} from "./artifact-comments-header-48e5c859fc4a.js";
import {
  d as tt,
  i as nt,
  t as rt,
  u as it,
} from "./panel-state-1e9acefa7a03.js";
import {
  n as at,
  r as ot,
  t as st,
} from "./artifact-comment-progress-80c2f504f155.js";
import { t as ct } from "./presentation-review-utils-8cc9bc91f541.js";
import { f as lt, n as ut } from "./workbook-review-utils-7e5f3b0576a2.js";
function dt(e, n, r, i) {
  t(e, me, {
    artifactKind: mt[n],
    operation: ht[i.operation],
    outcome: gt[i.outcome],
    operationId: i.operationId,
    isRetry: i.isRetry,
    durationMs: i.durationMs,
    threadId: r,
    productExperience: Se(e, r),
  });
}
function ft(e, n, r, i) {
  t(e, K, {
    artifactKind: mt[n],
    outcome: he.CODEX_ARTIFACT_WORKER_LIFECYCLE_OUTCOME_FAILED,
    reason: _t[i.reason],
    pendingRequestCount: ie(i.pendingRequestCount),
    threadId: r ?? void 0,
    productExperience: Se(e, r ?? void 0),
  });
}
function pt(e, n, r) {
  t(e, K, {
    artifactKind: mt[n],
    outcome: he.CODEX_ARTIFACT_WORKER_LIFECYCLE_OUTCOME_STARTED,
    threadId: r ?? void 0,
    productExperience: Se(e, r ?? void 0),
  });
}
var mt, ht, gt, _t;
function vt() {
  return (vt = e(() => {
    (x(),
      p(),
      M(),
      ke(),
      (mt = {
        presentation: ue.CODEX_ARTIFACT_KIND_PRESENTATION,
        spreadsheet: ue.CODEX_ARTIFACT_KIND_SPREADSHEET,
      }),
      (ht = {
        open: re.CODEX_ARTIFACT_SESSION_OPERATION_KIND_OPEN,
        append: re.CODEX_ARTIFACT_SESSION_OPERATION_KIND_APPEND,
        flush: re.CODEX_ARTIFACT_SESSION_OPERATION_KIND_FLUSH,
      }),
      (gt = {
        started: de.CODEX_ARTIFACT_SESSION_OUTCOME_STARTED,
        succeeded: de.CODEX_ARTIFACT_SESSION_OUTCOME_SUCCEEDED,
        failed: de.CODEX_ARTIFACT_SESSION_OUTCOME_FAILED,
        "invalid-session": de.CODEX_ARTIFACT_SESSION_OUTCOME_INVALID_SESSION,
        canceled: de.CODEX_ARTIFACT_SESSION_OUTCOME_CANCELED,
      }),
      (_t = {
        runtime: L.CODEX_ARTIFACT_WORKER_FAILURE_REASON_RUNTIME,
        "message-deserialization":
          L.CODEX_ARTIFACT_WORKER_FAILURE_REASON_MESSAGE_DESERIALIZATION,
        "worker-reported":
          L.CODEX_ARTIFACT_WORKER_FAILURE_REASON_WORKER_REPORTED,
      }));
  }))();
}
function yt(e) {
  let t = (0, bt.c)(52),
    {
      value: n,
      disabled: r,
      onChange: i,
      placeholder: a,
      ariaLabel: o,
      assignedToChatGpt: s,
      recipient: c,
      recipientPlaceholder: l,
      inputRef: u,
      autoFocus: f,
      onRemoveRecipient: p,
      onSubmit: m,
    } = e,
    h = r !== void 0 && r,
    g = o === void 0 ? a : o,
    _ = f === void 0 || f,
    v;
  t[0] !== s || t[1] !== n
    ? ((v = () => {
        let e = xe(n, {
            defaultTextKind: `prompt`,
            enableFileMentions: !1,
            enableSkillMentions: !1,
            enableSlashCommands: !1,
            enterBehavior: `enter`,
            plainTextMode: !0,
          }),
          t = { controller: e, destroy: () => e.destroy() },
          r = {
            mention: document.createElement(`span`),
            placeholder: document.createElement(`span`),
          };
        return (
          e.view.updateState(
            e.view.state.reconfigure({
              plugins: [
                ...e.view.state.plugins,
                new S({
                  key: J,
                  state: {
                    init: () => s,
                    apply(e, t) {
                      let n = e.getMeta(J);
                      return typeof n == `boolean` ? n : t;
                    },
                  },
                  props: {
                    decorations(e) {
                      if (J.getState(e) !== !0) return null;
                      let { doc: t } = e,
                        n = [G.widget(1, r.mention, { side: -1 })];
                      return (
                        t.childCount === 1 &&
                          t.child(0).content.size === 0 &&
                          n.push(G.widget(1, r.placeholder, { side: 1 })),
                        d.create(t, n)
                      );
                    },
                  },
                }),
              ],
            }),
          ),
          { ...t, prefix: r }
        );
      }),
      (t[0] = s),
      (t[1] = n),
      (t[2] = v))
    : (v = t[2]);
  let [y] = (0, q.useState)(v),
    { controller: b, destroy: x, prefix: C } = y;
  Be(x, b);
  let w;
  t[3] === b.view.dom
    ? (w = t[4])
    : ((w = () => b.view.dom), (t[3] = b.view.dom), (t[4] = w));
  let T;
  (t[5] === b ? (T = t[6]) : ((T = [b]), (t[5] = b), (t[6] = T)),
    (0, q.useImperativeHandle)(u, w, T));
  let E;
  t[7] !== b.view || t[8] !== h
    ? ((E = () => {
        (b.view.setProps({ editable: () => !h }),
          b.view.dom.setAttribute(`aria-disabled`, String(h)));
      }),
      (t[7] = b.view),
      (t[8] = h),
      (t[9] = E))
    : (E = t[9]);
  let D;
  (t[10] !== b || t[11] !== h
    ? ((D = [b, h]), (t[10] = b), (t[11] = h), (t[12] = D))
    : (D = t[12]),
    (0, q.useLayoutEffect)(E, D));
  let O;
  t[13] !== b || t[14] !== i || t[15] !== n
    ? ((O = (e) => {
        if (e) {
          let e = b.getText();
          e !== n && i(e);
        }
      }),
      (t[13] = b),
      (t[14] = i),
      (t[15] = n),
      (t[16] = O))
    : (O = t[16]);
  let k = (0, q.useEffectEvent)(O),
    A;
  t[17] !== b.view || t[18] !== k
    ? ((A = () => Te(b.view, k)), (t[17] = b.view), (t[18] = k), (t[19] = A))
    : (A = t[19]);
  let j;
  (t[20] === b ? (j = t[21]) : ((j = [b]), (t[20] = b), (t[21] = j)),
    (0, q.useEffect)(A, j));
  let M, N;
  (t[22] !== b || t[23] !== n
    ? ((M = () => {
        b.getText() !== n && b.restoreText(n);
      }),
      (N = [b, n]),
      (t[22] = b),
      (t[23] = n),
      (t[24] = M),
      (t[25] = N))
    : ((M = t[24]), (N = t[25])),
    (0, q.useEffect)(M, N));
  let P;
  t[26] !== s || t[27] !== b.view
    ? ((P = () => {
        J.getState(b.view.state) !== s &&
          b.view.dispatch(b.view.state.tr.setMeta(J, s));
      }),
      (t[26] = s),
      (t[27] = b.view),
      (t[28] = P))
    : (P = t[28]);
  let F;
  (t[29] !== s || t[30] !== b
    ? ((F = [b, s]), (t[29] = s), (t[30] = b), (t[31] = F))
    : (F = t[31]),
    (0, q.useEffect)(P, F));
  let I;
  bb0: {
    if (s) {
      I = ``;
      break bb0;
    }
    I = a;
  }
  let L = I,
    R;
  t[32] !== s || t[33] !== b.view.state || t[34] !== p
    ? ((R = (e) => {
        s &&
          p != null &&
          e.key === `Backspace` &&
          !e.nativeEvent.isComposing &&
          b.view.state.selection.empty &&
          b.view.state.selection.from === 1 &&
          (e.preventDefault(), e.stopPropagation(), p());
      }),
      (t[32] = s),
      (t[33] = b.view.state),
      (t[34] = p),
      (t[35] = R))
    : (R = t[35]);
  let z = h || !_,
    B;
  t[36] !== g || t[37] !== b || t[38] !== L || t[39] !== m || t[40] !== z
    ? ((B = (0, St.jsx)(Me, {
        ariaLabel: g,
        composerController: b,
        disableAutoFocus: z,
        minHeight: `1lh`,
        placeholder: L,
        onSubmit: m,
      })),
      (t[36] = g),
      (t[37] = b),
      (t[38] = L),
      (t[39] = m),
      (t[40] = z),
      (t[41] = B))
    : (B = t[41]);
  let V;
  t[42] !== s || t[43] !== C || t[44] !== c || t[45] !== l
    ? ((V =
        s &&
        (0, St.jsxs)(St.Fragment, {
          children: [
            (0, xt.createPortal)(c, C.mention),
            (0, xt.createPortal)(l, C.placeholder),
          ],
        })),
      (t[42] = s),
      (t[43] = C),
      (t[44] = c),
      (t[45] = l),
      (t[46] = V))
    : (V = t[46]);
  let H;
  return (
    t[47] !== h || t[48] !== R || t[49] !== B || t[50] !== V
      ? ((H = (0, St.jsxs)(`div`, {
          className: `min-w-0 comment-typography`,
          inert: h,
          onKeyDownCapture: R,
          children: [B, V],
        })),
        (t[47] = h),
        (t[48] = R),
        (t[49] = B),
        (t[50] = V),
        (t[51] = H))
      : (H = t[51]),
    H
  );
}
var bt, q, xt, St, J;
function Ct() {
  return (Ct = e(() => {
    ((bt = pe()),
      D(),
      g(),
      (q = z()),
      (xt = b()),
      De(),
      (St = V()),
      (J = new ve(`artifact-comment-recipient`)));
  }))();
}
function wt(e) {
  let t = (0, Dt.c)(8),
    { composer: n } = e,
    {
      value: r,
      initialAssignedToChatGpt: i,
      onCancel: a,
      onChange: o,
      onSubmit: s,
    } = n,
    c;
  t[0] === s ? (c = t[1]) : ((c = (e) => (s(e), !0)), (t[0] = s), (t[1] = c));
  let l;
  return (
    t[2] !== i || t[3] !== a || t[4] !== o || t[5] !== c || t[6] !== r
      ? ((l = (0, Y.jsx)(Tt, {
          initialValue: r,
          mode: `create`,
          initialAssignedToChatGpt: i,
          onCancel: a,
          onChange: o,
          onSubmit: c,
        })),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o),
        (t[5] = c),
        (t[6] = r),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
function Tt(e) {
  let t = (0, Dt.c)(30),
    {
      initialValue: n,
      mode: r,
      disabled: i,
      initialAssignedToChatGpt: a,
      onCancel: o,
      onChange: s,
      onSubmit: c,
    } = e,
    l = n === void 0 ? `` : n,
    d = i !== void 0 && i,
    f = w(),
    p;
  bb0: {
    if (r !== `reply`) {
      let e;
      (t[0] === f
        ? (e = t[1])
        : ((e = f.formatMessage({
            id: `artifactComments.newCommentPlaceholder`,
            defaultMessage: `Add a comment`,
            description: `Placeholder in the floating artifact comment composer`,
          })),
          (t[0] = f),
          (t[1] = e)),
        (p = e));
      break bb0;
    }
    let e;
    (t[2] === f
      ? (e = t[3])
      : ((e = f.formatMessage({
          id: `artifactComments.replyPlaceholder`,
          defaultMessage: `Add a reply`,
          description: `Placeholder for replying to an artifact comment`,
        })),
        (t[2] = f),
        (t[3] = e)),
      (p = e));
  }
  let h = p,
    g;
  bb1: {
    if (r === `reply`) {
      let e;
      (t[4] === f
        ? (e = t[5])
        : ((e = f.formatMessage({
            id: `artifactComments.replyInput`,
            defaultMessage: `Reply to comment`,
            description: `Accessible label for the artifact comment reply editor`,
          })),
          (t[4] = f),
          (t[5] = e)),
        (g = e));
      break bb1;
    }
    let e;
    (t[6] === f
      ? (e = t[7])
      : ((e = f.formatMessage({
          id: `artifactComments.composerInput`,
          defaultMessage: `Comment`,
          description: `Accessible name of the artifact comment text editor`,
        })),
        (t[6] = f),
        (t[7] = e)),
      (g = e));
  }
  let _ = g,
    v;
  t[8] === f
    ? (v = t[9])
    : ((v = f.formatMessage({
        id: `artifactComments.toggleRecipient`,
        defaultMessage: `Assign to ChatGPT`,
        description: `Toggle assigning an artifact comment or reply to ChatGPT`,
      })),
      (t[8] = f),
      (t[9] = v));
  let y = v,
    b,
    x;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Y.jsx)(m, {
        id: `artifactComments.assistantMention`,
        defaultMessage: `@ChatGPT`,
        description: `Mention that assigns an artifact comment to ChatGPT; leave the product name unchanged`,
      })),
      (x = (0, Y.jsx)(m, {
        id: `artifactComments.send`,
        defaultMessage: `Send`,
        description: `Send an artifact comment or reply immediately`,
      })),
      (t[10] = b),
      (t[11] = x))
    : ((b = t[10]), (x = t[11]));
  let S;
  t[12] !== _ || t[13] !== h || t[14] !== y
    ? ((S = {
        placeholder: h,
        input: _,
        assignment: y,
        recipient: b,
        submit: x,
      }),
      (t[12] = _),
      (t[13] = h),
      (t[14] = y),
      (t[15] = S))
    : (S = t[15]);
  let C, T;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Y.jsx)(se, {})),
      (C = (0, Y.jsx)(u, { "aria-hidden": !0, asset: ae })),
      (t[16] = C),
      (t[17] = T))
    : ((C = t[16]), (T = t[17]));
  let E;
  t[18] === y
    ? (E = t[19])
    : ((E = (e) => (0, Y.jsx)(k, { tooltipContent: y, children: e })),
      (t[18] = y),
      (t[19] = E));
  let D;
  return (
    t[20] !== d ||
    t[21] !== a ||
    t[22] !== l ||
    t[23] !== r ||
    t[24] !== o ||
    t[25] !== s ||
    t[26] !== c ||
    t[27] !== E ||
    t[28] !== S
      ? ((D = (0, Y.jsx)(Ye, {
          initialValue: l,
          mode: r,
          disabled: d,
          initialAssignedToChatGpt: a,
          onCancel: o,
          onChange: s,
          onSubmit: c,
          labels: S,
          assignmentIcon: T,
          submitIcon: C,
          wrapAssignmentControl: E,
          renderInput: Et,
        })),
        (t[20] = d),
        (t[21] = a),
        (t[22] = l),
        (t[23] = r),
        (t[24] = o),
        (t[25] = s),
        (t[26] = c),
        (t[27] = E),
        (t[28] = S),
        (t[29] = D))
      : (D = t[29]),
    D
  );
}
function Et(e) {
  return (0, Y.jsx)(yt, { ...e });
}
var Dt, Y;
function Ot() {
  return (Ot = e(() => {
    ((Dt = pe()), fe(), qe(), h(), C(), ge(), y(), Ct(), (Y = V()));
  }))();
}
function kt(e) {
  let t = e.comments[0];
  return t != null && (jt.test(t.text) || Ze(t.author));
}
function At(e, t) {
  let n =
    e.artifactKind === `workbook` ? ut(e.target) : ct(e.target, e.markerPoint);
  return {
    threadId: e.threadId,
    artifactKind: e.artifactKind,
    assignedToChatGpt: !0,
    body: t,
    label: e.label,
    target: n,
  };
}
var jt;
function Mt() {
  return (Mt = e(() => {
    (lt(), (jt = /^@ChatGPT(?:\s|$)/u));
  }))();
}
function Nt(e) {
  let t = (0, Rt.c)(67),
    {
      thread: r,
      borderless: i,
      preview: a,
      isPending: o,
      isSelected: s,
      isUnread: c,
      onDelete: l,
      onHover: u,
      onReply: d,
      onResolve: f,
      onSelect: p,
    } = e,
    h = i !== void 0 && i,
    g = a !== void 0 && a,
    _ = o !== void 0 && o,
    y = s !== void 0 && s,
    b = c !== void 0 && c,
    x = w(),
    S = n() ? 0 : 150 / 1e3,
    C;
  t[0] === S
    ? (C = t[1])
    : ((C = { duration: S, ease: ee }), (t[0] = S), (t[1] = C));
  let E, D, O;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = {
        assistant: (0, X.jsx)(Pe, { className: `size-3` }),
        viewer: (0, X.jsx)(ne, {
          "aria-hidden": !1,
          legacyIcon: We,
          asset16: U,
          legacyClassName: `icon-2xs`,
        }),
        resolve: (0, X.jsx)(v, {}),
        delete: (0, X.jsx)(oe, {}),
        menu: (0, X.jsx)(B, {}),
      }),
      (O = (0, X.jsx)(m, {
        id: `artifactComments.assistantName`,
        defaultMessage: `ChatGPT`,
        description: `Name of the ChatGPT assistant responding inside an artifact comment thread; leave the product name unchanged`,
      })),
      (E = (0, X.jsx)(m, {
        id: `artifactComments.thinking`,
        defaultMessage: `Thinking`,
        description: `Status shown while ChatGPT is responding to one artifact comment thread`,
      })),
      (t[2] = E),
      (t[3] = D),
      (t[4] = O))
    : ((E = t[2]), (D = t[3]), (O = t[4]));
  let k;
  t[5] === x
    ? (k = t[6])
    : ((k = x.formatMessage({
        id: `artifactComments.deletedComment`,
        defaultMessage: `Comment deleted`,
        description: `Placeholder replacing the text of an individually deleted comment in an artifact comment thread`,
      })),
      (t[5] = x),
      (t[6] = k));
  let A;
  t[7] === x
    ? (A = t[8])
    : ((A = x.formatMessage({
        id: `artifactComments.edited`,
        defaultMessage: `edited`,
        description: `Label beside an artifact comment's timestamp indicating that its text was edited`,
      })),
      (t[7] = x),
      (t[8] = A));
  let j;
  t[9] === x
    ? (j = t[10])
    : ((j = x.formatMessage({
        id: `artifactComments.unreadReply`,
        defaultMessage: `New ChatGPT reply`,
        description: `Accessible label for the blue dot identifying an unread assistant reply on an artifact comment`,
      })),
      (t[9] = x),
      (t[10] = j));
  let M;
  t[11] !== x || t[12] !== r.label
    ? ((M = x.formatMessage(
        {
          id: `artifactComments.resolveThread`,
          defaultMessage: `Resolve comment on {target}`,
          description: `Accessible label for resolving an artifact comment thread and moving it into the resolved section`,
        },
        { target: r.label },
      )),
      (t[11] = x),
      (t[12] = r.label),
      (t[13] = M))
    : (M = t[13]);
  let N;
  t[14] === x
    ? (N = t[15])
    : ((N = x.formatMessage({
        id: `artifactComments.deleteComment`,
        defaultMessage: `Delete comment`,
        description: `Menu action that permanently deletes this artifact comment thread and its replies`,
      })),
      (t[14] = x),
      (t[15] = N));
  let P;
  t[16] === x
    ? (P = t[17])
    : ((P = x.formatMessage({
        id: `artifactComments.threadActions`,
        defaultMessage: `Comment actions`,
        description: `Accessible label for the menu of actions on an artifact comment thread`,
      })),
      (t[16] = x),
      (t[17] = P));
  let F;
  t[18] !== k ||
  t[19] !== A ||
  t[20] !== j ||
  t[21] !== M ||
  t[22] !== N ||
  t[23] !== P
    ? ((F = {
        assistantName: O,
        thinking: E,
        deletedComment: k,
        edited: A,
        unread: j,
        resolve: M,
        delete: N,
        menu: P,
      }),
      (t[18] = k),
      (t[19] = A),
      (t[20] = j),
      (t[21] = M),
      (t[22] = N),
      (t[23] = P),
      (t[24] = F))
    : (F = t[24]);
  let I;
  t[25] !== f || t[26] !== r.threadId
    ? ((I = f == null ? void 0 : () => f(r.threadId)),
      (t[25] = f),
      (t[26] = r.threadId),
      (t[27] = I))
    : (I = t[27]);
  let L;
  t[28] !== l || t[29] !== r.threadId
    ? ((L = l == null ? void 0 : () => l(r.threadId)),
      (t[28] = l),
      (t[29] = r.threadId),
      (t[30] = L))
    : (L = t[30]);
  let R;
  t[31] === r.artifactKind
    ? (R = t[32])
    : ((R =
        r.artifactKind === `presentation` &&
        (0, X.jsx)(m, {
          id: `artifactComments.powerPointComment`,
          defaultMessage: `PowerPoint comment`,
          description: `Label identifying a comment stored in the PowerPoint presentation file; leave the product name PowerPoint unchanged`,
        })),
      (t[31] = r.artifactKind),
      (t[32] = R));
  let z;
  t[33] === r.artifactKind
    ? (z = t[34])
    : ((z =
        r.artifactKind === `workbook` &&
        (0, X.jsx)(m, {
          id: `artifactComments.excelComment`,
          defaultMessage: `Excel comment`,
          description: `Label identifying a comment stored in the Excel spreadsheet file; leave the product name Excel unchanged`,
        })),
      (t[33] = r.artifactKind),
      (t[34] = z));
  let V;
  t[35] !== R || t[36] !== z
    ? ((V = (0, X.jsxs)(X.Fragment, { children: [R, z] })),
      (t[35] = R),
      (t[36] = z),
      (t[37] = V))
    : (V = t[37]);
  let H;
  t[38] !== x || t[39] !== r.label
    ? ((H = x.formatMessage(
        {
          id: `artifactComments.selectThread`,
          defaultMessage: `Open comment on {target}`,
          description: `Accessible label for selecting an artifact comment and navigating to its anchored element`,
        },
        { target: r.label },
      )),
      (t[38] = x),
      (t[39] = r.label),
      (t[40] = H))
    : (H = t[40]);
  let W;
  t[41] !== x || t[42] !== r.label
    ? ((W = x.formatMessage(
        {
          id: `artifactComments.selectThreadReplies`,
          defaultMessage: `Open replies on {target}`,
          description: `Open an artifact comment's replies and navigate to their anchored target`,
        },
        { target: r.label },
      )),
      (t[41] = x),
      (t[42] = r.label),
      (t[43] = W))
    : (W = t[43]);
  let G;
  t[44] !== _ || t[45] !== d || t[46] !== r
    ? ((G =
        d == null
          ? void 0
          : (0, X.jsx)(Tt, {
              mode: `reply`,
              disabled: _,
              initialAssignedToChatGpt: kt(r),
              onSubmit: (e) => {
                let { body: t, assignedToChatGpt: n } = e;
                return !_ && d(r.threadId, t, n);
              },
            })),
      (t[44] = _),
      (t[45] = d),
      (t[46] = r),
      (t[47] = G))
    : (G = t[47]);
  let K;
  t[48] !== h ||
  t[49] !== _ ||
  t[50] !== y ||
  t[51] !== b ||
  t[52] !== u ||
  t[53] !== p ||
  t[54] !== g ||
  t[55] !== F ||
  t[56] !== I ||
  t[57] !== L ||
  t[58] !== V ||
  t[59] !== H ||
  t[60] !== W ||
  t[61] !== G ||
  t[62] !== r
    ? ((K = (0, X.jsx)(Qe, {
        thread: r,
        borderless: h,
        preview: g,
        isSelected: y,
        isUnread: b,
        isPending: _,
        icons: D,
        labels: F,
        renderDeleteMenu: Lt,
        onResolve: I,
        onDelete: L,
        formatTimestamp: It,
        onHover: u,
        onSelect: p,
        sourceLabel: V,
        selectLabel: H,
        selectRepliesLabel: W,
        repliesToggleLabel: Ft,
        renderMetadata: Pt,
        replyComposer: G,
      })),
      (t[48] = h),
      (t[49] = _),
      (t[50] = y),
      (t[51] = b),
      (t[52] = u),
      (t[53] = p),
      (t[54] = g),
      (t[55] = F),
      (t[56] = I),
      (t[57] = L),
      (t[58] = V),
      (t[59] = H),
      (t[60] = W),
      (t[61] = G),
      (t[62] = r),
      (t[63] = K))
    : (K = t[63]);
  let te;
  return (
    t[64] !== K || t[65] !== C
      ? ((te = (0, X.jsx)(T.div, {
          className: `comment-typography`,
          layout: `position`,
          transition: C,
          children: K,
        })),
        (t[64] = K),
        (t[65] = C),
        (t[66] = te))
      : (te = t[66]),
    te
  );
}
function Pt(e) {
  let { authorName: t, relativeTime: n, author: r, timestamp: i } = e;
  return (0, X.jsx)(m, {
    id: `artifactComments.commentAuthorMetadata`,
    defaultMessage: `<author>{authorName}</author> <timestamp>{relativeTime}</timestamp>`,
    description: `Stored author name and relative timestamp shown together on an artifact comment, including the author's name when the current viewer wrote the comment`,
    values: { authorName: t, relativeTime: n, author: r, timestamp: i },
  });
}
function Ft(e, t) {
  return e
    ? (0, X.jsx)(m, {
        id: `artifactComments.hideReplies`,
        defaultMessage: `Hide replies`,
        description: `Collapse older replies, keeping the original artifact comment and latest reply visible`,
      })
    : (0, X.jsx)(m, {
        id: `artifactComments.showReplies`,
        defaultMessage: `{count, plural, one {Show # reply} other {Show # replies}}`,
        description: `Expand the counted older replies between the original artifact comment and the latest reply`,
        values: { count: t },
      });
}
function It(e) {
  return (0, X.jsx)(Ve, { dateString: e }, `artifact-comment-relative-time`);
}
function Lt(e) {
  let { trigger: t, onDelete: n, label: r } = e;
  return (0, X.jsx)(le, {
    triggerButton: t,
    contentWidth: `sidebar`,
    children: (0, X.jsx)(R.Item, { onSelect: n, children: r }),
  });
}
var Rt, X;
function zt() {
  return (zt = e(() => {
    ((Rt = pe()),
      I(),
      Je(),
      _e(),
      h(),
      ce(),
      Ne(),
      ge(),
      F(),
      ye(),
      Ge(),
      ze(),
      s(),
      r(),
      Ot(),
      Mt(),
      (X = V()));
  }))();
}
function Bt(e) {
  let t = (0, Gt.c)(39),
    {
      threads: n,
      embedded: r,
      selectedThreadId: i,
      unreadThreadIds: a,
      pendingThreadIds: o,
      onSelect: s,
      onHover: c,
      onDelete: l,
      onDeleteAll: d,
      onReply: p,
      onResolve: h,
      onClose: g,
    } = e,
    _ = r !== void 0 && r,
    v = i === void 0 ? null : i,
    y = w(),
    b;
  t[0] === y
    ? (b = t[1])
    : ((b = y.formatMessage({
        id: `artifactComments.close`,
        defaultMessage: `Close comments`,
        description: `Accessible label for the button that closes the artifact comments sidebar`,
      })),
      (t[0] = y),
      (t[1] = b));
  let x = b,
    S;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Z.jsx)(m, {
        id: `artifactComments.deleteAllResolved`,
        defaultMessage: `Delete all`,
        description: `Action that permanently deletes every resolved artifact comment thread`,
      })),
      (t[2] = S))
    : (S = t[2]);
  let C = S,
    T;
  t[3] === y
    ? (T = t[4])
    : ((T = y.formatMessage({
        id: `artifactComments.filterLabel`,
        defaultMessage: `Filter comments`,
        description: `Accessible label for the menu that filters artifact comments by open or resolved status`,
      })),
      (t[3] = y),
      (t[4] = T));
  let E = T,
    D;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Z.jsx)(m, {
        id: `artifactComments.filterOpen`,
        defaultMessage: `Open`,
        description: `Filter option showing artifact comment threads that have not been resolved`,
      })),
      (t[5] = D))
    : (D = t[5]);
  let O = D,
    k;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(m, {
        id: `artifactComments.filterResolved`,
        defaultMessage: `Resolved`,
        description: `Filter option showing resolved artifact comment threads`,
      })),
      (t[6] = k))
    : (k = t[6]);
  let j = k,
    M;
  t[7] === y
    ? (M = t[8])
    : ((M = y.formatMessage({
        id: `artifactComments.sidebarLabel`,
        defaultMessage: `Artifact comments`,
        description: `Accessible label for the sidebar containing native file comments and persistent ChatGPT comments on the open artifact; leave the product name ChatGPT unchanged`,
      })),
      (t[7] = y),
      (t[8] = M));
  let N;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Z.jsx)(m, {
        id: `artifactComments.heading`,
        defaultMessage: `Comments`,
        description: `Heading of the sidebar containing native file comments and persistent ChatGPT comments on the open artifact; leave the product name ChatGPT unchanged`,
      })),
      (t[9] = N))
    : (N = t[9]);
  let P, F, I, L, R;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Z.jsx)(m, {
        id: `artifactComments.empty`,
        defaultMessage: `No comments yet`,
        description: `Empty state shown when the open artifact has no native file comments or persistent ChatGPT comment threads; leave the product name ChatGPT unchanged`,
      })),
      (F = (0, Z.jsx)(m, {
        id: `artifactComments.emptyDescription`,
        defaultMessage: `Select text or objects to add a comment`,
        description: `Instructions in the empty artifact comments sidebar explaining how to add the first comment`,
      })),
      (I = (0, Z.jsx)(m, {
        id: `artifactComments.filteredEmpty`,
        defaultMessage: `Adjust filters to see comments`,
        description: `Empty state when existing artifact comment threads do not match the selected open or resolved filter`,
      })),
      (L = (0, Z.jsx)(m, {
        id: `artifactComments.showAllOpenThreads`,
        defaultMessage: `Show all open threads`,
        description: `Button that changes the artifact comments filter to show unresolved threads`,
      })),
      (R = (0, Z.jsx)(m, {
        id: `artifactComments.showResolvedThreads`,
        defaultMessage: `Show resolved threads`,
        description: `Button that changes the artifact comments filter to show resolved threads when no open threads remain`,
      })),
      (t[10] = P),
      (t[11] = F),
      (t[12] = I),
      (t[13] = L),
      (t[14] = R))
    : ((P = t[10]), (F = t[11]), (I = t[12]), (L = t[13]), (R = t[14]));
  let z;
  t[15] !== x || t[16] !== E || t[17] !== M
    ? ((z = {
        sidebar: M,
        heading: N,
        close: x,
        filter: E,
        open: O,
        empty: P,
        emptyDescription: F,
        filteredEmpty: I,
        showOpen: L,
        showResolved: R,
        resolved: j,
        resolvedCount: Wt,
        deleteAll: C,
      }),
      (t[15] = x),
      (t[16] = E),
      (t[17] = M),
      (t[18] = z))
    : (z = t[18]);
  let B, V;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, Z.jsx)(u, { "aria-hidden": !0, asset: A })),
      (V = (0, Z.jsx)(W, {})),
      (t[19] = B),
      (t[20] = V))
    : ((B = t[19]), (V = t[20]));
  let H;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (e) =>
        (0, Z.jsx)(f, {
          color: `ghostActive`,
          size: `inline`,
          onClick: e,
          children: C,
        })),
      (t[21] = H))
    : (H = t[21]);
  let U;
  t[22] !== l ||
  t[23] !== c ||
  t[24] !== p ||
  t[25] !== h ||
  t[26] !== s ||
  t[27] !== o ||
  t[28] !== v ||
  t[29] !== a
    ? ((U = (e) =>
        (0, Z.jsx)(Nt, {
          thread: e,
          isPending: e.status !== `resolved` && o?.has(e.threadId) === !0,
          isSelected: v === e.threadId,
          isUnread: e.status !== `resolved` && a?.has(e.threadId) === !0,
          onDelete: l,
          onHover: c,
          onReply: e.status === `resolved` ? void 0 : p,
          onResolve: e.status === `resolved` ? void 0 : h,
          onSelect: s,
        })),
      (t[22] = l),
      (t[23] = c),
      (t[24] = p),
      (t[25] = h),
      (t[26] = s),
      (t[27] = o),
      (t[28] = v),
      (t[29] = a),
      (t[30] = U))
    : (U = t[30]);
  let G;
  return (
    t[31] !== _ ||
    t[32] !== g ||
    t[33] !== d ||
    t[34] !== v ||
    t[35] !== z ||
    t[36] !== U ||
    t[37] !== n
      ? ((G = (0, Z.jsx)($e, {
          threads: n,
          selectedThreadId: v,
          embedded: _,
          labels: z,
          onClose: g,
          onDeleteAll: d,
          emptyIcon: B,
          filteredEmptyIcon: V,
          renderHeader: Ut,
          renderDeleteAllButton: H,
          renderChangeFilterButton: Ht,
          renderScrollContainer: Vt,
          renderThread: U,
        })),
        (t[31] = _),
        (t[32] = g),
        (t[33] = d),
        (t[34] = v),
        (t[35] = z),
        (t[36] = U),
        (t[37] = n),
        (t[38] = G))
      : (G = t[38]),
    G
  );
}
function Vt(e) {
  return (0, Z.jsx)(T.div, { ...e, layoutScroll: !0 });
}
function Ht(e) {
  return (0, Z.jsx)(f, { color: `outline`, size: `dialog`, ...e });
}
function Ut(e) {
  return (0, Z.jsx)(et, { ...e });
}
function Wt(e) {
  let { count: t, label: n } = e;
  return (0, Z.jsx)(m, {
    id: `artifactComments.resolvedCount`,
    defaultMessage: `<label>Resolved</label> · {count, number}`,
    description: `Toolbar label showing the number of resolved artifact comment threads; label styles the word Resolved with medium weight`,
    values: { count: t, label: n },
  });
}
var Gt, Z;
function Kt() {
  return (Kt = e(() => {
    ((Gt = pe()), N(), Ke(), _e(), h(), _(), C(), ge(), zt(), Xe(), (Z = V()));
  }))();
}
function qt(e) {
  let t = (0, Zt.c)(19),
    {
      available: n,
      target: r,
      accessoryOwnerId: o,
      onChatGptSubmit: s,
      reviewTools: c,
      children: l,
    } = e,
    u = n === void 0 || n,
    d = te(a),
    f = w(),
    p = P(at, r),
    m = O(`1246162292`),
    h = u && m,
    g = (0, Q.useContext)(i),
    _ = g?.accountId ?? null,
    v = g?.userId ?? null,
    y;
  t[0] !== _ || t[1] !== v
    ? ((y = { accountId: _, userId: v }), (t[0] = _), (t[1] = v), (t[2] = y))
    : (y = t[2]);
  let b;
  t[3] === h ? (b = t[4]) : ((b = { enabled: h }), (t[3] = h), (t[4] = b));
  let { data: x } = P(Le, y, b),
    S =
      h && g?.userId != null
        ? {
            displayName: x?.name?.trim() || g.email || g.userId,
            userId: g.userId,
            providerId: `openai`,
            email: g.email,
          }
        : void 0,
    C = (0, Q.useRef)(null),
    T = (0, Q.useRef)(new Set()),
    [E, D] = (0, Q.useState)(Xt),
    k = () => {
      D(new Set(Array.from(T.current, Yt)));
    },
    A;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = []), (t[5] = A))
    : (A = t[5]);
  let [M, N] = (0, Q.useState)(A),
    F = P(rt, o),
    I = F?.accessory === `comments` && F.phase === `open`,
    L;
  t[6] !== o || t[7] !== d
    ? ((L = (e) => {
        e ? tt(d, o, `comments`) : nt(d, o, `comments`);
      }),
      (t[6] = o),
      (t[7] = d),
      (t[8] = L))
    : (L = t[8]);
  let R = L,
    [z, B] = (0, Q.useState)(null),
    V;
  t[9] !== d || t[10] !== r
    ? ((V = (e) => {
        r != null &&
          He(d, r.threadId, (t) => {
            let n = t.filter((t) => {
              let n = t.localArtifactCommentContext;
              return n?.commentThreadId === e
                ? `pageId` in r
                  ? n.pageId !== r.pageId
                  : `artifactRef` in r
                    ? n.artifactRef !== r.artifactRef
                    : n.path !== r.path
                : !0;
            });
            return n.length === t.length ? t : n;
          });
      }),
      (t[9] = d),
      (t[10] = r),
      (t[11] = V))
    : (V = t[11]);
  let H = V,
    U = async (e) => {
      for (let t of T.current)
        t.threadId === e && (t.abort.abort(), T.current.delete(t));
      k();
      let t = d.get(ot, r).get(e);
      if (r == null || t == null) return !0;
      try {
        if (d.get(Ae, r.threadId)) {
          let t = d.get(Re, r.threadId);
          if (
            (t != null &&
              (await Ee(
                d,
                r.threadId,
                f.formatMessage({
                  id: `artifactReviewBar.stopFailed`,
                  defaultMessage: `Could not stop this turn`,
                  description: `Error shown when stopping the conversation turn for an artifact review fails`,
                }),
                { expectedStreamRequestId: t },
              )),
            !d.get(ot, r).has(e))
          )
            return !0;
        } else
          return (
            await be(d, {
              conversationId: r.threadId,
              hostId: r.hostId,
              initiatedBy: `user`,
              expectedTurnId: t,
            }),
            !0
          );
      } catch {}
      return (
        d.get(j).danger(
          f.formatMessage({
            id: `artifactReviewBar.stopFailed`,
            defaultMessage: `Could not stop this turn`,
            description: `Error shown when stopping the conversation turn for an artifact review fails`,
          }),
          { errorAnalytics: { toastId: `artifactReviewBar.stopFailed` } },
        ),
        !1
      );
    },
    W = async (e) => {
      let t = C.current;
      t != null && (await U(e)) && t.deleteCommentThread(e) && H(e);
    },
    G = async (e) => {
      (await U(e)) && C.current?.resolveCommentThread(e, S) && H(e);
    },
    ee = async (e) => {
      if ((B(e.threadId), !e.assignedToChatGpt)) return;
      let t = { threadId: e.threadId, abort: new AbortController() };
      (T.current.add(t), k());
      let n = !1;
      try {
        await s?.(e, t.abort.signal);
      } catch {
        n = !0;
      }
      (T.current.delete(t) && k(),
        n &&
          !t.abort.signal.aborted &&
          d.get(j).danger(
            f.formatMessage({
              id: `artifactComments.readFailed`,
              defaultMessage: `Could not send this comment. Please try again`,
              description: `Error when the editor cannot read the native comment for submission to chat`,
            }),
            { errorAnalytics: { toastId: `artifactComments.readFailed` } },
          ));
    },
    K;
  t[12] === R
    ? (K = t[13])
    : ((K = (e) => {
        (B(e), e != null && R(!0));
      }),
      (t[12] = R),
      (t[13] = K));
  let ne = K,
    re =
      S == null
        ? null
        : (0, $.jsx)(Bt, {
            embedded: !0,
            threads: M,
            pendingThreadIds: new Set([...p, ...E]),
            selectedThreadId: z,
            onSelect: ne,
            onReply: (e, t, n) => {
              let r = M.find((t) => t.threadId === e);
              return r == null ||
                !C.current?.replyToCommentThread(
                  e,
                  n && !jt.test(t) ? `@ChatGPT ${t}` : t,
                  S,
                )
                ? !1
                : (n && ee(At(r, t)), !0);
            },
            onResolve: (e) => void G(e),
            onDelete: (e) => void W(e),
            onDeleteAll: () => {
              for (let e of M) e.status === `resolved` && W(e.threadId);
            },
            onClose: () => R(!1),
          }),
    ie;
  t[14] !== o || t[15] !== d
    ? ((ie = (e) => {
        e ? tt(d, o, `properties`) : nt(d, o, `properties`);
      }),
      (t[14] = o),
      (t[15] = d),
      (t[16] = ie))
    : (ie = t[16]);
  let ae = l({
      accessoryPanelOpen: F?.phase === `open`,
      inspectorPanel: {
        open: F?.accessory === `properties` && F.phase === `open`,
        onOpenChange: ie,
      },
      reviewTools:
        S == null
          ? c
          : {
              ...c,
              annotation: {
                ...c.annotation,
                enabled: !0,
                createCommentThreads: !0,
                commentAuthor: S,
                renderCommentComposer: Jt,
                onCommentDraftOpen: () => B(null),
                onCommentSubmitted: (e) => void ee(e),
              },
            },
      commentsControl:
        S == null ? void 0 : (0, $.jsx)(Ie, { open: I, onOpenChange: R }),
      commentsSidebarOpen: I,
      onCommentsSidebarOpenChange: R,
      commentsSidebarContent: re,
      panelProps: {
        commentThreadsEnabled: S != null,
        commentControllerRef: C,
        onCommentThreadsChange: N,
        selectedCommentThreadId: z,
        onSelectedCommentThreadChange: ne,
      },
    }),
    oe;
  return (
    t[17] === ae
      ? (oe = t[18])
      : ((oe = (0, $.jsx)($.Fragment, { children: ae })),
        (t[17] = ae),
        (t[18] = oe)),
    oe
  );
}
function Jt(e) {
  return (0, $.jsx)(wt, { composer: e });
}
function Yt(e) {
  let { threadId: t } = e;
  return t;
}
function Xt() {
  return new Set();
}
var Zt, Q, $;
function Qt() {
  return (Qt = e(() => {
    ((Zt = pe()),
      H(),
      (Q = z()),
      h(),
      Ue(),
      c(),
      Fe(),
      je(),
      it(),
      Ce(),
      Oe(),
      E(),
      l(),
      o(),
      Ot(),
      st(),
      Mt(),
      Kt(),
      we(),
      ($ = V()));
  }))();
}
export { ft as a, dt as i, Qt as n, pt as o, vt as r, qt as t };
//# sourceMappingURL=artifact-comments-9b1a25bcef22.js.map
