const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./wallet-card-499ad382ef7a.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./CompilerIntrinsics-6c455d02932c.js",
      "./LocaleResolver-18772a29cc05.js",
      "./card-358ac982226b.js",
      "./src-6fce1607dcba.js",
      "./Buffer-894a440955a0.js",
      "./CancelablePromise-1b4ea2c20d28.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  $un as r,
  FE as i,
  GJt as a,
  Hcn as o,
  IE as s,
  Igt as c,
  KJt as l,
  LE as u,
  MQ as d,
  MS as f,
  NS as p,
  Nin as m,
  Oin as h,
  Qun as g,
  RE as _,
  RM as v,
  Rin as y,
  Sut as b,
  TE as x,
  UJt as S,
  UPt as C,
  U_t as w,
  Ucn as T,
  WJt as E,
  W_t as D,
  YPt as O,
  _7t as k,
  _Rt as A,
  _rt as j,
  cfn as M,
  eA as N,
  eln as P,
  f7t as F,
  grt as I,
  lS as L,
  m7t as ee,
  sfn as R,
  uS as z,
  vNt as B,
  vYt as V,
  wE as H,
  xut as U,
  y7t as te,
  zM as ne,
  zgt as W,
} from "./app-shared-122c56612a72.js";
import {
  At as re,
  Cd as G,
  Dt as ie,
  Et as K,
  Igt as q,
  Lgt as ae,
  M as oe,
  NMn as J,
  OLt as se,
  Ot as ce,
  _xt as le,
  j as ue,
  kLt as de,
  kt as fe,
  lan as pe,
  ran as me,
  vxt as he,
  wd as ge,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as _e,
  n as ve,
  r as ye,
  t as be,
} from "./mcp-plugin-logo-3b208023b9f0.js";
import { a as xe, n as Se } from "./mcp-tool-activity-label-4ef22769737d.js";
import { n as Ce, r as we, t as Te } from "./mcp-identifier-9c7a1c4cfd69.js";
import { n as Ee, t as De } from "./card-358ac982226b.js";
var Oe;
function ke() {
  return (ke = e(() => {
    Oe =
      `` +
      new URL(`record-and-replay-plugin-icon-c1c544d23f68.png`, import.meta.url)
        .href;
  }))();
}
function Ae({ name: e, serverName: t }) {
  return { kind: Me([t]), name: e, logoUrl: null, logoDarkUrl: null };
}
function je({ approval: e, connector: t, fallbackConnectorName: n }) {
  let r = Me([e.connector_id, e.connector_name]),
    i = r === `browserUse` || r === `recordAndReplay`;
  return {
    kind: r,
    name: t?.name ?? e.connector_name ?? n,
    logoUrl: i ? null : (t?.logoUrl ?? null),
    logoDarkUrl: i ? null : (t?.logoUrlDark ?? null),
  };
}
function Me(e) {
  return e.some(Pe)
    ? `recordAndReplay`
    : e.some(Ne)
      ? `computerUse`
      : e.some(we)
        ? `browserUse`
        : e.some(Fe)
          ? `messages`
          : `default`;
}
function Ne(e) {
  let t = Te(e);
  return t === `computer-use` || t.startsWith(`computer-use-`);
}
function Pe(e) {
  let t = Te(e);
  return (
    t === `record-replay` ||
    t === `record-and-replay` ||
    t.startsWith(`record-and-replay-`)
  );
}
function Fe(e) {
  let t = Te(e);
  return t === `messages` || t.startsWith(`messages-`);
}
function Ie() {
  return (Ie = e(() => {
    (V(), Ce());
  }))();
}
function Le(e) {
  let t = (0, Y.c)(38),
    {
      ApprovalCard: n,
      collapseToolParams: r,
      conversationId: i,
      hostId: o,
      requestId: s,
      headerContent: c,
      title: l,
      reason: f,
      toolParams: p,
      toolParamsDisplay: h,
      persist: g,
      subtitle: _,
      riskLevel: v,
      approveDisabled: y,
      acceptContent: b,
      onReply: x,
    } = e,
    C = ee(a),
    w = d(g),
    T = v === `high`,
    E;
  t[0] !== p || t[1] !== h
    ? ((E = Ve(p, h)), (t[0] = p), (t[1] = h), (t[2] = E))
    : (E = t[2]);
  let D = E,
    O = (0, tt.useRef)(!1),
    k;
  t[3] !== b ||
  t[4] !== i ||
  t[5] !== o ||
  t[6] !== x ||
  t[7] !== s ||
  t[8] !== C
    ? ((k = (e, t) => {
        let n = t === void 0 ? null : t;
        if (O.current) return !1;
        O.current = x == null;
        let r = A(e, e === `accept` && n != null ? { persist: n } : null, b);
        return (
          (x == null
            ? S(C, o).replyWithMcpServerElicitationResponse(i, s, r)
            : x(r)
          ).catch(() => {
            O.current = !1;
          }),
          !0
        );
      }),
      (t[3] = b),
      (t[4] = i),
      (t[5] = o),
      (t[6] = x),
      (t[7] = s),
      (t[8] = C),
      (t[9] = k))
    : (k = t[9]);
  let M = k,
    N;
  t[10] !== y || t[11] !== x || t[12] !== M
    ? ((N = (e) => {
        y || (M(`accept`, e === void 0 ? null : e) && x == null && pe());
      }),
      (t[10] = y),
      (t[11] = x),
      (t[12] = M),
      (t[13] = N))
    : (N = t[13]);
  let P = N,
    F;
  t[14] !== c || t[15] !== T
    ? ((F = T
        ? (0, X.jsxs)(X.Fragment, {
            children: [
              (0, X.jsx)(u, {
                className: `shrink-0 text-warning`,
                "aria-hidden": !1,
                asset: j,
              }),
              (0, X.jsx)(`span`, {
                className: `font-medium text-warning`,
                children: (0, X.jsx)(m, {
                  id: `composer.mcpToolCallApproval.elevatedRiskLabel`,
                  defaultMessage: `Elevated Risk`,
                  description: `Header label for elevated-risk MCP approval requests`,
                }),
              }),
            ],
          })
        : c),
      (t[14] = c),
      (t[15] = T),
      (t[16] = F))
    : (F = t[16]);
  let I = F,
    L;
  t[17] !== r || t[18] !== D
    ? ((L =
        D.length > 0
          ? (0, X.jsx)(He, { collapsible: r, toolParamEntries: D })
          : null),
      (t[17] = r),
      (t[18] = D),
      (t[19] = L))
    : (L = t[19]);
  let R =
      !y && w.includes(`session`) ? { onClick: () => P(`session`) } : void 0,
    z = !y && w.includes(`always`) ? { onClick: () => P(`always`) } : void 0,
    B;
  t[20] === P ? (B = t[21]) : ((B = () => P()), (t[20] = P), (t[21] = B));
  let V;
  t[22] === M
    ? (V = t[23])
    : ((V = () => {
        M(`decline`);
      }),
      (t[22] = M),
      (t[23] = V));
  let H;
  t[24] !== y || t[25] !== R || t[26] !== z || t[27] !== B || t[28] !== V
    ? ((H = {
        scopedApproveAction: R,
        leadingAction: z,
        approveDisabled: y,
        onApprove: B,
        onDeny: V,
      }),
      (t[24] = y),
      (t[25] = R),
      (t[26] = z),
      (t[27] = B),
      (t[28] = V),
      (t[29] = H))
    : (H = t[29]);
  let U;
  return (
    t[30] !== n ||
    t[31] !== f ||
    t[32] !== I ||
    t[33] !== _ ||
    t[34] !== H ||
    t[35] !== L ||
    t[36] !== l
      ? ((U = (0, X.jsx)(n, {
          headerContent: I,
          title: l,
          subtitle: _,
          reason: f,
          details: L,
          actions: H,
        })),
        (t[30] = n),
        (t[31] = f),
        (t[32] = I),
        (t[33] = _),
        (t[34] = H),
        (t[35] = L),
        (t[36] = l),
        (t[37] = U))
      : (U = t[37]),
    U
  );
}
function Re(e) {
  let t = (0, Y.c)(114),
    {
      ApprovalCard: n,
      conversationId: r,
      hostId: a,
      requestId: o,
      elicitation: s,
      onReply: l,
    } = e,
    u = y(),
    d = s.kind === `generic` ? s.browserEmailOtp : void 0,
    f = k(d == null ? null : c, r),
    p;
  t[0] !== s.approval || t[1] !== s.kind
    ? ((p = s.kind === `mcpToolCall` ? [s.approval.connector_id] : []),
      (t[0] = s.approval),
      (t[1] = s.kind),
      (t[2] = p))
    : (p = t[2]);
  let h;
  t[3] !== a || t[4] !== p
    ? ((h = { appIds: p, hostId: a }), (t[3] = a), (t[4] = p), (t[5] = h))
    : (h = t[5]);
  let { data: g } = he(h),
    _,
    v,
    b,
    x,
    S,
    C,
    w,
    T;
  if (
    t[6] !== n ||
    t[7] !== r ||
    t[8] !== s.approval ||
    t[9] !== s.approvalPresentation ||
    t[10] !== s.kind ||
    t[11] !== s.message ||
    t[12] !== s.metadata ||
    t[13] !== s.persist ||
    t[14] !== s.riskLevel ||
    t[15] !== s.serverName ||
    t[16] !== s.subtitle ||
    t[17] !== s.toolParams ||
    t[18] !== s.toolParamsDisplay ||
    t[19] !== d ||
    t[20] !== a ||
    t[21] !== u ||
    t[22] !== l ||
    t[23] !== f ||
    t[24] !== o ||
    t[25] !== g
  ) {
    w = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = g === void 0 ? [] : g;
      if (d != null && f?.isLoading) {
        let e;
        (t[34] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(i, {})), (t[34] = e))
          : (e = t[34]),
          (w = e));
        break bb0;
      }
      if (s.kind === `generic`) {
        let e;
        t[35] !== s.message || t[36] !== s.metadata
          ? ((e = qe({ message: s.message, metadata: s.metadata })),
            (t[35] = s.message),
            (t[36] = s.metadata),
            (t[37] = e))
          : (e = t[37]);
        let i = e,
          c;
        if (t[38] !== s.serverName || t[39] !== u) {
          let e = s.serverName.trim(),
            n = Ke(s.serverName);
          ((n ??=
            e.length > 0
              ? e
              : u.formatMessage({
                  id: `composer.mcpServerElicitation.generic.serverFallbackName`,
                  defaultMessage: `Server`,
                  description: `Fallback name shown when an unknown MCP server elicitation does not include a usable server name`,
                })),
            (c = Ae({ name: n, serverName: s.serverName })),
            (t[38] = s.serverName),
            (t[39] = u),
            (t[40] = c));
        } else c = t[40];
        let p = c,
          h = f?.data?.aeon_kind === `orbit` ? f.data.display_name : `ChatGPT`,
          g = d != null && (l == null || f?.isError === !0),
          _ = i.title,
          v = i.reason;
        if (d != null) {
          let e;
          (t[41] !== h || t[42] !== f?.isError
            ? ((e = f?.isError
                ? (0, X.jsx)(m, {
                    id: `composer.browserEmailOtp.unavailable`,
                    defaultMessage: `Automatic filling is unavailable`,
                    description: `Title of a disabled email verification-code approval when the current agent identity could not be loaded. The user can choose Deny to enter the code manually.`,
                  })
                : (0, X.jsx)(m, {
                    id: `composer.browserEmailOtp.title`,
                    defaultMessage: `Allow {name} to fill this verification code?`,
                    description: `Permission prompt title for filling a code from connected email into a website. {name} is the current agent's display name or ChatGPT. Permission applies only to this code.`,
                    values: { name: h },
                  })),
              (t[41] = h),
              (t[42] = f?.isError),
              (t[43] = e))
            : (e = t[43]),
            (_ = e));
          let n;
          (t[44] !== h || t[45] !== d || t[46] !== u || t[47] !== f?.isError
            ? ((n = f?.isError
                ? null
                : u.formatMessage(
                    {
                      id: `composer.browserEmailOtp.description`,
                      defaultMessage: `A verification code from your connected email will be sent privately to {origin}. {name} cannot see the code. You can also enter it yourself.`,
                      description: `Body of an Allow/Deny permission prompt for a website verification code. {origin} is the HTTPS website origin. {name} is the current agent's display name or ChatGPT; that agent cannot read the code delivered privately to the website.`,
                    },
                    { origin: d.origin, name: h },
                  )),
              (t[44] = h),
              (t[45] = d),
              (t[46] = u),
              (t[47] = f?.isError),
              (t[48] = n))
            : (n = t[48]),
            (v = n));
        }
        let y;
        t[49] === d
          ? (y = t[50])
          : ((y = d == null ? void 0 : { approved: !0 }),
            (t[49] = d),
            (t[50] = y));
        let b;
        t[51] !== s.subtitle || t[52] !== u || t[53] !== g
          ? ((b = g
              ? u.formatMessage({
                  id: `composer.browserEmailOtp.manualEntryRequired`,
                  defaultMessage: `Automatic filling is unavailable here. Choose Deny to enter the code yourself.`,
                  description: `Explains why automatic email-code filling is disabled for this request. Selecting the Deny button continues to the manual code-entry prompt.`,
                })
              : s.subtitle),
            (t[51] = s.subtitle),
            (t[52] = u),
            (t[53] = g),
            (t[54] = b))
          : (b = t[54]);
        let x = d == null ? p.kind : `browserUse`,
          S;
        t[55] === x
          ? (S = t[56])
          : ((S = (0, X.jsx)(ze, { kind: x })), (t[55] = x), (t[56] = S));
        let C = d?.origin ?? p.name,
          T;
        t[57] === C
          ? (T = t[58])
          : ((T = (0, X.jsx)(`span`, { children: C })),
            (t[57] = C),
            (t[58] = T));
        let E;
        t[59] !== S || t[60] !== T
          ? ((E = (0, X.jsxs)(X.Fragment, { children: [S, T] })),
            (t[59] = S),
            (t[60] = T),
            (t[61] = E))
          : (E = t[61]);
        let D;
        (t[62] !== n ||
        t[63] !== r ||
        t[64] !== s.persist ||
        t[65] !== s.riskLevel ||
        t[66] !== s.toolParams ||
        t[67] !== s.toolParamsDisplay ||
        t[68] !== a ||
        t[69] !== g ||
        t[70] !== l ||
        t[71] !== v ||
        t[72] !== o ||
        t[73] !== E ||
        t[74] !== y ||
        t[75] !== b ||
        t[76] !== _
          ? ((D = (0, X.jsx)(Le, {
              ApprovalCard: n,
              onReply: l,
              conversationId: r,
              hostId: a,
              requestId: o,
              title: _,
              reason: v,
              acceptContent: y,
              approveDisabled: g,
              persist: s.persist,
              riskLevel: s.riskLevel,
              subtitle: b,
              toolParams: s.toolParams,
              toolParamsDisplay: s.toolParamsDisplay,
              headerContent: E,
            })),
            (t[62] = n),
            (t[63] = r),
            (t[64] = s.persist),
            (t[65] = s.riskLevel),
            (t[66] = s.toolParams),
            (t[67] = s.toolParamsDisplay),
            (t[68] = a),
            (t[69] = g),
            (t[70] = l),
            (t[71] = v),
            (t[72] = o),
            (t[73] = E),
            (t[74] = y),
            (t[75] = b),
            (t[76] = _),
            (t[77] = D))
          : (D = t[77]),
          (w = D));
        break bb0;
      }
      _ = s.approval;
      let c = u.formatMessage({
          id: `composer.mcpToolCallApproval.connectorFallbackName`,
          defaultMessage: `Connector`,
          description: `Fallback connector name shown when an MCP tool call approval cannot be matched to connector metadata`,
        }),
        p = e.find((e) => e.id === _.connector_id) ?? null;
      ((S = je({
        approval: _,
        connector:
          p == null
            ? null
            : { logoUrl: p.iconUrl, logoUrlDark: p.iconUrlDark, name: p.name },
        fallbackConnectorName: c,
      })),
        (T = S.kind === `messages`),
        (x = u.formatMessage(
          {
            id: `composer.mcpToolCallApproval.connectorLogoAlt`,
            defaultMessage: `{name} logo`,
            description: `Alt text for connector logos in MCP tool call approvals`,
          },
          { name: S.name },
        )));
      let h;
      (t[78] !== s.approvalPresentation || t[79] !== u
        ? ((h =
            s.approvalPresentation == null
              ? null
              : U(s.approvalPresentation, u)),
          (t[78] = s.approvalPresentation),
          (t[79] = u),
          (t[80] = h))
        : (h = t[80]),
        (b = h),
        (v = b == null ? Se({ approval: _, matchingApp: p }) : null),
        (C =
          v == null ? Be(s.message, S.name) : (0, X.jsx)(ye, { message: v })));
    }
    ((t[6] = n),
      (t[7] = r),
      (t[8] = s.approval),
      (t[9] = s.approvalPresentation),
      (t[10] = s.kind),
      (t[11] = s.message),
      (t[12] = s.metadata),
      (t[13] = s.persist),
      (t[14] = s.riskLevel),
      (t[15] = s.serverName),
      (t[16] = s.subtitle),
      (t[17] = s.toolParams),
      (t[18] = s.toolParamsDisplay),
      (t[19] = d),
      (t[20] = a),
      (t[21] = u),
      (t[22] = l),
      (t[23] = f),
      (t[24] = o),
      (t[25] = g),
      (t[26] = _),
      (t[27] = v),
      (t[28] = b),
      (t[29] = x),
      (t[30] = S),
      (t[31] = C),
      (t[32] = w),
      (t[33] = T));
  } else
    ((_ = t[26]),
      (v = t[27]),
      (b = t[28]),
      (x = t[29]),
      (S = t[30]),
      (C = t[31]),
      (w = t[32]),
      (T = t[33]));
  if (w !== Symbol.for(`react.early_return_sentinel`)) return w;
  let E = C,
    D = v != null,
    O = b?.message ?? E,
    A;
  t[81] !== v || t[82] !== u
    ? ((A =
        v?.description == null
          ? null
          : u.formatMessage(v.description, v.values)),
      (t[81] = v),
      (t[82] = u),
      (t[83] = A))
    : (A = t[83]);
  let j = b?.toolParamsDisplay ?? s.toolParamsDisplay,
    M;
  t[84] !== _.connector_id ||
  t[85] !== x ||
  t[86] !== a ||
  t[87] !== S.kind ||
  t[88] !== S.logoDarkUrl ||
  t[89] !== S.logoUrl ||
  t[90] !== S.name ||
  t[91] !== T
    ? ((M = T
        ? (0, X.jsx)(be, {
            alt: x,
            className: `icon-sm rounded-sm object-contain`,
            fallback: (0, X.jsx)(L, { className: `icon-sm text-secondary` }),
            hostId: a,
            knownAppId: S.name,
            logoUrl: S.logoUrl,
            logoDarkUrl: S.logoDarkUrl,
            pluginId: _.connector_id,
          })
        : (0, X.jsx)(se, {
            alt: x,
            className: `icon-sm rounded-sm object-contain`,
            knownAppId: S.name,
            logoUrl: S.logoUrl,
            logoDarkUrl: S.logoDarkUrl,
            fallback: (0, X.jsx)(ze, { kind: S.kind }),
          })),
      (t[84] = _.connector_id),
      (t[85] = x),
      (t[86] = a),
      (t[87] = S.kind),
      (t[88] = S.logoDarkUrl),
      (t[89] = S.logoUrl),
      (t[90] = S.name),
      (t[91] = T),
      (t[92] = M))
    : (M = t[92]);
  let N;
  t[93] === S.name
    ? (N = t[94])
    : ((N = (0, X.jsx)(`span`, { children: S.name })),
      (t[93] = S.name),
      (t[94] = N));
  let P;
  t[95] !== M || t[96] !== N
    ? ((P = (0, X.jsxs)(X.Fragment, { children: [M, N] })),
      (t[95] = M),
      (t[96] = N),
      (t[97] = P))
    : (P = t[97]);
  let F;
  return (
    t[98] !== n ||
    t[99] !== _.persist ||
    t[100] !== _.tool_params ||
    t[101] !== r ||
    t[102] !== s.approveDisabled ||
    t[103] !== s.riskLevel ||
    t[104] !== s.subtitle ||
    t[105] !== a ||
    t[106] !== l ||
    t[107] !== o ||
    t[108] !== P ||
    t[109] !== D ||
    t[110] !== O ||
    t[111] !== A ||
    t[112] !== j
      ? ((F = (0, X.jsx)(Le, {
          ApprovalCard: n,
          onReply: l,
          collapseToolParams: D,
          conversationId: r,
          hostId: a,
          requestId: o,
          title: O,
          reason: A,
          toolParams: _.tool_params,
          toolParamsDisplay: j,
          persist: _.persist,
          riskLevel: s.riskLevel,
          subtitle: s.subtitle,
          approveDisabled: s.approveDisabled,
          headerContent: P,
        })),
        (t[98] = n),
        (t[99] = _.persist),
        (t[100] = _.tool_params),
        (t[101] = r),
        (t[102] = s.approveDisabled),
        (t[103] = s.riskLevel),
        (t[104] = s.subtitle),
        (t[105] = a),
        (t[106] = l),
        (t[107] = o),
        (t[108] = P),
        (t[109] = D),
        (t[110] = O),
        (t[111] = A),
        (t[112] = j),
        (t[113] = F))
      : (F = t[113]),
    F
  );
}
function ze(e) {
  let t = (0, Y.c)(4),
    { kind: n } = e;
  switch (n) {
    case `browserUse`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(ue, { className: `icon-sm text-secondary` })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `computerUse`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(q, { className: `icon-sm text-secondary` })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `recordAndReplay`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(`img`, {
              alt: ``,
              className: `icon-sm rounded-[3px] object-contain`,
              draggable: !1,
              src: Oe,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `messages`:
    case `default`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, X.jsx)(L, { className: `icon-sm text-secondary` })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
  }
}
function Be(e, t) {
  let n = /^Allow\s+(.+?)\s+to\s+run\s+tool\s+"([^"]+)"\?$/.exec(e);
  return n == null
    ? e
    : (0, X.jsx)(m, {
        id: `composer.mcpToolCallApproval.formattedToolTitle`,
        defaultMessage: `Allow {connectorName} to run <tool>{toolName}</tool> tool?`,
        description: `MCP tool call approval title with the tool name emphasized`,
        values: {
          connectorName: t,
          toolName: n[2],
          tool: (e) =>
            (0, X.jsx)(`span`, { className: `font-medium`, children: e }),
        },
      });
}
function Ve(e, t) {
  return (
    t ??
    (e == null
      ? []
      : Object.entries(e).map(([e, t]) => ({
          name: e,
          value: t,
          displayName: (0, et.default)(e.trim()),
        })))
  );
}
function He(e) {
  let t = (0, Y.c)(17),
    { collapsible: n, toolParamEntries: r } = e,
    [i, a] = (0, tt.useState)(!1),
    [s, c] = (0, tt.useState)(!1),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = {}), (t[0] = l))
    : (l = t[0]);
  let [u, d] = (0, tt.useState)(l),
    p;
  t[1] !== s || t[2] !== r
    ? ((p = s ? r : r.slice(0, it)), (t[1] = s), (t[2] = r), (t[3] = p))
    : (p = t[3]);
  let h = p,
    g = r.length - h.length,
    _ = s && r.length > it,
    v;
  t[4] !== n || t[5] !== i
    ? ((v = n
        ? (0, X.jsxs)(`button`, {
            type: `button`,
            "aria-expanded": i,
            className: at,
            onClick: () => {
              a(Ue);
            },
            children: [
              (0, X.jsx)(`span`, {
                children: i
                  ? (0, X.jsx)(m, {
                      id: `composer.mcpToolCallApproval.toolParam.hideDetails`,
                      defaultMessage: `Hide details`,
                      description: `Button label to collapse the full arguments for an MCP tool call approval`,
                    })
                  : (0, X.jsx)(m, {
                      id: `composer.mcpToolCallApproval.toolParam.showDetails`,
                      defaultMessage: `Show details`,
                      description: `Button label to expand the full arguments for an MCP tool call approval`,
                    }),
              }),
              (0, X.jsx)(f, {
                className: o(
                  `icon-2xs transition-transform duration-basic`,
                  i && `rotate-180`,
                ),
              }),
            ],
          })
        : null),
      (t[4] = n),
      (t[5] = i),
      (t[6] = v))
    : (v = t[6]);
  let y;
  t[7] !== _ ||
  t[8] !== n ||
  t[9] !== h ||
  t[10] !== u ||
  t[11] !== g ||
  t[12] !== i
    ? ((y =
        (!n || i) &&
        (0, X.jsxs)(X.Fragment, {
          children: [
            h.map((e, t) => {
              let n = `${e.name}:${t}`;
              return (0, X.jsx)(
                We,
                {
                  label: e.displayName,
                  value: e.value,
                  isExpanded: u[n] === !0,
                  onToggle: () => {
                    d((e) => ({ ...e, [n]: !e[n] }));
                  },
                },
                n,
              );
            }),
            g > 0 &&
              (0, X.jsxs)(`button`, {
                type: `button`,
                className: at,
                onClick: () => {
                  c(!0);
                },
                children: [
                  (0, X.jsx)(`span`, {
                    children: (0, X.jsx)(m, {
                      id: `composer.mcpToolCallApproval.toolParam.more`,
                      defaultMessage: `Show {count} more items`,
                      description: `Button label to reveal additional MCP tool call parameters in the compact approval UI`,
                      values: { count: g },
                    }),
                  }),
                  (0, X.jsx)(f, { className: `icon-2xs` }),
                ],
              }),
            _ &&
              (0, X.jsxs)(`button`, {
                type: `button`,
                className: at,
                onClick: () => {
                  c(!1);
                },
                children: [
                  (0, X.jsx)(`span`, {
                    children: (0, X.jsx)(m, {
                      id: `composer.mcpToolCallApproval.toolParam.less`,
                      defaultMessage: `Show fewer items`,
                      description: `Button label to collapse additional MCP tool call parameters in the compact approval UI`,
                    }),
                  }),
                  (0, X.jsx)(f, { className: `icon-2xs rotate-180` }),
                ],
              }),
          ],
        })),
      (t[7] = _),
      (t[8] = n),
      (t[9] = h),
      (t[10] = u),
      (t[11] = g),
      (t[12] = i),
      (t[13] = y))
    : (y = t[13]);
  let b;
  return (
    t[14] !== v || t[15] !== y
      ? ((b = (0, X.jsxs)(X.Fragment, { children: [v, y] })),
        (t[14] = v),
        (t[15] = y),
        (t[16] = b))
      : (b = t[16]),
    b
  );
}
function Ue(e) {
  return !e;
}
function We(e) {
  let t = (0, Y.c)(41),
    { label: n, value: r, isExpanded: i, onToggle: a } = e,
    s = y(),
    c;
  t[0] === r ? (c = t[1]) : ((c = Ze(r)), (t[0] = r), (t[1] = c));
  let l = c,
    u = i ? l.expandedText : l.previewText,
    d = l.isExpandable;
  if (!d) {
    let e;
    t[2] !== l.kind || t[3] !== d || t[4] !== u
      ? ((e = (0, X.jsx)(Ge, {
          displayKind: l.kind,
          isExpandable: d,
          isExpanded: !1,
          valueContent: u,
        })),
        (t[2] = l.kind),
        (t[3] = d),
        (t[4] = u),
        (t[5] = e))
      : (e = t[5]);
    let r;
    return (
      t[6] !== n || t[7] !== e
        ? ((r = (0, X.jsx)(ce, { label: n, children: e })),
          (t[6] = n),
          (t[7] = e),
          (t[8] = r))
        : (r = t[8]),
      r
    );
  }
  let p;
  t[9] !== s || t[10] !== i
    ? ((p = i
        ? s.formatMessage({
            id: `composer.mcpToolCallApproval.toolParam.collapse.short`,
            defaultMessage: `Collapse`,
            description: `Short inline label for collapsing an MCP tool call parameter value`,
          })
        : s.formatMessage({
            id: `composer.mcpToolCallApproval.toolParam.expand.short`,
            defaultMessage: `Expand`,
            description: `Short inline label for expanding an MCP tool call parameter value`,
          })),
      (t[9] = s),
      (t[10] = i),
      (t[11] = p))
    : (p = t[11]);
  let m = p,
    h;
  t[12] !== l.kind || t[13] !== d || t[14] !== i || t[15] !== u
    ? ((h = (0, X.jsx)(`div`, {
        className: `w-full min-w-0`,
        children: (0, X.jsx)(Ge, {
          displayKind: l.kind,
          isExpandable: d,
          isExpanded: i,
          valueContent: u,
        }),
      })),
      (t[12] = l.kind),
      (t[13] = d),
      (t[14] = i),
      (t[15] = u),
      (t[16] = h))
    : (h = t[16]);
  let g;
  t[17] !== s || t[18] !== i || t[19] !== n
    ? ((g = i
        ? s.formatMessage(
            {
              id: `composer.mcpToolCallApproval.toolParam.collapse.label`,
              defaultMessage: `Collapse {label}`,
              description: `Accessible label for collapsing an MCP tool call parameter value`,
            },
            { label: n },
          )
        : s.formatMessage(
            {
              id: `composer.mcpToolCallApproval.toolParam.expand.label`,
              defaultMessage: `Expand {label}`,
              description: `Accessible label for expanding an MCP tool call parameter value`,
            },
            { label: n },
          )),
      (t[17] = s),
      (t[18] = i),
      (t[19] = n),
      (t[20] = g))
    : (g = t[20]);
  let _;
  t[21] === m
    ? (_ = t[22])
    : ((_ = (0, X.jsx)(`span`, { children: m })), (t[21] = m), (t[22] = _));
  let v = i && `rotate-180`,
    b;
  t[23] === v
    ? (b = t[24])
    : ((b = o(`icon-2xs transition-transform duration-basic`, v)),
      (t[23] = v),
      (t[24] = b));
  let x;
  t[25] === b
    ? (x = t[26])
    : ((x = (0, X.jsx)(f, { className: b })), (t[25] = b), (t[26] = x));
  let S;
  t[27] !== _ || t[28] !== x
    ? ((S = (0, X.jsxs)(`span`, {
        className: `flex items-center gap-1 text-codex-description opacity-70 hover:opacity-100`,
        children: [_, x],
      })),
      (t[27] = _),
      (t[28] = x),
      (t[29] = S))
    : (S = t[29]);
  let C;
  t[30] !== i || t[31] !== a || t[32] !== g || t[33] !== S
    ? ((C = (0, X.jsx)(`button`, {
        type: `button`,
        "aria-expanded": i,
        "aria-label": g,
        className: `mt-auto shrink-0 cursor-interaction self-end text-size-chat-sm leading-5`,
        onClick: a,
        children: S,
      })),
      (t[30] = i),
      (t[31] = a),
      (t[32] = g),
      (t[33] = S),
      (t[34] = C))
    : (C = t[34]);
  let w;
  t[35] !== C || t[36] !== h
    ? ((w = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 flex-col items-start gap-1`,
        children: [h, C],
      })),
      (t[35] = C),
      (t[36] = h),
      (t[37] = w))
    : (w = t[37]);
  let T;
  return (
    t[38] !== n || t[39] !== w
      ? ((T = (0, X.jsx)(ce, { label: n, children: w })),
        (t[38] = n),
        (t[39] = w),
        (t[40] = T))
      : (T = t[40]),
    T
  );
}
function Ge(e) {
  let t = (0, Y.c)(15),
    { displayKind: n, isExpandable: r, isExpanded: i, valueContent: a } = e,
    s =
      !i && r
        ? `after:pointer-events-none after:absolute after:right-0 after:bottom-0 after:left-0 after:h-6 after:bg-gradient-to-b after:from-transparent after:to-background-primary-soft after:content-['']`
        : null,
    c;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((c =
        n === `json`
          ? o(
              `min-w-0 break-words`,
              !i && `line-clamp-12 whitespace-pre-wrap`,
              i && `whitespace-pre-wrap`,
            )
          : o(
              `min-w-0 break-words whitespace-pre-wrap`,
              !i && r && `line-clamp-4`,
            )),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = c))
    : (c = t[3]);
  let l = c,
    u;
  t[4] === s
    ? (u = t[5])
    : ((u = o(`relative min-w-0`, s)), (t[4] = s), (t[5] = u));
  let d;
  t[6] !== n || t[7] !== a
    ? ((d = n === `text` ? (0, X.jsx)(fe, { children: a }) : a),
      (t[6] = n),
      (t[7] = a),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] !== d || t[10] !== l
    ? ((f = (0, X.jsx)(`div`, { className: l, children: d })),
      (t[9] = d),
      (t[10] = l),
      (t[11] = f))
    : (f = t[11]);
  let p;
  return (
    t[12] !== u || t[13] !== f
      ? ((p = (0, X.jsx)(`div`, { className: u, children: f })),
        (t[12] = u),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function Ke(e) {
  let t = e.trim().replace(/^connector[_-]/, ``);
  return t.length === 0 ? null : (0, et.default)(t);
}
function qe({ message: e, metadata: t }) {
  let n = Ye(t),
    r = Je(e, n);
  return n != null && Xe(r)
    ? { title: n, reason: null }
    : { title: r, reason: n };
}
function Je(e, t) {
  let n = e.trim();
  if (t == null) return n;
  let r = `Reason: ${t}`;
  if (!n.endsWith(r)) return n;
  let i = n.slice(0, -r.length).trim();
  return i.length > 0 ? i : n;
}
function Ye(e) {
  if (e == null || Array.isArray(e) || typeof e != `object` || !(`reason` in e))
    return null;
  let t = e.reason;
  if (typeof t != `string`) return null;
  let n = t.trim();
  return n.length > 0 ? n : null;
}
function Xe(e) {
  let t = e.trim().toLowerCase();
  return (
    t === `tool call needs your approval.` ||
    t === `tool call needs your approval`
  );
}
function Ze(e) {
  if (typeof e == `string`)
    return {
      expandedText: e,
      previewText: e,
      kind: `text`,
      isExpandable: Qe(e),
    };
  if (typeof e == `number` || typeof e == `boolean` || e == null) {
    let t = String(e);
    return { expandedText: t, previewText: t, kind: `text`, isExpandable: !1 };
  }
  let t = $e(JSON.stringify(e) ?? ``);
  return {
    expandedText: JSON.stringify(e, null, 2) ?? ``,
    previewText: t.text,
    kind: `json`,
    isExpandable: t.truncated,
  };
}
function Qe(e) {
  let t = 1;
  for (let n of e)
    if (
      n ===
        `
` &&
      ((t += 1), t > nt)
    )
      return !0;
  return e.length > rt;
}
function $e(e) {
  return e.length <= 48
    ? { text: e, truncated: !1 }
    : { text: `${e.slice(0, 47)}…`, truncated: !0 };
}
var Y, et, tt, X, nt, rt, it, at;
function ot() {
  return (ot = e(() => {
    ((Y = R()),
      I(),
      T(),
      (et = t(J(), 1)),
      F(),
      B(),
      (tt = M()),
      h(),
      E(),
      b(),
      le(),
      ke(),
      me(),
      de(),
      _(),
      s(),
      z(),
      oe(),
      p(),
      ae(),
      W(),
      l(),
      re(),
      xe(),
      _e(),
      Ie(),
      ve(),
      (X = P()),
      (nt = 4),
      (rt = 120),
      (it = 4),
      (at = `text-size-chat-sm me-auto ms-0 flex w-fit cursor-interaction items-center gap-1 leading-5 text-codex-description opacity-70 hover:opacity-100`));
  }))();
}
function st(e) {
  let t = (0, ct.c)(11),
    { error: n, requestRemainsPending: r } = e,
    i = r !== void 0 && r;
  bb0: switch (n.type) {
    case `unavailable`:
      switch (n.reason) {
        case `credentialMissing`: {
          let e;
          return (
            t[0] === Symbol.for(`react.memo_cache_sentinel`)
              ? ((e = (0, Z.jsx)(m, {
                  id: `composer.userVerification.credentialMissing`,
                  defaultMessage: `No verification credential is available on this device`,
                  description: `Explains that no local signing credential exists; this screen does not enroll credentials`,
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          );
        }
        case `biometricsUnavailable`: {
          let e;
          return (
            t[1] === Symbol.for(`react.memo_cache_sentinel`)
              ? ((e = (0, Z.jsx)(m, {
                  id: `composer.userVerification.biometricsUnavailable`,
                  defaultMessage: `Biometric verification is currently unavailable on this device`,
                  description: `Explains that the device cannot currently authenticate with biometrics`,
                })),
                (t[1] = e))
              : (e = t[1]),
            e
          );
        }
        case `providerUnavailable`: {
          let e;
          return (
            t[2] === Symbol.for(`react.memo_cache_sentinel`)
              ? ((e = (0, Z.jsx)(m, {
                  id: `composer.userVerification.providerUnavailable`,
                  defaultMessage: `Identity verification is unavailable for this request`,
                  description: `Explains that local signing is unsupported or unavailable for this request`,
                })),
                (t[2] = e))
              : (e = t[2]),
            e
          );
        }
      }
    case `cancelled`: {
      if (n.reason === `interrupted`) {
        let e;
        return (
          t[3] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, Z.jsx)(m, {
                id: `composer.userVerification.interrupted`,
                defaultMessage: `Identity verification was interrupted`,
                description: `Status when the signing attempt is interrupted by a changed account, connection, or request`,
              })),
              (t[3] = e))
            : (e = t[3]),
          e
        );
      }
      let e;
      return (
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Z.jsx)(m, {
              id: `composer.userVerification.cancelled`,
              defaultMessage: `Identity verification was cancelled`,
              description: `Status after the user cancels biometric verification`,
            })),
            (t[4] = e))
          : (e = t[4]),
        e
      );
    }
    case `failed`:
      if (n.reason === `authenticationFailed`) {
        if (i) {
          let e;
          return (
            t[5] === Symbol.for(`react.memo_cache_sentinel`)
              ? ((e = (0, Z.jsx)(m, {
                  id: `composer.userVerification.authenticationFailedPending`,
                  defaultMessage: `Biometric verification did not succeed. You can try again`,
                  description: `Biometric authentication failed, but the request remains pending and can be retried`,
                })),
                (t[5] = e))
              : (e = t[5]),
            e
          );
        }
        let e;
        return (
          t[6] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, Z.jsx)(m, {
                id: `composer.userVerification.authenticationFailed`,
                defaultMessage: `Biometric verification did not succeed. The request was cancelled`,
                description: `Explains that failed biometric authentication cancelled the request without approving it`,
              })),
              (t[6] = e))
            : (e = t[6]),
          e
        );
      }
      if (n.reason === `timeout`) {
        if (i) {
          let e;
          return (
            t[7] === Symbol.for(`react.memo_cache_sentinel`)
              ? ((e = (0, Z.jsx)(m, {
                  id: `composer.userVerification.timeoutPending`,
                  defaultMessage: `Identity verification timed out. You can try again`,
                  description: `Biometric authentication timed out, but the request remains pending and can be retried`,
                })),
                (t[7] = e))
              : (e = t[7]),
            e
          );
        }
        let e;
        return (
          t[8] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, Z.jsx)(m, {
                id: `composer.userVerification.timeout`,
                defaultMessage: `Identity verification timed out. The request was cancelled`,
                description: `Explains that the biometric verification time limit elapsed and the request was cancelled without approval`,
              })),
              (t[8] = e))
            : (e = t[8]),
          e
        );
      }
      break bb0;
  }
  if (i) {
    let e;
    return (
      t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(m, {
            id: `composer.userVerification.failedPending`,
            defaultMessage: `Identity verification could not be completed. The request is still pending`,
            description: `A local verification attempt failed without approving or cancelling the pending request`,
          })),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let a;
  return (
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Z.jsx)(m, {
          id: `composer.userVerification.failed`,
          defaultMessage: `Identity verification could not be completed. The request was cancelled`,
          description: `Safe fallback after a signing or transport failure; no raw device error or challenge is displayed`,
        })),
        (t[10] = a))
      : (a = t[10]),
    a
  );
}
var ct, Z;
function lt() {
  return (lt = e(() => {
    ((ct = R()), h(), (Z = P()));
  }))();
}
function ut({
  appInfo: e,
  conversationId: t,
  requestId: n,
  messagingContext: r,
}) {
  if (e == null) return;
  let i;
  try {
    i = new URL(
      e.chatGptDesktopAuthOrigin ??
        e.chatGptApiBaseUrl ??
        `https://chatgpt.com`,
    );
  } catch {
    return;
  }
  if (i.protocol !== `https:` || i.username || i.password) return;
  let a;
  if (
    i.hostname === `chatgpt-staging.com` ||
    i.hostname.endsWith(`.chatgpt-staging.com`)
  )
    a = `https://chatgpt-staging.com`;
  else if (i.hostname === `chatgpt.com` || i.hostname.endsWith(`.chatgpt.com`))
    a = `https://chatgpt.com`;
  else return;
  let o = new URL(`/elicitation`, a);
  return (
    o.searchParams.set(`thread_id`, t),
    o.searchParams.set(`request_id`, n.toString()),
    r != null &&
      (o.searchParams.set(`room_id`, r.roomId),
      o.searchParams.set(`message_id`, r.messageId)),
    o.href
  );
}
function dt(e) {
  let t = (0, ht.c)(57),
    {
      conversationId: r,
      elicitation: i,
      hostId: o,
      requestId: s,
      beforeBegin: c,
      beforeAccept: l,
      beginVerification: u,
      onDeny: d,
      onOutcome: f,
      preserveRequestOnFailure: p,
      messagingContext: m,
    } = e,
    h = p !== void 0 && p,
    g = ee(a),
    _ = ge(),
    { data: y } = te(v),
    b = n.userVerification != null,
    x = i.metadata,
    C =
      typeof x == `object` &&
      !!x &&
      !Array.isArray(x) &&
      `openai/transaction` in x,
    w;
  t[0] !== y || t[1] !== r || t[2] !== o || t[3] !== m || t[4] !== s
    ? ((w =
        !b && D(o)
          ? ut({
              appInfo: y,
              conversationId: r,
              requestId: s,
              messagingContext: m,
            })
          : void 0),
      (t[0] = y),
      (t[1] = r),
      (t[2] = o),
      (t[3] = m),
      (t[4] = s),
      (t[5] = w))
    : (w = t[5]);
  let T = w,
    [E, k] = (0, Q.useState)(!1),
    [j, M] = (0, Q.useState)(!1),
    N = (0, Q.useRef)(null),
    P = (0, Q.useRef)(null),
    F,
    I;
  (t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = () => () => {
        (N.current != null && ((N.current.cancelled = !0), (N.current = null)),
          P.current?.dispose());
      }),
      (I = []),
      (t[6] = F),
      (t[7] = I))
    : ((F = t[6]), (I = t[7])),
    (0, Q.useEffect)(F, I));
  let L;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = () => {
        N.current != null &&
          ((N.current.cancelled = !0), (N.current = null), k(!1));
        let e = P.current;
        e != null && ((e.userCancelled = !0), e.dispose(), M(!1));
      }),
      (t[8] = L))
    : (L = t[8]);
  let R = L,
    z;
  t[9] !== r || t[10] !== o || t[11] !== s || t[12] !== g
    ? ((z = () => {
        (k(!0),
          S(g, o)
            .replyWithMcpServerElicitationResponse(r, s, A(`cancel`))
            .catch(mt)
            .finally(() => k(!1)));
      }),
      (t[9] = r),
      (t[10] = o),
      (t[11] = s),
      (t[12] = g),
      (t[13] = z))
    : (z = t[13]);
  let B = z,
    V;
  t[14] === B
    ? (V = t[15])
    : ((V = () => {
        (R(), B());
      }),
      (t[14] = B),
      (t[15] = V));
  let H = V,
    U;
  t[16] === d
    ? (U = t[17])
    : ((U = () => {
        (R(),
          k(!0),
          (async () => {
            try {
              await d?.();
            } catch {}
          })().finally(() => k(!1)));
      }),
      (t[16] = d),
      (t[17] = U));
  let ne = U,
    W;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = () => {
        R();
      }),
      (t[18] = W))
    : (W = t[18]);
  let re = W,
    G;
  t[19] === f
    ? (G = t[20])
    : ((G = async (e) => {
        try {
          await f?.(e);
        } catch {}
      }),
      (t[19] = f),
      (t[20] = G));
  let K = G,
    q;
  t[21] !== l ||
  t[22] !== u ||
  t[23] !== H ||
  t[24] !== r ||
  t[25] !== i ||
  t[26] !== o ||
  t[27] !== K ||
  t[28] !== h ||
  t[29] !== B ||
  t[30] !== s ||
  t[31] !== g
    ? ((q = () => {
        let e = n.userVerification;
        if (e == null) {
          (g.get(O).warning(
            (0, $.jsx)(st, {
              error: { type: `unavailable`, reason: `providerUnavailable` },
              requestRemainsPending: h,
            }),
          ),
            h ? K(`failed`) : H());
          return;
        }
        let t =
            u == null
              ? S(g, o).beginUserVerification(r, s, e, {
                  expectedRequest: i,
                  beforeAccept: l,
                  preserveRequestOnFailure: h,
                })
              : u(e),
          a,
          c = {
            disposed: !1,
            userCancelled: !1,
            dispose: () => {
              c.disposed ||
                ((c.disposed = !0),
                Promise.resolve(a?.cancel()).catch(pt),
                a?.[Symbol.dispose](),
                t[Symbol.dispose]?.());
            },
          };
        ((P.current = c),
          M(!0),
          t
            .then(async (e) => {
              if (((a = e), c.disposed)) {
                (Promise.resolve(e.cancel()).catch(ft), e[Symbol.dispose]());
                return;
              }
              let t = await e.wait();
              if (t.status === `failed` && t.error.type === `cancelled`) {
                await K(`cancelled`);
                return;
              }
              if (t.status === `verified` && `accept` in e) {
                let t = await l?.();
                if (c.disposed) return;
                let n =
                  t !== !1 &&
                  (await e.accept(typeof t == `object` ? t : void 0));
                await K(n ? `accepted` : `cancelled`);
                return;
              }
              (t.status === `failed` &&
                !c.userCancelled &&
                g.get(O).warning(
                  (0, $.jsx)(st, {
                    error: t.error,
                    requestRemainsPending: h,
                  }),
                ),
                t.status !== `verified` && (await K(t.status)));
            })
            .catch(async () => {
              c.disposed ||
                (g.get(O).warning(
                  (0, $.jsx)(st, {
                    error: { type: `failed`, reason: `serviceError` },
                    requestRemainsPending: h,
                  }),
                ),
                h || B(),
                await K(`failed`));
            })
            .finally(() => {
              (c.disposed || M(!1),
                c.dispose(),
                P.current === c && (P.current = null));
            }));
      }),
      (t[21] = l),
      (t[22] = u),
      (t[23] = H),
      (t[24] = r),
      (t[25] = i),
      (t[26] = o),
      (t[27] = K),
      (t[28] = h),
      (t[29] = B),
      (t[30] = s),
      (t[31] = g),
      (t[32] = q))
    : (q = t[32]);
  let ae = q,
    oe;
  t[33] !== c || t[34] !== ae || t[35] !== K
    ? ((oe = () => {
        if (!b || P.current != null || N.current != null) return;
        if (c == null) {
          ae();
          return;
        }
        let e = { cancelled: !1 };
        ((N.current = e),
          k(!0),
          Promise.resolve()
            .then(c)
            .then(async (t) => {
              e.cancelled || (t ? ae() : await K(`cancelled`));
            })
            .catch(async () => {
              e.cancelled || (await K(`failed`));
            })
            .finally(() => {
              N.current === e && ((N.current = null), k(!1));
            }));
      }),
      (t[33] = c),
      (t[34] = ae),
      (t[35] = K),
      (t[36] = oe))
    : (oe = t[36]);
  let J = oe,
    se = _ && !C,
    ce = d == null ? H : ne,
    le;
  (t[37] !== J || t[38] !== se || t[39] !== ce
    ? ((le = { enabled: se, approveEnabled: b, onApprove: J, onDecline: ce }),
      (t[37] = J),
      (t[38] = se),
      (t[39] = ce),
      (t[40] = le))
    : (le = t[40]),
    ie(le));
  let ue = d == null ? H : ne,
    de = d == null ? H : re,
    fe = d == null ? `cancel` : `deny`,
    pe;
  t[41] !== J ||
  t[42] !== E ||
  t[43] !== i ||
  t[44] !== T ||
  t[45] !== ue ||
  t[46] !== de ||
  t[47] !== fe ||
  t[48] !== j
    ? ((pe = {
        available: b,
        checking: E,
        elicitation: i,
        waiting: j,
        onApprove: J,
        onCancel: ue,
        onDismiss: de,
        secondaryAction: fe,
        mobileHandoffUrl: T,
      }),
      (t[41] = J),
      (t[42] = E),
      (t[43] = i),
      (t[44] = T),
      (t[45] = ue),
      (t[46] = de),
      (t[47] = fe),
      (t[48] = j),
      (t[49] = pe))
    : (pe = t[49]);
  let me = pe,
    he;
  return (
    t[50] !== me ||
    t[51] !== r ||
    t[52] !== i ||
    t[53] !== o ||
    t[54] !== C ||
    t[55] !== s
      ? ((he = C
          ? (0, $.jsx)(
              gt,
              { ...me, requestId: JSON.stringify([o, r, s]) },
              JSON.stringify([o, r, s, i]),
            )
          : (0, $.jsx)(De, { ...me })),
        (t[50] = me),
        (t[51] = r),
        (t[52] = i),
        (t[53] = o),
        (t[54] = C),
        (t[55] = s),
        (t[56] = he))
      : (he = t[56]),
    he
  );
}
function ft() {}
function pt() {}
function mt() {}
var ht, Q, $, gt;
function _t() {
  return (_t = e(() => {
    ((ht = R()),
      F(),
      B(),
      (Q = M()),
      E(),
      w(),
      K(),
      G(),
      H(),
      C(),
      ne(),
      N(),
      l(),
      Ee(),
      lt(),
      ($ = P()),
      r(),
      (gt = x(
        () =>
          g(
            () =>
              import(`./wallet-card-499ad382ef7a.js`).then(
                (e) => e.WalletUserVerificationRequestCard,
              ),
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
            import.meta.url,
          ),
        { errorFallback: (e) => (0, $.jsx)(De, { ...e, checking: !0 }) },
      )));
  }))();
}
export { ot as i, _t as n, Re as r, dt as t };
//# sourceMappingURL=panel-77b2492ffc7c.js.map
