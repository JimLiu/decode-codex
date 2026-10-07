import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Rin as s,
  UPt as c,
  YPt as l,
  cdn as u,
  cfn as d,
  eln as f,
  f7t as p,
  ldn as m,
  m7t as h,
  sfn as g,
} from "./app-shared-122c56612a72.js";
import {
  ILt as _,
  RLt as v,
  Uln as y,
  Vln as b,
  WWt as x,
  _d as S,
  aGt as C,
  gd as w,
  vd as T,
  zLt as E,
} from "./app-initial-69cd8dbddec5.js";
import { Bf as D, Uf as O, Vf as k } from "./app-primary-1a9a7a89414a.js";
import { n as A, t as j } from "./shield-code-60892151d3d5.js";
function M(e) {
  let n = (0, P.c)(36),
    { conversationId: a, hostId: o } = e,
    c = h(t),
    u = s(),
    [d, f] = (0, F.useState)(!1),
    p;
  n[0] !== a || n[1] !== o
    ? ((p = { conversationId: a, hostId: o }),
      (n[0] = a),
      (n[1] = o),
      (n[2] = p))
    : (p = n[2]);
  let { agentMode: g, setAgentModePreference: _ } = E(p),
    y;
  n[3] !== a || n[4] !== o
    ? ((y = { conversationId: a, hostId: o }),
      (n[3] = a),
      (n[4] = o),
      (n[5] = y))
    : (y = n[5]);
  let { setPreferredNonFullAccessMode: b } = v(y),
    x;
  n[6] !== g ||
  n[7] !== a ||
  n[8] !== o ||
  n[9] !== u ||
  n[10] !== d ||
  n[11] !== c ||
  n[12] !== _ ||
  n[13] !== b
    ? ((x = async () => {
        d ||
          (f(!0),
          await (async () => {
            try {
              await k(c, {
                conversationId: a,
                hostId: o,
                setAgentModePreference: _,
                setPreferredNonFullAccessMode: b,
                startAgentMode: g,
              });
            } catch (e) {
              let t = e;
              (m.error(`Failed to enable Auto-review`, {
                safe: { conversationId: a },
                sensitive: { error: t },
              }),
                c.get(l).danger(
                  u.formatMessage({
                    id: `approvalRequest.autoReviewNudge.enableFailed`,
                    defaultMessage: `Could not enable Auto-review — try again`,
                    description: `Toast shown when enabling Auto-review from an approval request fails`,
                  }),
                  {
                    errorAnalytics: {
                      toastId: `approvalRequest.autoReviewNudge.enableFailed`,
                    },
                  },
                ));
            }
          })().finally(() => {
            f(!1);
          }));
      }),
      (n[6] = g),
      (n[7] = a),
      (n[8] = o),
      (n[9] = u),
      (n[10] = d),
      (n[11] = c),
      (n[12] = _),
      (n[13] = b),
      (n[14] = x))
    : (x = n[14]);
  let S = x,
    C;
  n[15] === S
    ? (C = n[16])
    : ((C = (e) => {
        (e.preventDefault(), S());
      }),
      (n[15] = S),
      (n[16] = C));
  let O;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, I.jsxs)(`div`, {
        className: `flex items-center gap-2 text-sm text-codex-description`,
        children: [
          (0, I.jsx)(j, { className: `icon-sm shrink-0` }),
          (0, I.jsx)(i, {
            id: `approvalRequest.autoReviewNudge.title`,
            defaultMessage: `Want fewer approval prompts?`,
            description: `Title for the Auto-review offer shown after several manual approvals`,
          }),
        ],
      })),
      (n[17] = O))
    : (O = n[17]);
  let A;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, I.jsxs)(`div`, {
        className: `flex flex-col gap-5 px-4 pt-4 pb-5`,
        children: [
          O,
          (0, I.jsx)(`div`, {
            className: `text-base leading-6`,
            children: (0, I.jsx)(i, {
              id: `approvalRequest.autoReviewNudge.description`,
              defaultMessage: `ChatGPT can automatically approve eligible actions while it works. This may use more credits. <a>Learn more.</a>`,
              description: `Description for the Auto-review offer shown after several manual approvals`,
              values: { a: N },
            }),
          }),
        ],
      })),
      (n[18] = A))
    : (A = n[18]);
  let M;
  n[19] !== a || n[20] !== c
    ? ((M = () => {
        D(c, a);
      }),
      (n[19] = a),
      (n[20] = c),
      (n[21] = M))
    : (M = n[21]);
  let L;
  n[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, I.jsx)(i, {
        id: `approvalRequest.autoReviewNudge.keepManual`,
        defaultMessage: `Keep manual approvals`,
        description: `Action to keep manual approvals and permanently dismiss the Auto-review offer`,
      })),
      (n[22] = L))
    : (L = n[22]);
  let R;
  n[23] !== d || n[24] !== M
    ? ((R = (0, I.jsx)(r, {
        color: `outline`,
        disabled: d,
        size: `composer`,
        onClick: M,
        children: L,
      })),
      (n[23] = d),
      (n[24] = M),
      (n[25] = R))
    : (R = n[25]);
  let z, B;
  n[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, I.jsx)(i, {
        id: `approvalRequest.autoReviewNudge.enable`,
        defaultMessage: `Approve for me`,
        description: `Action that enables Auto-review, where ChatGPT reviews requests to run commands with additional access and asks the user only about potentially unsafe actions`,
      })),
      (B = (0, I.jsx)(T, { variant: `primary`, children: `⏎` })),
      (n[26] = z),
      (n[27] = B))
    : ((z = n[26]), (B = n[27]));
  let V;
  n[28] === d
    ? (V = n[29])
    : ((V = (0, I.jsxs)(r, {
        autoFocus: !0,
        color: `primary`,
        disabled: d,
        size: `composer`,
        type: `submit`,
        children: [z, B],
      })),
      (n[28] = d),
      (n[29] = V));
  let H;
  n[30] !== V || n[31] !== R
    ? ((H = (0, I.jsxs)(`div`, {
        className: `flex flex-wrap justify-end gap-2 border-t border-border/50 px-3 py-2`,
        children: [R, V],
      })),
      (n[30] = V),
      (n[31] = R),
      (n[32] = H))
    : (H = n[32]);
  let U;
  return (
    n[33] !== H || n[34] !== C
      ? ((U = (0, I.jsx)(w, {
          children: (0, I.jsxs)(`form`, {
            className: `flex flex-col`,
            onSubmit: C,
            children: [A, H],
          }),
        })),
        (n[33] = H),
        (n[34] = C),
        (n[35] = U))
      : (U = n[35]),
    U
  );
}
function N(e) {
  return (0, I.jsx)(
    b,
    {
      className: `cursor-interaction rounded-sm underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring`,
      href: x,
      initiator: `open_in_browser_bridge`,
      isBrowserEnabled: !1,
      children: e,
    },
    `auto-review-learn-more`,
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = g()),
      p(),
      (F = d()),
      a(),
      C(),
      o(),
      y(),
      c(),
      A(),
      n(),
      u(),
      O(),
      S(),
      _(),
      (I = f()));
  }))();
}
L();
export { M as AutoReviewApprovalNudge };
//# sourceMappingURL=auto-review-approval-nudge-53f68e33fc90.js.map
