import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  LE as r,
  Nin as i,
  OQ as a,
  Oin as o,
  RE as s,
  Rin as c,
  UJt as l,
  WJt as u,
  _Rt as d,
  _rt as f,
  aqt as p,
  cfn as m,
  eln as h,
  f7t as g,
  grt as _,
  kQ as v,
  m7t as y,
  rqt as b,
  sfn as x,
  vNt as S,
  y7t as C,
} from "./app-shared-122c56612a72.js";
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(`computer-use-plugin-icon-5eae5ff78888.png`, import.meta.url)
        .href;
  }))();
}
function E(e) {
  let n = (0, D.c)(42),
    {
      ApprovalCard: o,
      conversationId: s,
      hostId: u,
      onRequestSettled: p,
      request: m,
      requestId: h,
    } = e,
    g = y(t),
    _ = c(),
    v = C(a) ?? b(`has-approved-computer-use-app`, !1),
    x;
  n[0] !== s || n[1] !== u || n[2] !== h
    ? ((x = JSON.stringify([u, s, h])),
      (n[0] = s),
      (n[1] = u),
      (n[2] = h),
      (n[3] = x))
    : (x = n[3]);
  let S = x,
    T = (0, O.useRef)(null),
    [E, A] = (0, O.useState)(null),
    j = m.riskLevel === `high`,
    M;
  n[4] !== v || n[5] !== _ || n[6] !== m.subtitle
    ? ((M =
        [
          v === !1
            ? _.formatMessage({
                id: `composer.computerUseAppApproval.disclosure`,
                defaultMessage: `Computer Use lets ChatGPT use apps on your computer. It may take screenshots of app contents while working. You can choose which apps ChatGPT can access, stop actions at any time, and control whether screenshots are used for training.`,
                description: `First-use disclosure explaining native Computer Use app access, screenshot capture, and user controls, shown until the user approves an app`,
              })
            : void 0,
          m.subtitle,
        ].filter(Boolean).join(`

`) || void 0),
      (n[4] = v),
      (n[5] = _),
      (n[6] = m.subtitle),
      (n[7] = M))
    : (M = n[7]);
  let N = M,
    P;
  n[8] !== s ||
  n[9] !== u ||
  n[10] !== p ||
  n[11] !== h ||
  n[12] !== S ||
  n[13] !== g
    ? ((P = (e, t) => {
        let n = t === void 0 ? null : t;
        T.current !== S &&
          ((T.current = S),
          A(S),
          e === `accept` && g.set(a, !0),
          l(g, u)
            .replyWithMcpServerElicitationResponse(
              s,
              h,
              d(e, e === `accept` && n != null ? { persist: n } : null),
            )
            .then(
              () => p(e),
              () => {
                T.current === S && ((T.current = null), A(null));
              },
            ));
      }),
      (n[8] = s),
      (n[9] = u),
      (n[10] = p),
      (n[11] = h),
      (n[12] = S),
      (n[13] = g),
      (n[14] = P))
    : (P = n[14]);
  let F = P,
    I;
  n[15] !== j || n[16] !== m.connectorName
    ? ((I = j
        ? (0, k.jsxs)(k.Fragment, {
            children: [
              (0, k.jsx)(r, {
                className: `shrink-0 text-warning`,
                "aria-hidden": !1,
                asset: f,
              }),
              (0, k.jsx)(`span`, {
                className: `font-medium text-warning`,
                children: (0, k.jsx)(i, {
                  id: `composer.mcpToolCallApproval.elevatedRiskLabel`,
                  defaultMessage: `Elevated Risk`,
                  description: `Header label for elevated-risk MCP approval requests`,
                }),
              }),
            ],
          })
        : (0, k.jsxs)(k.Fragment, {
            children: [
              (0, k.jsx)(`img`, {
                alt: ``,
                className: `icon-sm rounded-[3px] object-contain`,
                draggable: !1,
                src: w,
              }),
              (0, k.jsx)(`span`, { children: m.connectorName }),
            ],
          })),
      (n[15] = j),
      (n[16] = m.connectorName),
      (n[17] = I))
    : (I = n[17]);
  let L;
  n[18] === m.appDisplayName
    ? (L = n[19])
    : ((L = (0, k.jsx)(i, {
        id: `composer.computerUseAppApproval.title.chatgpt`,
        defaultMessage: `Allow ChatGPT to use {appDisplayName}?`,
        description: `Title asking whether ChatGPT may use an app through Computer Use`,
        values: { appDisplayName: m.appDisplayName },
      })),
      (n[18] = m.appDisplayName),
      (n[19] = L));
  let R;
  n[20] === N
    ? (R = n[21])
    : ((R =
        N &&
        (0, k.jsx)(`span`, { className: `whitespace-pre-line`, children: N })),
      (n[20] = N),
      (n[21] = R));
  let z = E === S,
    B;
  n[22] !== F || n[23] !== m.persistModes
    ? ((B = m.persistModes.includes(`always`)
        ? {
            label: (0, k.jsx)(i, {
              id: `composer.computerUseAppApproval.action.alwaysApprove`,
              defaultMessage: `Always allow`,
              description: `Button label for always approving Computer Use access to an app`,
            }),
            onClick: () => F(`accept`, `always`),
          }
        : void 0),
      (n[22] = F),
      (n[23] = m.persistModes),
      (n[24] = B))
    : (B = n[24]);
  let V;
  n[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, k.jsx)(i, {
        id: `composer.computerUseAppApproval.action.approve`,
        defaultMessage: `Allow this conversation`,
        description: `Primary action label for approving Computer Use access to an app`,
      })),
      (n[25] = V))
    : (V = n[25]);
  let H;
  n[26] !== F || n[27] !== m.persistModes
    ? ((H = () => {
        F(`accept`, m.persistModes.includes(`session`) ? `session` : null);
      }),
      (n[26] = F),
      (n[27] = m.persistModes),
      (n[28] = H))
    : (H = n[28]);
  let U;
  n[29] === F
    ? (U = n[30])
    : ((U = () => {
        F(`decline`);
      }),
      (n[29] = F),
      (n[30] = U));
  let W;
  n[31] !== H || n[32] !== U || n[33] !== z || n[34] !== B
    ? ((W = {
        isLoading: z,
        leadingAction: B,
        approveLabel: V,
        onApprove: H,
        onDeny: U,
      }),
      (n[31] = H),
      (n[32] = U),
      (n[33] = z),
      (n[34] = B),
      (n[35] = W))
    : (W = n[35]);
  let G;
  return (
    n[36] !== o || n[37] !== W || n[38] !== I || n[39] !== L || n[40] !== R
      ? ((G = (0, k.jsx)(o, {
          headerContent: I,
          title: L,
          subtitle: R,
          actions: W,
        })),
        (n[36] = o),
        (n[37] = W),
        (n[38] = I),
        (n[39] = L),
        (n[40] = R),
        (n[41] = G))
      : (G = n[41]),
    G
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = x()),
      _(),
      g(),
      S(),
      (O = m()),
      o(),
      u(),
      T(),
      s(),
      n(),
      p(),
      v(),
      (k = h()));
  }))();
}
export { T as i, A as n, w as r, E as t };
//# sourceMappingURL=computer-use-app-approval-request-card-76aece08e618.js.map
