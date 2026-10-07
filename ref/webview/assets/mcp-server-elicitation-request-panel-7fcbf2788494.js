import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $k as n,
  AQ as r,
  GJt as i,
  GS as a,
  HMt as o,
  Hdn as s,
  KJt as c,
  KS as l,
  LE as u,
  ME as d,
  MQ as f,
  Nin as p,
  Oin as m,
  PE as h,
  RE as g,
  Rdn as _,
  UJt as v,
  UMt as y,
  US as b,
  U_t as x,
  WJt as S,
  WS as C,
  W_t as w,
  YS as T,
  ZS as E,
  _7t as D,
  _Rt as O,
  _rt as k,
  cfn as A,
  eA as j,
  eC as M,
  eln as N,
  f7t as P,
  fTt as F,
  grt as I,
  jQ as L,
  lS as R,
  m7t as z,
  sfn as B,
  tC as V,
  uS as H,
  udn as ee,
  vNt as te,
  yTt as ne,
} from "./app-shared-122c56612a72.js";
import {
  At as re,
  M as ie,
  Mjt as ae,
  OG as oe,
  S$t as se,
  Tt as U,
  UWt as ce,
  aGt as le,
  bs as ue,
  eyn as de,
  f as fe,
  j as pe,
  jjt as me,
  kG as he,
  kt as ge,
  lan as W,
  p as _e,
  ran as G,
  tyn as ve,
  wt as K,
  x$t as ye,
  ys as be,
} from "./app-initial-69cd8dbddec5.js";
import { a as xe, o as Se } from "./mcp-plugin-logo-3b208023b9f0.js";
import {
  i as Ce,
  n as we,
  r as Te,
  t as Ee,
} from "./inline-tool-suggestion-request-card-b38d50006faf.js";
import { i as De, n as Oe, r as ke, t as Ae } from "./panel-77b2492ffc7c.js";
import { n as je, r as Me } from "./mcp-identifier-9c7a1c4cfd69.js";
import {
  a as Ne,
  n as Pe,
  o as Fe,
  t as Ie,
} from "./request-panel-de0ffa965fae.js";
import {
  n as Le,
  t as Re,
} from "./computer-use-app-approval-request-card-76aece08e618.js";
function ze(e) {
  return e?.allowGlobalPersistentApproval !== !1;
}
var q, Be;
function Ve() {
  return (Ve = e(() => {
    ((q = `browser_use_persistent_approval_scope`), (Be = `all-sites`));
  }))();
}
function He(e) {
  return me(e, ce);
}
var Ue;
function We() {
  return (We = e(() => {
    (le(), ae(), (Ue = `4168530037`));
  }))();
}
function Ge(e) {
  let t = (0, J.c)(52),
    {
      ApprovalCard: n,
      conversationId: r,
      hostId: a,
      onRequestSettled: o,
      request: s,
      requestId: c,
    } = e,
    l = z(i),
    u;
  t[0] === a ? (u = t[1]) : ((u = { hostId: a }), (t[0] = a), (t[1] = u));
  let { data: d } = D(F, u),
    [f, m] = (0, Ye.useState)(!1),
    h;
  t[2] === d
    ? (h = t[3])
    : ((h = d != null && ze(d.requirements?.browserUse)),
      (t[2] = d),
      (t[3] = h));
  let g = h,
    _;
  t[4] !== r || t[5] !== a || t[6] !== c || t[7] !== l
    ? ((_ = (e, t) => {
        let n = t === void 0 ? null : t;
        v(l, a).replyWithMcpServerElicitationResponse(r, c, O(e, n));
      }),
      (t[4] = r),
      (t[5] = a),
      (t[6] = c),
      (t[7] = l),
      (t[8] = _))
    : (_ = t[8]);
  let y = _,
    b;
  t[9] !== o || t[10] !== y
    ? ((b = () => {
        (y(`decline`), o());
      }),
      (t[9] = o),
      (t[10] = y),
      (t[11] = b))
    : (b = t[11]);
  let x = b,
    S;
  t[12] !== o || t[13] !== y
    ? ((S = () => {
        (y(`accept`), o());
      }),
      (t[12] = o),
      (t[13] = y),
      (t[14] = S))
    : (S = t[14]);
  let C = S,
    w;
  t[15] !== o || t[16] !== y
    ? ((w = () => {
        (y(`accept`, { persist: `always` }), o());
      }),
      (t[15] = o),
      (t[16] = y),
      (t[17] = w))
    : (w = t[17]);
  let T = w,
    E;
  t[18] !== o || t[19] !== y
    ? ((E = () => {
        (y(`accept`, { persist: `always`, [q]: Be }), o(), m(!1));
      }),
      (t[18] = o),
      (t[19] = y),
      (t[20] = E))
    : (E = t[20]);
  let k = E,
    A = g && f,
    j;
  t[21] === g
    ? (j = t[22])
    : ((j = g
        ? {
            label: (0, Y.jsx)(p, {
              id: `composer.browserWebsiteAccess.action.allowForAnySite`,
              defaultMessage: `Allow for all sites`,
              description: `Button label for allowing Browser Use on all websites`,
            }),
            onClick: () => m(!0),
          }
        : void 0),
      (t[21] = g),
      (t[22] = j));
  let M;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Y.jsx)(p, {
        id: `composer.browserWebsiteAccess.action.allowForSite`,
        defaultMessage: `Allow for this site`,
        description: `Button label for allowing Browser Use on the current website`,
      })),
      (t[23] = M))
    : (M = t[23]);
  let N;
  t[24] === T
    ? (N = t[25])
    : ((N = { label: M, onClick: T }), (t[24] = T), (t[25] = N));
  let P;
  t[26] !== C || t[27] !== x || t[28] !== N || t[29] !== A || t[30] !== j
    ? ((P = {
        disableHotkeys: A,
        leadingAction: j,
        scopedApproveAction: N,
        onApprove: C,
        onDeny: x,
      }),
      (t[26] = C),
      (t[27] = x),
      (t[28] = N),
      (t[29] = A),
      (t[30] = j),
      (t[31] = P))
    : (P = t[31]);
  let I;
  t[32] === s.source
    ? (I = t[33])
    : ((I = (0, Y.jsx)(Ke, { source: s.source })),
      (t[32] = s.source),
      (t[33] = I));
  let L;
  t[34] === s.reason
    ? (L = t[35])
    : ((L = s.reason == null ? void 0 : (0, Y.jsx)(ge, { children: s.reason })),
      (t[34] = s.reason),
      (t[35] = L));
  let R;
  t[36] === s.origin
    ? (R = t[37])
    : ((R = (0, Y.jsx)(qe, { origin: s.origin })),
      (t[36] = s.origin),
      (t[37] = R));
  let B;
  t[38] !== n || t[39] !== P || t[40] !== I || t[41] !== L || t[42] !== R
    ? ((B = (0, Y.jsx)(n, {
        actions: P,
        headerContent: I,
        subtitle: L,
        title: R,
      })),
      (t[38] = n),
      (t[39] = P),
      (t[40] = I),
      (t[41] = L),
      (t[42] = R),
      (t[43] = B))
    : (B = t[43]);
  let V;
  t[44] !== g || t[45] !== k || t[46] !== f || t[47] !== s.source
    ? ((V = g
        ? (0, Y.jsx)(Je, {
            open: f,
            onOpenChange: m,
            source: s.source,
            onConfirm: k,
          })
        : null),
      (t[44] = g),
      (t[45] = k),
      (t[46] = f),
      (t[47] = s.source),
      (t[48] = V))
    : (V = t[48]);
  let H;
  return (
    t[49] !== B || t[50] !== V
      ? ((H = (0, Y.jsxs)(Y.Fragment, { children: [B, V] })),
        (t[49] = B),
        (t[50] = V),
        (t[51] = H))
      : (H = t[51]),
    H
  );
}
function Ke(e) {
  let t = (0, J.c)(7),
    { source: n } = e,
    r = n.kind === `browser` ? pe : n.name === `Chrome` ? ye : R,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (0, Y.jsx)(r, { className: `icon-sm text-secondary` })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === n.name
    ? (a = t[3])
    : ((a = (0, Y.jsx)(`span`, { children: n.name })),
      (t[2] = n.name),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, Y.jsxs)(Y.Fragment, { children: [i, a] })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function qe(e) {
  let t = (0, J.c)(2),
    { origin: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Y.jsx)(p, {
          id: `composer.browserWebsiteAccess.title.chatgpt`,
          defaultMessage: `Allow ChatGPT to access {origin}?`,
          description: `Title for Browser or Chrome website access approval requests`,
          values: { origin: (0, Y.jsx)(be, { href: n, children: n }, n) },
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Je(e) {
  let n = (0, J.c)(31),
    { onConfirm: r, onOpenChange: i, open: o, source: s } = e,
    { value: c } = y(Ue),
    f;
  n[0] === c ? (f = n[1]) : ((f = He(c)), (n[0] = c), (n[1] = f));
  let m = f;
  if (!o) return null;
  let h;
  n[2] === r
    ? (h = n[3])
    : ((h = (e) => {
        (e.preventDefault(), r());
      }),
      (n[2] = r),
      (n[3] = h));
  let g = h,
    _;
  n[4] === m
    ? (_ = n[5])
    : ((_ = (e) => {
        ve({
          event: e,
          href: m,
          initiator: `open_in_browser_bridge`,
          openTarget: `external-browser`,
        });
      }),
      (n[4] = m),
      (n[5] = _));
  let v = _,
    x;
  n[6] !== m || n[7] !== v
    ? ((x = (e) =>
        (0, Y.jsx)(
          `a`,
          {
            className: `text-info hover:underline`,
            href: m,
            target: `_blank`,
            rel: `noreferrer`,
            onClick: v,
            children: e,
          },
          `learn-more`,
        )),
      (n[6] = m),
      (n[7] = v),
      (n[8] = x))
    : (x = n[8]);
  let S = x,
    w;
  n[9] !== s.kind || n[10] !== s.name
    ? ((w = (0, Y.jsx)(l, {
        children: (0, Y.jsx)(a, {
          title: (0, Y.jsx)(M, {
            className: `contents`,
            children:
              s.kind === `browser`
                ? (0, Y.jsx)(p, {
                    id: `composer.browserWebsiteAccess.confirm.title.chatgpt`,
                    defaultMessage: `Allow ChatGPT to interact with any website without asking?`,
                    description: `Title for confirming Browser Use access to any website`,
                  })
                : (0, Y.jsx)(p, {
                    id: `composer.browserWebsiteAccess.confirm.connectionTitle.chatgpt`,
                    defaultMessage: `Allow ChatGPT to use {connectorName} to interact with any website without asking?`,
                    description: `Title for confirming access to any website through an external browser connection`,
                    values: { connectorName: s.name },
                  }),
          }),
        }),
      })),
      (n[9] = s.kind),
      (n[10] = s.name),
      (n[11] = w))
    : (w = n[11]);
  let T;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Y.jsx)(u, {
        className: `mt-0.5 shrink-0 text-warning`,
        "aria-hidden": !1,
        asset: k,
      })),
      (n[12] = T))
    : (T = n[12]);
  let D;
  n[13] === S
    ? (D = n[14])
    : ((D = (0, Y.jsx)(l, {
        className: `text-codex-description`,
        children: (0, Y.jsxs)(t, {
          className: `flex items-start gap-2`,
          children: [
            T,
            (0, Y.jsx)(`span`, {
              children: (0, Y.jsx)(p, {
                id: `composer.browserWebsiteAccess.confirm.riskWarning`,
                defaultMessage: `This setting has elevated risks for your data. <learnMoreLink>Learn more</learnMoreLink>`,
                description: `Warning shown before enabling Browser Use on any website`,
                values: { learnMoreLink: S },
              }),
            }),
          ],
        }),
      })),
      (n[13] = S),
      (n[14] = D));
  let O;
  n[15] === i
    ? (O = n[16])
    : ((O = () => {
        i(!1);
      }),
      (n[15] = i),
      (n[16] = O));
  let A;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, Y.jsx)(p, {
        id: `composer.browserWebsiteAccess.confirm.cancel`,
        defaultMessage: `Cancel`,
        description: `Button label to cancel allowing Browser Use on any website`,
      })),
      (n[17] = A))
    : (A = n[17]);
  let j;
  n[18] === O
    ? (j = n[19])
    : ((j = (0, Y.jsx)(d, { color: `ghost`, onClick: O, children: A })),
      (n[18] = O),
      (n[19] = j));
  let N;
  n[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, Y.jsx)(d, {
        color: `primary`,
        type: `submit`,
        children: (0, Y.jsx)(p, {
          id: `composer.browserWebsiteAccess.confirm.allowAnyWebsite`,
          defaultMessage: `Allow any website`,
          description: `Button label to confirm allowing Browser Use on any website`,
        }),
      })),
      (n[20] = N))
    : (N = n[20]);
  let P;
  n[21] === j
    ? (P = n[22])
    : ((P = (0, Y.jsx)(l, { children: (0, Y.jsxs)(C, { children: [j, N] }) })),
      (n[21] = j),
      (n[22] = P));
  let F;
  n[23] !== g || n[24] !== P || n[25] !== w || n[26] !== D
    ? ((F = (0, Y.jsxs)(b, { as: `form`, onSubmit: g, children: [w, D, P] })),
      (n[23] = g),
      (n[24] = P),
      (n[25] = w),
      (n[26] = D),
      (n[27] = F))
    : (F = n[27]);
  let I;
  return (
    n[28] !== i || n[29] !== F
      ? ((I = (0, Y.jsx)(E, {
          open: !0,
          showDialogClose: !1,
          onOpenChange: i,
          children: F,
        })),
        (n[28] = i),
        (n[29] = F),
        (n[30] = I))
      : (I = n[30]),
    I
  );
}
var J, Ye, Y;
function Xe() {
  return (Xe = e(() => {
    ((J = B()),
      I(),
      Ve(),
      P(),
      te(),
      (Ye = A()),
      m(),
      S(),
      h(),
      V(),
      T(),
      de(),
      g(),
      H(),
      ie(),
      se(),
      re(),
      ue(),
      ne(),
      c(),
      We(),
      o(),
      (Y = N()));
  }))();
}
function Ze(e) {
  let t = (0, Qe.c)(5),
    { conversationId: n, hostId: r, request: i, requestId: a } = e,
    o;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
      ? ((o = (0, $e.jsx)(Ge, {
          ApprovalCard: K,
          conversationId: n,
          hostId: r,
          onRequestSettled: W,
          request: i,
          requestId: a,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
var Qe, $e;
function et() {
  return (et = e(() => {
    ((Qe = B()), Xe(), U(), G(), ($e = N()));
  }))();
}
function tt(e) {
  let t = (0, nt.c)(15),
    {
      browserAuth: n,
      challengeId: r,
      conversationId: a,
      hostId: o,
      requestId: s,
    } = e,
    c = z(i),
    l;
  t[0] === o ? (l = t[1]) : ((l = w(o)), (t[0] = o), (t[1] = l));
  let u;
  t[2] !== a || t[3] !== o || t[4] !== s || t[5] !== c
    ? ((u = async (e) => {
        let { fillStatus: t } = e;
        await v(c, o).replyWithMcpServerElicitationResponse(
          a,
          s,
          O(t === `submitted` ? `accept` : `decline`),
        );
      }),
      (t[2] = a),
      (t[3] = o),
      (t[4] = s),
      (t[5] = c),
      (t[6] = u))
    : (u = t[6]);
  let d;
  return (
    t[7] !== n ||
    t[8] !== r ||
    t[9] !== a ||
    t[10] !== o ||
    t[11] !== s ||
    t[12] !== l ||
    t[13] !== u
      ? ((d = (0, rt.jsx)(fe, {
          browserAuth: n,
          challengeId: r,
          conversationId: a,
          hostId: o,
          requestId: s,
          submissionEnabled: l,
          onRespond: u,
        })),
        (t[7] = n),
        (t[8] = r),
        (t[9] = a),
        (t[10] = o),
        (t[11] = s),
        (t[12] = l),
        (t[13] = u),
        (t[14] = d))
      : (d = t[14]),
    d
  );
}
var nt, rt;
function it() {
  return (it = e(() => {
    ((nt = B()), P(), te(), S(), x(), c(), _e(), (rt = N()));
  }))();
}
function at(e) {
  let t = (0, ot.c)(52),
    {
      autoResolution: n,
      confirmationPresentation: r,
      conversationId: i,
      hostId: a,
      requestId: o,
      turnId: s,
      elicitation: c,
      onUserInteraction: l,
      onStandaloneResponseChange: u,
    } = e;
  switch (c.kind) {
    case `userVerification`: {
      let e;
      t[0] !== i || t[1] !== a || t[2] !== o
        ? ((e = JSON.stringify([a, i, o])),
          (t[0] = i),
          (t[1] = a),
          (t[2] = o),
          (t[3] = e))
        : (e = t[3]);
      let n;
      return (
        t[4] !== i || t[5] !== c || t[6] !== a || t[7] !== o || t[8] !== e
          ? ((n = (0, X.jsx)(
              Ae,
              { conversationId: i, elicitation: c, hostId: a, requestId: o },
              e,
            )),
            (t[4] = i),
            (t[5] = c),
            (t[6] = a),
            (t[7] = o),
            (t[8] = e),
            (t[9] = n))
          : (n = t[9]),
        n
      );
    }
    case `browserAuth`: {
      let e;
      return (
        t[10] !== i ||
        t[11] !== c.browserAuth ||
        t[12] !== c.challengeId ||
        t[13] !== a ||
        t[14] !== o
          ? ((e = (0, X.jsx)(
              tt,
              {
                conversationId: i,
                hostId: a,
                requestId: o,
                browserAuth: c.browserAuth,
                challengeId: c.challengeId,
              },
              o,
            )),
            (t[10] = i),
            (t[11] = c.browserAuth),
            (t[12] = c.challengeId),
            (t[13] = a),
            (t[14] = o),
            (t[15] = e))
          : (e = t[15]),
        e
      );
    }
    case `formElicitation`:
    case `openaiForm`:
    case `legacyOpenAIForm`: {
      let e = c.kind === `formElicitation` ? void 0 : l,
        d;
      return (
        t[16] !== n ||
        t[17] !== r ||
        t[18] !== i ||
        t[19] !== c ||
        t[20] !== a ||
        t[21] !== u ||
        t[22] !== o ||
        t[23] !== e ||
        t[24] !== s
          ? ((d = (0, X.jsx)(
              Ie,
              {
                confirmationPresentation: r,
                conversationId: i,
                elicitation: c,
                hostId: a,
                requestId: o,
                turnId: s,
                autoResolution: n,
                onStandaloneResponseChange: u,
                onUserInteraction: e,
              },
              o,
            )),
            (t[16] = n),
            (t[17] = r),
            (t[18] = i),
            (t[19] = c),
            (t[20] = a),
            (t[21] = u),
            (t[22] = o),
            (t[23] = e),
            (t[24] = s),
            (t[25] = d))
          : (d = t[25]),
        d
      );
    }
    case `unsupportedOpenAIForm`: {
      let e;
      return (
        t[26] !== i ||
        t[27] !== c.serverName ||
        t[28] !== a ||
        t[29] !== u ||
        t[30] !== o
          ? ((e = (0, X.jsx)(
              Ne,
              {
                conversationId: i,
                hostId: a,
                requestId: o,
                serverName: c.serverName,
                onStandaloneResponseChange: u,
              },
              o,
            )),
            (t[26] = i),
            (t[27] = c.serverName),
            (t[28] = a),
            (t[29] = u),
            (t[30] = o),
            (t[31] = e))
          : (e = t[31]),
        e
      );
    }
    case `generic`:
    case `mcpToolCall`: {
      let e;
      return (
        t[32] !== i || t[33] !== c || t[34] !== a || t[35] !== o
          ? ((e = (0, X.jsx)(
              ke,
              {
                ApprovalCard: K,
                conversationId: i,
                hostId: a,
                requestId: o,
                elicitation: c,
              },
              o,
            )),
            (t[32] = i),
            (t[33] = c),
            (t[34] = a),
            (t[35] = o),
            (t[36] = e))
          : (e = t[36]),
        e
      );
    }
    case `toolSuggestion`: {
      let e;
      return (
        t[37] !== i || t[38] !== c.suggestion || t[39] !== a || t[40] !== o
          ? ((e = (0, X.jsx)(
              Ee,
              {
                conversationId: i,
                hostId: a,
                requestId: o,
                suggestion: c.suggestion,
              },
              o,
            )),
            (t[37] = i),
            (t[38] = c.suggestion),
            (t[39] = a),
            (t[40] = o),
            (t[41] = e))
          : (e = t[41]),
        e
      );
    }
    case `connectorAuth`: {
      let e;
      return (
        t[42] !== i || t[43] !== c || t[44] !== a || t[45] !== o
          ? ((e = (0, X.jsx)(
              Te,
              { conversationId: i, hostId: a, requestId: o, auth: c },
              o,
            )),
            (t[42] = i),
            (t[43] = c),
            (t[44] = a),
            (t[45] = o),
            (t[46] = e))
          : (e = t[46]),
        e
      );
    }
    case `urlAction`: {
      let e;
      return (
        t[47] !== i || t[48] !== c || t[49] !== a || t[50] !== o
          ? ((e = (0, X.jsx)(
              xe,
              { conversationId: i, hostId: a, requestId: o, action: c },
              o,
            )),
            (t[47] = i),
            (t[48] = c),
            (t[49] = a),
            (t[50] = o),
            (t[51] = e))
          : (e = t[51]),
        e
      );
    }
  }
}
var ot, X;
function st() {
  return (st = e(() => {
    ((ot = B()),
      it(),
      Ce(),
      we(),
      Se(),
      De(),
      Fe(),
      Pe(),
      U(),
      Oe(),
      (X = N()));
  }))();
}
function ct(e) {
  let t = (0, lt.c)(5),
    { conversationId: n, hostId: r, request: i, requestId: a } = e,
    o;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
      ? ((o = (0, ut.jsx)(Re, {
          ApprovalCard: K,
          conversationId: n,
          hostId: r,
          onRequestSettled: W,
          request: i,
          requestId: a,
        })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
var lt, ut;
function dt() {
  return (dt = e(() => {
    ((lt = B()), Le(), U(), G(), (ut = N()));
  }))();
}
function ft(e) {
  let t, n, r;
  switch (e.kind) {
    case `generic`:
      ((t = mt(e)), (n = e.persist), (r = Z([e.serverName])));
      break;
    case `mcpToolCall`:
      if (e.approval.tool_name !== `access_browser_origin`) return null;
      ((t = pt(e.approval)),
        (n = e.approval.persist),
        (r = Z([e.approval.connector_id, e.approval.connector_name])));
      break;
    case `userVerification`:
    case `connectorAuth`:
    case `browserAuth`:
    case `formElicitation`:
    case `openaiForm`:
    case `legacyOpenAIForm`:
    case `unsupportedOpenAIForm`:
    case `toolSuggestion`:
    case `urlAction`:
      return null;
  }
  return t == null || r == null || !f(n).includes(`always`)
    ? null
    : { origin: t.origin, reason: t.reason ?? null, source: r };
}
function pt(e) {
  let t = Q(e),
    n = Q(e.tool_params);
  return t == null ? n : { ...t, reason: t.reason ?? n?.reason };
}
function mt(e) {
  let t = Q(e.metadata),
    n = Q(e.toolParams);
  return n == null ? t : { ...n, reason: t?.reason ?? n.reason };
}
function Z(e) {
  return e
    .map((e) => e?.trim().toLowerCase() ?? ``)
    .some((e) => e.includes(`chrome`))
    ? { kind: `connection`, name: `Chrome` }
    : e.some(Me)
      ? { kind: `browser`, name: `Browser` }
      : null;
}
function Q(e) {
  let t = ht.safeParse(e);
  return t.success ? t.data : null;
}
var ht;
function gt() {
  return (gt = e(() => {
    (ee(),
      je(),
      (ht = _({
        origin: s().trim().min(1),
        reason: s().trim().min(1).optional(),
      })));
  }))();
}
function _t(e) {
  let t = (0, vt.c)(34),
    {
      confirmationPresentation: i,
      conversationId: a,
      hostId: o,
      pendingRequest: s,
      onStandaloneResponseChange: c,
    } = e,
    l;
  t[0] !== a || t[1] !== o
    ? ((l = { conversationId: a, hostId: o }),
      (t[0] = a),
      (t[1] = o),
      (t[2] = l))
    : (l = t[2]);
  let u = D(he, l),
    d = u?.requestId === s.requestId ? u : null,
    f;
  t[3] === s.elicitation
    ? (f = t[4])
    : ((f = ft(s.elicitation)), (t[3] = s.elicitation), (t[4] = f));
  let p = f;
  if (p != null) {
    let e;
    return (
      t[5] !== p || t[6] !== a || t[7] !== o || t[8] !== s.requestId
        ? ((e = (0, $.jsx)(Ze, {
            conversationId: a,
            hostId: o,
            request: p,
            requestId: s.requestId,
          })),
          (t[5] = p),
          (t[6] = a),
          (t[7] = o),
          (t[8] = s.requestId),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let m;
  t[10] === s.elicitation
    ? (m = t[11])
    : ((m = r(s.elicitation)), (t[10] = s.elicitation), (t[11] = m));
  let h = m;
  if (h != null) {
    let e;
    return (
      t[12] !== h || t[13] !== a || t[14] !== o || t[15] !== s.requestId
        ? ((e = (0, $.jsx)(ct, {
            conversationId: a,
            hostId: o,
            request: h,
            requestId: s.requestId,
          })),
          (t[12] = h),
          (t[13] = a),
          (t[14] = o),
          (t[15] = s.requestId),
          (t[16] = e))
        : (e = t[16]),
      e
    );
  }
  let g = s.request.params.turnId || void 0,
    _;
  t[17] === d
    ? (_ = t[18])
    : ((_ =
        d?.resolutionState.status === `scheduled`
          ? { deadlineMs: d.resolutionState.deadlineMs }
          : void 0),
      (t[17] = d),
      (t[18] = _));
  let v;
  t[19] !== a || t[20] !== o || t[21] !== d || t[22] !== s.requestId
    ? ((v =
        d != null && d.resolutionState.status !== `snoozed`
          ? () => {
              n.requestUserInputAutoResolution.snooze({
                conversationId: a,
                hostId: o,
                requestId: s.requestId,
              });
            }
          : void 0),
      (t[19] = a),
      (t[20] = o),
      (t[21] = d),
      (t[22] = s.requestId),
      (t[23] = v))
    : (v = t[23]);
  let y;
  return (
    t[24] !== i ||
    t[25] !== a ||
    t[26] !== o ||
    t[27] !== c ||
    t[28] !== s.elicitation ||
    t[29] !== s.requestId ||
    t[30] !== g ||
    t[31] !== _ ||
    t[32] !== v
      ? ((y = (0, $.jsx)(at, {
          confirmationPresentation: i,
          conversationId: a,
          hostId: o,
          requestId: s.requestId,
          turnId: g,
          elicitation: s.elicitation,
          onStandaloneResponseChange: c,
          autoResolution: _,
          onUserInteraction: v,
        })),
        (t[24] = i),
        (t[25] = a),
        (t[26] = o),
        (t[27] = c),
        (t[28] = s.elicitation),
        (t[29] = s.requestId),
        (t[30] = g),
        (t[31] = _),
        (t[32] = v),
        (t[33] = y))
      : (y = t[33]),
    y
  );
}
var vt, $;
function yt() {
  return (yt = e(() => {
    ((vt = B()), P(), oe(), et(), st(), dt(), gt(), L(), j(), ($ = N()));
  }))();
}
export { yt as n, _t as t };
//# sourceMappingURL=mcp-server-elicitation-request-panel-7fcbf2788494.js.map
