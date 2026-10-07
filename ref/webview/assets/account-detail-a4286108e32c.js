import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Dqt as n,
  FE as r,
  FG as i,
  Hdn as a,
  Hpt as o,
  IE as s,
  KNt as c,
  ME as l,
  Nin as u,
  O5t as ee,
  Oin as d,
  P$ as f,
  PE as p,
  PG as m,
  Rdn as h,
  UPt as g,
  YPt as te,
  _7t as _,
  _dn as ne,
  c1t as re,
  cfn as v,
  eln as y,
  f7t as b,
  m7t as ie,
  pbt as x,
  sbt as S,
  sfn as C,
  udn as w,
  vYt as T,
  zpt as ae,
} from "./app-shared-122c56612a72.js";
import {
  Zin as oe,
  _pt as E,
  ean as D,
  gpt as se,
  hpt as ce,
  ran as O,
} from "./app-initial-69cd8dbddec5.js";
import { Cc as k, wc as le } from "./app-primary-1a9a7a89414a.js";
import {
  a as A,
  i as j,
  r as M,
  t as ue,
} from "./chatgpt-ecosystem-widget-3680ccf27680.js";
import {
  n as de,
  r as N,
} from "./chatgpt-ecosystem-widget-resource-60da0e38a037.js";
import { r as P, t as fe } from "./detail-panel-a85deea48bc1.js";
import { n as pe, t as F } from "./preferences-ed0326185e61.js";
function I(e) {
  let t = (0, R.c)(7),
    { accountId: n } = i();
  if (n !== e.accountId) {
    let n;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, B.jsx)(u, {
          id: `personalFinance.accountDetail.accountChanged`,
          defaultMessage: `This account is no longer selected`,
          description: `Status shown in a bank account detail pane after the user switches ChatGPT accounts while the old bank detail is open`,
        })),
        (t[0] = n))
      : (n = t[0]);
    let r;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, B.jsx)(u, {
          id: `personalFinance.accountDetail.closeUnavailable`,
          defaultMessage: `Close`,
          description: `Button that closes a bank account detail pane after the user switches ChatGPT accounts`,
        })),
        (t[1] = r))
      : (r = t[1]);
    let i;
    return (
      t[2] === e.onClose
        ? (i = t[3])
        : ((i = (0, B.jsxs)(`div`, {
            className: `flex h-full flex-col items-center justify-center gap-3`,
            role: `status`,
            children: [
              n,
              (0, B.jsx)(l, {
                color: `secondary`,
                onClick: e.onClose,
                children: r,
              }),
            ],
          })),
          (t[2] = e.onClose),
          (t[3] = i)),
      i
    );
  }
  let r = `${e.accountId}:${e.accountSelection}`,
    a;
  return (
    t[4] !== e || t[5] !== r
      ? ((a = (0, B.jsx)(L, { ...e }, r)), (t[4] = e), (t[5] = r), (t[6] = a))
      : (a = t[6]),
    a
  );
}
function L(e) {
  let i = (0, R.c)(54),
    {
      accountId: o,
      accountSelection: s,
      accountSection: c,
      followUpLabel: d,
      onClose: f,
    } = e,
    p = ie(t),
    m = _(pe, o),
    [g] = (0, z.useState)(Date.now),
    [v] = (0, z.useState)(ae),
    y = `finance-account:${v}`,
    b;
  i[0] === y ? (b = i[1]) : ((b = re(y)), (i[0] = y), (i[1] = b));
  let x = b,
    C;
  i[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = new AbortController()), (i[2] = C))
    : (C = i[2]);
  let w = (0, z.useRef)(C),
    T;
  i[3] !== o || i[4] !== x
    ? ((T = {
        mcpAppId: x,
        accountId: o,
        connectorId: S,
        hostId: n,
        appUri: `connectors://${S}`,
        template: `internal://ledger`,
      }),
      (i[3] = o),
      (i[4] = x),
      (i[5] = T))
    : (T = i[5]);
  let { data: E, isError: O, refetch: k } = _(de, T),
    j,
    M;
  if (
    (i[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((j = () => {
          let e = new AbortController();
          return (
            (w.current = e),
            () => {
              e.abort();
            }
          );
        }),
        (M = []),
        (i[6] = j),
        (i[7] = M))
      : ((j = i[6]), (M = i[7])),
    (0, z.useLayoutEffect)(j, M),
    E == null)
  ) {
    let e;
    return (
      i[8] !== O || i[9] !== k
        ? ((e = (0, B.jsx)(`div`, {
            className: `flex h-full flex-col items-center justify-center gap-3`,
            role: `status`,
            children: O
              ? (0, B.jsxs)(B.Fragment, {
                  children: [
                    (0, B.jsx)(u, {
                      id: `personalFinance.accountDetail.loadError`,
                      defaultMessage: `Your account details couldn’t be loaded`,
                      description: `Error shown in the Finances account detail panel when the shared Ledger app cannot load`,
                    }),
                    (0, B.jsx)(l, {
                      color: `secondary`,
                      onClick: () => void k(),
                      children: (0, B.jsx)(u, {
                        id: `personalFinance.accountDetail.retry`,
                        defaultMessage: `Try again`,
                        description: `Button that retries loading the Finances account detail panel after an error`,
                      }),
                    }),
                  ],
                })
              : (0, B.jsx)(r, { className: `icon-sm` }),
          })),
          (i[8] = O),
          (i[9] = k),
          (i[10] = e))
        : (e = i[10]),
      e
    );
  }
  let N;
  i[11] !== o || i[12] !== p
    ? ((N = function (e) {
        w.current.signal.throwIfAborted();
        let t = D();
        t?.startsWith(`chatgpt:`) &&
          (le(p, t.slice(8), {
            accountId: o,
            label: e,
            instruction: `The user is referring to this in particular:\n${e}`,
            disableWebSearch: !1,
            targetedReplyText: e,
          }),
          oe(t));
      }),
      (i[11] = o),
      (i[12] = p),
      (i[13] = N))
    : (N = i[13]);
  let P = N,
    F;
  i[14] !== c || i[15] !== P || i[16] !== d || i[17] !== p
    ? ((F = function () {
        let e = [
          { key: `account_section`, value: c },
          { key: `device_type`, value: `desktop` },
          { key: `selection_source`, value: `profile` },
          { key: `surface`, value: `mattress_accounts_tab` },
          { key: `view_mode`, value: `sidebar` },
        ];
        (A(p, {
          type: `event`,
          label: `ledger.account_follow_up_clicked`,
          payload: { account_section: c, surface: `mattress_accounts_tab` },
        }),
          A(p, {
            type: `count`,
            label: `ledger.account_follow_up_clicked`,
            tags: e,
          }),
          P(d),
          A(p, {
            type: `count`,
            label: `ledger.account_detail_action_result`,
            tags: [
              ...e,
              { key: `action`, value: `follow_up` },
              { key: `result`, value: `success` },
            ],
          }));
      }),
      (i[14] = c),
      (i[15] = P),
      (i[16] = d),
      (i[17] = p),
      (i[18] = F))
    : (F = i[18]);
  let I = F,
    L;
  i[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = { isSidebarResponsive: !0, sidebarWidthPx: 400 }), (i[19] = L))
    : (L = i[19]);
  let V;
  i[20] !== g || i[21] !== s || i[22] !== m
    ? ((V = {
        route: `account_detail`,
        accountDetailOpenedAtMs: g,
        accountSelection: s,
        accountDetailSource: `mattress_accounts_tab`,
        hideHeader: !1,
        accountDetailLayout: `host`,
        loadingState: `detail`,
        layout: L,
        enableTargetedReply: !0,
        sensitive_values_hidden: m,
      }),
      (i[20] = g),
      (i[21] = s),
      (i[22] = m),
      (i[23] = V))
    : (V = i[23]);
  let H = V,
    U;
  i[24] === v ? (U = i[25]) : ((U = ee(v)), (i[24] = v), (i[25] = U));
  let W;
  i[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = { content: [] }), (i[26] = W))
    : (W = i[26]);
  let G;
  i[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = {}), (i[27] = G))
    : (G = i[27]);
  let K;
  i[28] !== v || i[29] !== H
    ? ((K = {
        appUri: `connectors://${S}`,
        chatGptThreadId: v,
        template: `internal://ledger`,
        toolName: ``,
        toolInput: G,
        viewParams: H,
      }),
      (i[28] = v),
      (i[29] = H),
      (i[30] = K))
    : (K = i[30]);
  let q;
  i[31] === P
    ? (q = i[32])
    : ((q = (e, t) => {
        t.throwIfAborted();
        let { text: n } = h({ text: a().trim().min(1) }).parse(e);
        P(n);
      }),
      (i[31] = P),
      (i[32] = q));
  let J;
  i[33] === p
    ? (J = i[34])
    : ((J = (e) => {
        let { title: t, level: n } = h({
          title: a(),
          level: ne([`success`, `danger`]),
        }).parse(e);
        p.get(te)[n](t, {
          errorAnalytics: { toastId: `personalFinance.accountWidget.error` },
        });
      }),
      (i[33] = p),
      (i[34] = J));
  let Y;
  i[35] !== o || i[36] !== p
    ? ((Y = async (e, t) => {
        let { signal: n } = w.current,
          r = await se({
            scope: p,
            accountId: o,
            signal: n,
            appUri: `connectors://${S}`,
            chatGptConversationId: null,
            messageId: null,
            originMetadata: null,
          }).handleRequest(e, t);
        return (
          e.method === `tools/call` &&
            [
              `resync_linked_account`,
              `remove_account`,
              `remove_linked_account`,
            ].includes(String(e.params?.name)) &&
            (await p.queryClient.invalidateQueries({
              queryKey: [`personal-finance`, o],
            })),
          r
        );
      }),
      (i[35] = o),
      (i[36] = p),
      (i[37] = Y))
    : (Y = i[37]);
  let X;
  i[38] !== f || i[39] !== q || i[40] !== J || i[41] !== Y
    ? ((X = {
        forwardedRequestMethods: ce,
        displayMode: `sidebar`,
        onRequestClose: f,
        setTargetedReply: q,
        showToast: J,
        handleRequest: Y,
      }),
      (i[38] = f),
      (i[39] = q),
      (i[40] = J),
      (i[41] = Y),
      (i[42] = X))
    : (X = i[42]);
  let Z;
  i[43] !== K || i[44] !== X || i[45] !== E
    ? ((Z = { ...E, toolResult: W, request: K, mcpAppHostAdapter: X }),
      (i[43] = K),
      (i[44] = X),
      (i[45] = E),
      (i[46] = Z))
    : (Z = i[46]);
  let Q;
  i[47] !== x || i[48] !== U || i[49] !== Z
    ? ((Q = (0, B.jsx)(ue, {
        conversationId: U,
        fullSurface: !0,
        hostId: n,
        lifetime: `component`,
        mcpAppId: x,
        showDialogTitle: !1,
        result: Z,
      })),
      (i[47] = x),
      (i[48] = U),
      (i[49] = Z),
      (i[50] = Q))
    : (Q = i[50]);
  let $;
  return (
    i[51] !== I || i[52] !== Q
      ? (($ = (0, B.jsx)(fe, { onFollowUp: I, children: Q })),
        (i[51] = I),
        (i[52] = Q),
        (i[53] = $))
      : ($ = i[53]),
    $
  );
}
var R, z, B;
function V() {
  return (V = e(() => {
    ((R = C()),
      b(),
      T(),
      (z = v()),
      d(),
      w(),
      m(),
      M(),
      N(),
      o(),
      k(),
      E(),
      O(),
      p(),
      s(),
      g(),
      f(),
      c(),
      x(),
      P(),
      F(),
      j(),
      (B = y()));
  }))();
}
V();
export { I as PersonalFinanceAccountDetail };
//# sourceMappingURL=account-detail-a4286108e32c.js.map
