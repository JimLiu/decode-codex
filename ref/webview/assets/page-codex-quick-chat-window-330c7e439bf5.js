import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dqt as t,
  GJt as n,
  KJt as r,
  KNt as i,
  Kbt as a,
  ME as o,
  Nin as s,
  Oin as c,
  P7t as l,
  PE as u,
  QT as d,
  Rin as f,
  Ryt as p,
  Uyt as m,
  XT as h,
  Z9 as g,
  ZA as _,
  Zyt as v,
  _7t as y,
  axt as b,
  b7t as x,
  cC as S,
  cE as C,
  cfn as w,
  eln as T,
  f7t as E,
  lE as ee,
  lj as te,
  m7t as ne,
  oC as re,
  pC as D,
  r6 as O,
  sfn as k,
  vtt as A,
  y7t as j,
} from "./app-shared-122c56612a72.js";
import {
  $In as ie,
  AFn as ae,
  BJ as M,
  Ecn as oe,
  Fg as se,
  GIn as ce,
  HIn as le,
  KZ as ue,
  Ocn as de,
  Pg as fe,
  Tcn as pe,
  Ucn as N,
  Wxn as P,
  YZ as F,
  Zin as me,
  bcn as he,
  fR as ge,
  gIn as I,
  hR as _e,
  iAn as ve,
  kFn as L,
  mIn as ye,
  nQ as be,
  pR as xe,
  ran as R,
  uAn as Se,
  uR as z,
  vR as B,
  wcn as Ce,
  xR as we,
  yR as Te,
  zJ as Ee,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ct as De,
  Dm as Oe,
  Ef as ke,
  Om as Ae,
  Ot as V,
  Sa as H,
  St as je,
  Xt as Me,
  Zt as U,
  ba as W,
  km as G,
  wf as K,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as Ne,
  f as Pe,
  n as Fe,
  o as Ie,
  p as q,
  s as J,
} from "./local-conversation-thread-f2e68fdfadf8.js";
import {
  n as Y,
  t as Le,
} from "./use-chatgpt-composer-controller-2efee23098d6.js";
import {
  n as Re,
  t as ze,
} from "./pending-local-conversation-thread-f0ce5fec8997.js";
import {
  n as Be,
  t as Ve,
} from "./realtime-voice-launch-surface-f33904a53302.js";
import {
  a as He,
  i as Ue,
  n as We,
  o as Ge,
  r as Ke,
  t as qe,
} from "./quick-chat-floating-surface-f2c2239cbc8a.js";
import { n as Je, t as Ye } from "./thread-scroll-layout-a27e9b1586cc.js";
import {
  n as Xe,
  t as Ze,
} from "./use-resume-conversation-if-needed-557460b8cd01.js";
import {
  i as Qe,
  n as $e,
  r as et,
  t as tt,
} from "./composer-provider-f0b84800cae5.js";
import {
  n as nt,
  t as rt,
} from "./chatgpt-conversation-transcript-bc27a3ace85b.js";
import { n as it, t as at } from "./prompt-chat-dc6ffbe90b0d.js";
import { n as ot, r as st, t as ct } from "./state-7ae701afe565.js";
import {
  n as lt,
  t as ut,
} from "./page-codex-quick-chat-composer-e20ac464e72b.js";
function dt(e) {
  let t = (0, pt.c)(33),
    { companionId: n, selectedId: r, title: i, onSelect: a, onNewTask: c } = e,
    l = f(),
    u = j(ot),
    d = j(st),
    p;
  t[0] === l
    ? (p = t[1])
    : ((p = l.formatMessage({
        id: `codex.page.chat.switchTask`,
        defaultMessage: `Switch Page task`,
        description: `Open the list of your tasks linked to this Page`,
      })),
      (t[0] = l),
      (t[1] = p));
  let m;
  t[2] === d
    ? (m = t[3])
    : ((m = (0, X.jsx)(Ee, { statusState: d })), (t[2] = d), (t[3] = m));
  let h;
  t[4] === i
    ? (h = t[5])
    : ((h = (0, X.jsx)(`span`, { className: `truncate`, children: i })),
      (t[4] = i),
      (t[5] = h));
  let _;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, X.jsx)(O, {})), (t[6] = _))
    : (_ = t[6]);
  let v;
  t[7] !== p || t[8] !== m || t[9] !== h
    ? ((v = (0, X.jsxs)(o, {
        className: `max-w-full min-w-0`,
        color: `ghostSecondary`,
        size: `toolbar`,
        "aria-label": p,
        children: [m, h, _],
      })),
      (t[7] = p),
      (t[8] = m),
      (t[9] = h),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] !== n || t[12] !== a || t[13] !== r
    ? ((y =
        n == null
          ? (0, X.jsx)(S.Item, {
              isActive: r == null,
              onSelect: () => a(null),
              children: (0, X.jsx)(s, {
                id: `codex.page.chat.pageChat`,
                defaultMessage: `Page chat`,
                description: `Return to the original draft chat for this Page`,
              }),
            })
          : null),
      (t[11] = n),
      (t[12] = a),
      (t[13] = r),
      (t[14] = y))
    : (y = t[14]);
  let b;
  if (t[15] !== u || t[16] !== a || t[17] !== r) {
    let e;
    (t[19] !== a || t[20] !== r
      ? ((e = (e) =>
          (0, X.jsx)(
            ft,
            { id: e, selected: e === r, onSelect: () => a(e) },
            e,
          )),
        (t[19] = a),
        (t[20] = r),
        (t[21] = e))
      : (e = t[21]),
      (b = u.map(e)),
      (t[15] = u),
      (t[16] = a),
      (t[17] = r),
      (t[18] = b));
  } else b = t[18];
  let x;
  t[22] !== y || t[23] !== b
    ? ((x = (0, X.jsxs)(S.Section, { children: [y, b] })),
      (t[22] = y),
      (t[23] = b),
      (t[24] = x))
    : (x = t[24]);
  let C;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, X.jsx)(S.Separator, {})), (t[25] = C))
    : (C = t[25]);
  let w;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, X.jsx)(s, {
        id: `codex.page.chat.newChat`,
        defaultMessage: `New chat`,
        description: `Start a new chat with this Page`,
      })),
      (t[26] = w))
    : (w = t[26]);
  let T;
  t[27] === c
    ? (T = t[28])
    : ((T = (0, X.jsx)(S.Item, { LeftIcon: g, onSelect: c, children: w })),
      (t[27] = c),
      (t[28] = T));
  let E;
  return (
    t[29] !== T || t[30] !== v || t[31] !== x
      ? ((E = (0, X.jsxs)(re, {
          contentWidth: `panel`,
          triggerButton: v,
          children: [x, C, T],
        })),
        (t[29] = T),
        (t[30] = v),
        (t[31] = x),
        (t[32] = E))
      : (E = t[32]),
    E
  );
}
function ft(e) {
  let t = (0, pt.c)(13),
    { id: n, selected: r, onSelect: i } = e,
    a = y(Ae, n),
    o = y(Oe, n),
    c = j(be),
    l;
  t[0] !== c || t[1] !== n
    ? ((l =
        c?.kind === `codex`
          ? c.linkedTasks?.find((e) => e.conversationId === n)?.title
          : void 0),
      (t[0] = c),
      (t[1] = n),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    d;
  t[3] === o
    ? (d = t[4])
    : ((d = (0, X.jsx)(Ee, { statusState: o })), (t[3] = o), (t[4] = d));
  let f;
  t[5] !== u || t[6] !== a
    ? ((f =
        a ||
        u ||
        (0, X.jsx)(s, {
          id: `quickChat.mainConversation`,
          defaultMessage: `Chat`,
          description: `Fallback title for the task's main conversation in the floating chat`,
        })),
      (t[5] = u),
      (t[6] = a),
      (t[7] = f))
    : (f = t[7]);
  let p;
  return (
    t[8] !== i || t[9] !== r || t[10] !== d || t[11] !== f
      ? ((p = (0, X.jsx)(S.Item, {
          isActive: r,
          leftIcon: d,
          textOverflow: `fade`,
          onSelect: i,
          children: f,
        })),
        (t[8] = i),
        (t[9] = r),
        (t[10] = d),
        (t[11] = f),
        (t[12] = p))
      : (p = t[12]),
    p
  );
}
var pt, X;
function mt() {
  return (mt = e(() => {
    ((pt = k()), E(), c(), F(), u(), D(), A(), G(), M(), ct(), (X = T()));
  }))();
}
function ht(e) {
  let t = (0, gt.c)(24),
    {
      taskMenu: n,
      animateChrome: r,
      hasTask: i,
      isChromeRevealed: a,
      isCompact: s,
      newTaskLabel: c,
      presentationToggleLabel: l,
      onMinimize: u,
      onNewTask: d,
      onTogglePresentation: f,
    } = e,
    p;
  t[0] !== s || t[1] !== u
    ? ((p = (0, Z.jsx)(Ue, { isCompact: s, onMinimize: u })),
      (t[0] = s),
      (t[1] = u),
      (t[2] = p))
    : (p = t[2]);
  let m;
  t[3] !== i || t[4] !== s || t[5] !== c || t[6] !== d || t[7] !== n
    ? ((m =
        n == null && i
          ? (0, Z.jsx)(h, {
              tooltipContent: c,
              delayOpen: !0,
              children: (0, Z.jsx)(o, {
                "aria-label": c,
                color: `ghostSecondary`,
                size: s ? `composer` : `toolbar`,
                uniform: !0,
                onClick: d,
                children: (0, Z.jsx)(g, {}),
              }),
            })
          : null),
      (t[3] = i),
      (t[4] = s),
      (t[5] = c),
      (t[6] = d),
      (t[7] = n),
      (t[8] = m))
    : (m = t[8]);
  let _;
  t[9] !== p || t[10] !== m || t[11] !== n
    ? ((_ = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 items-center gap-1`,
        children: [p, n, m],
      })),
      (t[9] = p),
      (t[10] = m),
      (t[11] = n),
      (t[12] = _))
    : (_ = t[12]);
  let v;
  t[13] !== i || t[14] !== s || t[15] !== f || t[16] !== l
    ? ((v = i
        ? (0, Z.jsx)(He, { isCompact: s, label: l, onTogglePresentation: f })
        : null),
      (t[13] = i),
      (t[14] = s),
      (t[15] = f),
      (t[16] = l),
      (t[17] = v))
    : (v = t[17]);
  let y;
  return (
    t[18] !== r || t[19] !== a || t[20] !== s || t[21] !== _ || t[22] !== v
      ? ((y = (0, Z.jsxs)(Ke, {
          animateChrome: r,
          isChromeRevealed: a,
          isCompact: s,
          children: [_, v],
        })),
        (t[18] = r),
        (t[19] = a),
        (t[20] = s),
        (t[21] = _),
        (t[22] = v),
        (t[23] = y))
      : (y = t[23]),
    y
  );
}
var gt, Z;
function _t() {
  return (_t = e(() => {
    ((gt = k()), u(), A(), d(), Ge(), (Z = T()));
  }))();
}
function vt(e) {
  let t = (0, bt.c)(16),
    { conversationId: n, disableSubmit: r, isVisible: i } = e,
    a = y(xt, n),
    o = j(H).status !== `hidden`,
    s;
  t[0] !== n || t[1] !== i
    ? ((s = i && (0, Q.jsx)(et, { conversationId: n })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = {}), (t[3] = c))
    : (c = t[3]);
  let l = !r && !o,
    u;
  t[4] !== n || t[5] !== i || t[6] !== a || t[7] !== l
    ? ((u = (0, Q.jsx)(`div`, {
        className: `flex min-h-full flex-1 flex-col px-4 pt-4`,
        children: (0, Q.jsx)(rt, {
          conversationId: n,
          renderMode: `conversation`,
          pendingSubmission: a,
          showRequestUserInputStatus: l,
          trackShownImpressions: i,
        }),
      })),
      (t[4] = n),
      (t[5] = i),
      (t[6] = a),
      (t[7] = l),
      (t[8] = u))
    : (u = t[8]);
  let d;
  t[9] !== i || t[10] !== u
    ? ((d = (0, Q.jsx)(Ye, {
        active: i,
        presentation: `compact`,
        preserveViewportOnContentGrowth: !0,
        scrollToBottomButton: c,
        children: u,
      })),
      (t[9] = i),
      (t[10] = u),
      (t[11] = d))
    : (d = t[11]);
  let f;
  return (
    t[12] !== o || t[13] !== s || t[14] !== d
      ? ((f = (0, Q.jsxs)(`div`, {
          className: `flex min-h-0 flex-1 flex-col`,
          inert: o,
          children: [s, d],
        })),
        (t[12] = o),
        (t[13] = s),
        (t[14] = d),
        (t[15] = f))
      : (f = t[15]),
    f
  );
}
function yt(e) {
  let t = (0, bt.c)(23),
    { conversationId: n, context: r, presentation: i } = e,
    a = f(),
    o;
  t[0] === n
    ? (o = t[1])
    : ((o = { conversationId: n }), (t[0] = n), (t[1] = o));
  let s = Y(o),
    c = j(H).status !== `hidden`,
    l;
  t[2] === r.pageContextDeveloperInstructions
    ? (l = t[3])
    : ((l = () => r.pageContextDeveloperInstructions),
      (t[2] = r.pageContextDeveloperInstructions),
      (t[3] = l));
  let u = ee(l),
    d;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Q.jsx)(je, {})), (t[4] = d))
    : (d = t[4]);
  let p;
  t[5] === i ? (p = t[6]) : ((p = V(i)), (t[5] = i), (t[6] = p));
  let m = `page:${r.sourceId}`,
    h = r.documentType ?? `page`,
    g;
  t[7] === h
    ? (g = t[8])
    : ((g = { turn_trigger: `page_prompt`, origin_page_document_type: h }),
      (t[7] = h),
      (t[8] = g));
  let _ = r.disableSubmit || c,
    v = i.isCompact,
    y;
  t[9] === a
    ? (y = t[10])
    : ((y = a.formatMessage({
        id: `codex.page.chat.placeholder`,
        defaultMessage: `Work with this page…`,
        description: `Placeholder in the floating Page chat composer`,
      })),
      (t[9] = a),
      (t[10] = y));
  let b = !i.isMinimized,
    x;
  return (
    t[11] !== s ||
    t[12] !== n ||
    t[13] !== u ||
    t[14] !== i.isCompact ||
    t[15] !== i.onSubmitStart ||
    t[16] !== y ||
    t[17] !== b ||
    t[18] !== p ||
    t[19] !== m ||
    t[20] !== g ||
    t[21] !== _
      ? ((x = (0, Q.jsxs)(Q.Fragment, {
          children: [
            d,
            (0, Q.jsx)(K, {
              children: (0, Q.jsx)(Me, {
                ...p,
                annotationSubmitTarget: m,
                autoPrepare: !1,
                composerController: s,
                composerLayoutMode: `auto-single-line`,
                conversationId: n,
                turnAttribution: g,
                disableAutoFocus: !0,
                disableSubmit: _,
                getAdditionalUserContext: u,
                hideSecondaryControls: v,
                isPrimaryComposer: !1,
                placeholder: y,
                showError: !0,
                showLockdownSlashCommand: !0,
                surfaceVariant: `inline`,
                trackShownImpressions: b,
                onSubmitAccepted: i.onSubmitStart,
              }),
            }),
          ],
        })),
        (t[11] = s),
        (t[12] = n),
        (t[13] = u),
        (t[14] = i.isCompact),
        (t[15] = i.onSubmitStart),
        (t[16] = y),
        (t[17] = b),
        (t[18] = p),
        (t[19] = m),
        (t[20] = g),
        (t[21] = _),
        (t[22] = x))
      : (x = t[22]),
    x
  );
}
var bt, Q, xt;
function St() {
  return (St = e(() => {
    ((bt = k()),
      E(),
      c(),
      U(),
      N(),
      nt(),
      Qe(),
      Le(),
      ke(),
      r(),
      Je(),
      C(),
      De(),
      W(),
      (Q = T()),
      (xt = l(n, (e, { get: t }) =>
        t(he, e)
          ? {
              attachments: t(Ce, e),
              commentAttachments: t(pe, e),
              prompt: t(oe, e),
              selectedTextAttachments: t(de, e),
            }
          : null,
      )));
  }))();
}
function Ct(e) {
  let r = (0, wt.c)(102),
    { context: i, session: a } = e,
    o = ne(n),
    s = f(),
    c;
  r[0] !== a.accountId || r[1] !== a.sourceId
    ? ((c = { accountId: a.accountId, sourceId: a.sourceId }),
      (r[0] = a.accountId),
      (r[1] = a.sourceId),
      (r[2] = c))
    : (c = r[2]);
  let l = c,
    u = y(we, l),
    d = u.selection?.kind === `chatgpt` ? u.selection : null,
    m = y(ve, d?.conversationId ?? null),
    h = (0, Tt.useRef)(null),
    g;
  r[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = () => () => {
        (h.current?.dispose(), (h.current = null));
      }),
      (r[3] = g))
    : (g = r[3]);
  let _;
  (r[4] !== i.documentType ||
  r[5] !== a.accountId ||
  r[6] !== a.clientThreadId ||
  r[7] !== a.pageId ||
  r[8] !== a.sourceId
    ? ((_ = [
        a.accountId,
        a.pageId,
        a.sourceId,
        a.clientThreadId,
        i.documentType,
      ]),
      (r[4] = i.documentType),
      (r[5] = a.accountId),
      (r[6] = a.clientThreadId),
      (r[7] = a.pageId),
      (r[8] = a.sourceId),
      (r[9] = _))
    : (_ = r[9]),
    (0, Tt.useLayoutEffect)(g, _));
  let S;
  r[10] !== l || r[11] !== o
    ? ((S = (e) => {
        o.set(we, l, (t) => ({ ...t, isMinimized: e }));
      }),
      (r[10] = l),
      (r[11] = o),
      (r[12] = S))
    : (S = r[12]);
  let C = S,
    w = j(xe),
    T = j(ot),
    E = j(st),
    ee = u.selection?.kind === `local` ? u.selection.conversationId : null,
    re = y(v, a.clientThreadId),
    D = a.conversationId ?? re,
    O = ee ?? D,
    k;
  r[13] !== D || r[14] !== O || r[15] !== a.clientThreadId
    ? ((k = O != null && O !== D ? p(O) : a.clientThreadId),
      (r[13] = D),
      (r[14] = O),
      (r[15] = a.clientThreadId),
      (r[16] = k))
    : (k = r[16]);
  let A = k,
    ie = y(Ae, O),
    M = d?.title || ie || a.title,
    oe;
  r[17] !== o || r[18] !== a.pageId || r[19] !== a.sourceId
    ? ((oe = () => {
        (_e(o, a.sourceId), Te(o, a.pageId, null));
        let e = o.get(ue);
        e?.sourceId === a.sourceId && me(e.clientThreadId);
      }),
      (r[17] = o),
      (r[18] = a.pageId),
      (r[19] = a.sourceId),
      (r[20] = oe))
    : (oe = r[20]);
  let se = oe,
    de;
  r[21] === O
    ? (de = r[22])
    : ((de = O == null ? null : { hostId: t, threadId: O }),
      (r[21] = O),
      (r[22] = de));
  let pe = y(b, de),
    N = y(ae, ee == null && (pe?.length ?? 0) === 0 ? a.clientThreadId : null),
    P = N == null ? O : null,
    F = d != null || P != null || N != null,
    he = F || T.length > 0,
    {
      isResuming: I,
      hasResumeFailed: L,
      isUnavailable: R,
      isWriterConflict: z,
      retryResume: B,
    } = Xe(P),
    Ce;
  r[23] !== A || r[24] !== P
    ? ((Ce = ce(P, `main`, null, A)), (r[23] = A), (r[24] = P), (r[25] = Ce))
    : (Ce = r[25]);
  let Ee = Ce,
    De = y(te, P),
    Oe;
  r[26] === s
    ? (Oe = r[27])
    : ((Oe = s.formatMessage({
        id: `quickChat.newPageTask`,
        defaultMessage: `New chat`,
        description: `Action for clearing the Page companion so the next message starts a new task while keeping the previous task`,
      })),
      (r[26] = s),
      (r[27] = Oe));
  let ke = Oe,
    V;
  r[28] !== P || r[29] !== d
    ? ((V =
        P == null || d != null
          ? null
          : (0, $.jsx)(fe, {
              artifactSessionResults: !0,
              conversationId: P,
              hostId: t,
            })),
      (r[28] = P),
      (r[29] = d),
      (r[30] = V))
    : (V = r[30]);
  let H;
  r[31] !== Ee || r[32] !== d
    ? ((H =
        d == null
          ? Ee
          : {
              kind: `chatgpt`,
              conversationId: d.conversationId,
              browserTabMentionConversationId: null,
              routeConversationId: null,
            }),
      (r[31] = Ee),
      (r[32] = d),
      (r[33] = H))
    : (H = r[33]);
  let je = F ? `panel` : void 0,
    Me = F ? u.presentation : `compact`,
    U;
  r[34] !== l || r[35] !== o
    ? ((U = (e) => o.set(we, l, (t) => ({ ...t, presentation: e }))),
      (r[34] = l),
      (r[35] = o),
      (r[36] = U))
    : (U = r[36]);
  let W;
  r[37] !== E || r[38] !== d || r[39] !== m
    ? ((W = d == null ? E : { type: Se(m) ? `loading` : `idle` }),
      (r[37] = E),
      (r[38] = d),
      (r[39] = m),
      (r[40] = W))
    : (W = r[40]);
  let G;
  r[41] !== I || r[42] !== z || r[43] !== B || r[44] !== d
    ? ((G =
        d == null && z ? (0, $.jsx)(Ie, { isResuming: I, onRetry: B }) : null),
      (r[41] = I),
      (r[42] = z),
      (r[43] = B),
      (r[44] = d),
      (r[45] = G))
    : (G = r[45]);
  let K;
  r[46] !== u.selection ||
  r[47] !== D ||
  r[48] !== F ||
  r[49] !== se ||
  r[50] !== ke ||
  r[51] !== o ||
  r[52] !== O ||
  r[53] !== a.pageId ||
  r[54] !== T.length ||
  r[55] !== M ||
  r[56] !== d
    ? ((K = (e) =>
        (0, $.jsx)(ht, {
          ...e,
          taskMenu:
            T.length === 0 && u.selection == null
              ? void 0
              : (0, $.jsx)(dt, {
                  companionId: D,
                  selectedId: d == null ? O : null,
                  title: M,
                  onSelect: (e) => {
                    Te(
                      o,
                      a.pageId,
                      e == null ? null : { kind: `local`, conversationId: e },
                    );
                  },
                  onNewTask: se,
                }),
          hasTask: F,
          newTaskLabel: ke,
          onNewTask: se,
        })),
      (r[46] = u.selection),
      (r[47] = D),
      (r[48] = F),
      (r[49] = se),
      (r[50] = ke),
      (r[51] = o),
      (r[52] = O),
      (r[53] = a.pageId),
      (r[54] = T.length),
      (r[55] = M),
      (r[56] = d),
      (r[57] = K))
    : (K = r[57]);
  let q;
  r[58] !== A ||
  r[59] !== i.disableSubmit ||
  r[60] !== P ||
  r[61] !== L ||
  r[62] !== R ||
  r[63] !== N ||
  r[64] !== B ||
  r[65] !== a.clientThreadId ||
  r[66] !== d
    ? ((q = (e, n) =>
        d == null
          ? L || R
            ? (0, $.jsx)(Ne, { onRetry: B })
            : N == null
              ? (0, $.jsx)(Pe, {
                  clientThreadId:
                    A === a.clientThreadId ? a.clientThreadId : void 0,
                  codexPerspective:
                    P == null
                      ? null
                      : (0, $.jsxs)($.Fragment, {
                          children: [
                            (0, $.jsx)(Fe, { conversationId: P, hostId: t }),
                            (0, $.jsx)(Ve, {
                              threadLocator: { conversationId: P, hostId: t },
                            }),
                          ],
                        }),
                  conversationId: P,
                  hostId: t,
                  includesComposer: !1,
                  isVisible: n,
                })
              : (0, $.jsx)(`div`, {
                  className: `min-h-0 flex-1`,
                  children: (0, $.jsx)(Ye, {
                    children: (0, $.jsx)(ze, { clientThreadId: N, onBack: e }),
                  }),
                })
          : (0, $.jsx)(
              vt,
              {
                conversationId: d.conversationId,
                disableSubmit: i.disableSubmit,
                isVisible: n,
              },
              d.conversationId,
            )),
      (r[58] = A),
      (r[59] = i.disableSubmit),
      (r[60] = P),
      (r[61] = L),
      (r[62] = R),
      (r[63] = N),
      (r[64] = B),
      (r[65] = a.clientThreadId),
      (r[66] = d),
      (r[67] = q))
    : (q = r[67]);
  let J;
  r[68] !== i ||
  r[69] !== L ||
  r[70] !== De ||
  r[71] !== I ||
  r[72] !== R ||
  r[73] !== z ||
  r[74] !== C ||
  r[75] !== N ||
  r[76] !== o ||
  r[77] !== ee ||
  r[78] !== a ||
  r[79] !== w ||
  r[80] !== d
    ? ((J = (e) =>
        d == null
          ? (0, $.jsx)(ut, {
              artifactBindingRef: h,
              context: i,
              presentation: e,
              isThreadHistoryLoading: N != null || I || z,
              isThreadResuming: I && !z,
              isThreadUnavailable: L || R,
              isResponseInProgress: De ?? !1,
              session: a,
              isSessionCurrent: () => {
                if (!o.get(it)) return !0;
                let e = o.get(ue),
                  t = o.get(be);
                return (
                  e?.clientThreadId === a.clientThreadId &&
                  e.accountId === a.accountId &&
                  e.pageId === a.pageId &&
                  e.sourceId === a.sourceId &&
                  t?.kind === `codex` &&
                  !t.disableSubmit &&
                  t.accountId === a.accountId &&
                  t.pageId === a.pageId &&
                  t.sourceId === a.sourceId
                );
              },
              onPromptSubmitStart: () => C(!1),
              onConversationCreated: (e) => {
                ee ?? ge(o, a.sourceId, w, e);
              },
            })
          : (0, $.jsx)(
              yt,
              { conversationId: d.conversationId, context: i, presentation: e },
              d.conversationId,
            )),
      (r[68] = i),
      (r[69] = L),
      (r[70] = De),
      (r[71] = I),
      (r[72] = R),
      (r[73] = z),
      (r[74] = C),
      (r[75] = N),
      (r[76] = o),
      (r[77] = ee),
      (r[78] = a),
      (r[79] = w),
      (r[80] = d),
      (r[81] = J))
    : (J = r[81]);
  let Y;
  r[82] !== u.isMinimized ||
  r[83] !== F ||
  r[84] !== he ||
  r[85] !== C ||
  r[86] !== je ||
  r[87] !== Me ||
  r[88] !== U ||
  r[89] !== W ||
  r[90] !== G ||
  r[91] !== K ||
  r[92] !== q ||
  r[93] !== J ||
  r[94] !== M
    ? ((Y = (0, $.jsx)(tt, {
        children: (0, $.jsx)(qe, {
          unifiedDocking: !0,
          background: je,
          isMinimized: u.isMinimized,
          presentation: Me,
          onPresentationChange: U,
          showComposerDivider: F,
          showHeader: he,
          onMinimizedChange: C,
          title: M,
          statusState: W,
          footer: G,
          renderHeader: K,
          renderTranscript: q,
          children: J,
        }),
      })),
      (r[82] = u.isMinimized),
      (r[83] = F),
      (r[84] = he),
      (r[85] = C),
      (r[86] = je),
      (r[87] = Me),
      (r[88] = U),
      (r[89] = W),
      (r[90] = G),
      (r[91] = K),
      (r[92] = q),
      (r[93] = J),
      (r[94] = M),
      (r[95] = Y))
    : (Y = r[95]);
  let Le;
  r[96] !== H || r[97] !== Y
    ? ((Le = (0, $.jsx)(x, { scope: le, value: H, children: Y })),
      (r[96] = H),
      (r[97] = Y),
      (r[98] = Le))
    : (Le = r[98]);
  let Re;
  return (
    r[99] !== V || r[100] !== Le
      ? ((Re = (0, $.jsxs)(ye, { value: `expanded`, children: [V, Le] })),
        (r[99] = V),
        (r[100] = Le),
        (r[101] = Re))
      : (Re = r[101]),
    Re
  );
}
var wt, Tt, $;
function Et() {
  return (Et = e(() => {
    ((wt = k()),
      E(),
      (Tt = w()),
      c(),
      se(),
      _(),
      a(),
      $e(),
      P(),
      F(),
      R(),
      G(),
      J(),
      L(),
      Re(),
      Ze(),
      z(),
      mt(),
      ct(),
      We(),
      Be(),
      q(),
      r(),
      ie(),
      m(),
      i(),
      I(),
      Je(),
      B(),
      lt(),
      _t(),
      at(),
      St(),
      ($ = T()));
  }))();
}
Et();
export { Ct as PageCodexQuickChatWindow };
//# sourceMappingURL=page-codex-quick-chat-window-330c7e439bf5.js.map
