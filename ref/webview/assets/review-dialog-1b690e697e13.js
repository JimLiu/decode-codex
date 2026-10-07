import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as ee,
  GS as te,
  HMt as t,
  JS as ne,
  KS as n,
  ME as r,
  MKt as i,
  Nin as a,
  Oin as o,
  PE as s,
  Ry as re,
  UMt as ie,
  US as ae,
  WS as oe,
  YS as c,
  ZS as se,
  cfn as l,
  eC as ce,
  eln as u,
  hUt as d,
  sfn as f,
  tC as p,
  zy as m,
} from "./app-shared-122c56612a72.js";
import {
  Mjt as h,
  eyn as g,
  jjt as le,
  tyn as ue,
} from "./app-initial-69cd8dbddec5.js";
import { n as _, t as de } from "./findings-e83e670abddf.js";
function v(e) {
  let t = (0, y.c)(70),
    {
      explanation: i,
      onInteraction: o,
      onContinue: s,
      onCloseAutoFocus: c,
      onOpenChange: l,
      open: u,
      title: f,
      description: p,
    } = e,
    m = (0, b.useRef)(null),
    h = (0, b.useId)(),
    [g, _] = (0, b.useState)(!1),
    [v, S] = (0, b.useState)(!1),
    [C, w] = (0, b.useState)(!1),
    { value: T } = ie(`216490582`),
    E;
  t[0] === T ? (E = t[1]) : ((E = le(T, ``)), (t[0] = T), (t[1] = E));
  let D = E,
    O;
  t[2] === c
    ? (O = t[3])
    : ((O = (e) => {
        (e.preventDefault(), c?.());
      }),
      (t[2] = c),
      (t[3] = O));
  let k;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (e) => {
        (e.preventDefault(), m.current?.focus());
      }),
      (t[4] = k))
    : (k = t[4]);
  let A;
  t[5] === O
    ? (A = t[6])
    : ((A = { onCloseAutoFocus: O, onOpenAutoFocus: k }),
      (t[5] = O),
      (t[6] = A));
  let j;
  t[7] !== o || t[8] !== l
    ? ((j = (e) => {
        (e || o?.(d.CODEX_PRECAUTION_UX_ACTION_DIALOG_DISMISSED), l(e));
      }),
      (t[7] = o),
      (t[8] = l),
      (t[9] = j))
    : (j = t[9]);
  let M;
  t[10] !== g || t[11] !== s || t[12] !== o || t[13] !== l || t[14] !== v
    ? ((M = (e) => {
        (e.preventDefault(),
          g &&
            !v &&
            s != null &&
            (o?.(d.CODEX_PRECAUTION_UX_ACTION_DIALOG_CONTINUE_CLICKED),
            S(!0),
            w(!1),
            s()
              .then(() => l(!1))
              .catch(() => w(!0))
              .finally(() => S(!1))));
      }),
      (t[10] = g),
      (t[11] = s),
      (t[12] = o),
      (t[13] = l),
      (t[14] = v),
      (t[15] = M))
    : (M = t[15]);
  let N;
  t[16] === f
    ? (N = t[17])
    : ((N =
        f ??
        (0, x.jsx)(a, {
          id: `localConversation.misalignmentPolicyViolation.reviewTitle`,
          defaultMessage: `Chat paused as a precaution`,
          description: `Title of the dialog for reviewing an agent safety concern before continuing the chat`,
        })),
      (t[16] = f),
      (t[17] = N));
  let P;
  t[18] === N
    ? (P = t[19])
    : ((P = (0, x.jsx)(ce, {
        asChild: !0,
        children: (0, x.jsx)(`h2`, {
          ref: m,
          className: `outline-none`,
          tabIndex: -1,
          children: N,
        }),
      })),
      (t[18] = N),
      (t[19] = P));
  let F;
  t[20] === p
    ? (F = t[21])
    : ((F =
        p ??
        (0, x.jsx)(a, {
          id: `localConversation.misalignmentPolicyViolation.reviewDescription`,
          defaultMessage: `ChatGPT couldn't confirm the agent was interpreting your instructions correctly. Review what we detected before deciding to continue.`,
          description: `Introduction to the safety review dialog`,
        })),
      (t[20] = p),
      (t[21] = F));
  let I;
  t[22] === F
    ? (I = t[23])
    : ((I = (0, x.jsx)(ee, { children: F })), (t[22] = F), (t[23] = I));
  let L;
  t[24] !== I || t[25] !== P
    ? ((L = (0, x.jsx)(n, {
        children: (0, x.jsx)(te, {
          title: P,
          subtitle: I,
          subtitleTone: `secondary`,
        }),
      })),
      (t[24] = I),
      (t[25] = P),
      (t[26] = L))
    : (L = t[26]);
  let R;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, x.jsx)(n, {
        children: (0, x.jsx)(`hr`, { className: `border-default` }),
      })),
      (t[27] = R))
    : (R = t[27]);
  let z;
  t[28] === o
    ? (z = t[29])
    : ((z = () =>
        o?.(d.CODEX_PRECAUTION_UX_ACTION_DIALOG_COPY_EXPLANATION_CLICKED)),
      (t[28] = o),
      (t[29] = z));
  let B;
  t[30] !== i || t[31] !== z
    ? ((B = (0, x.jsx)(n, {
        className: `min-h-0 flex-1`,
        children: (0, x.jsx)(de, { explanation: i, inDialog: !0, onCopy: z }),
      })),
      (t[30] = i),
      (t[31] = z),
      (t[32] = B))
    : (B = t[32]);
  let V;
  t[33] === o
    ? (V = t[34])
    : ((V = (e) => {
        (o?.(
          e
            ? d.CODEX_PRECAUTION_UX_ACTION_DIALOG_ACKNOWLEDGED
            : d.CODEX_PRECAUTION_UX_ACTION_DIALOG_ACKNOWLEDGMENT_CLEARED,
        ),
          _(e));
      }),
      (t[33] = o),
      (t[34] = V));
  let H;
  t[35] !== g || t[36] !== h || t[37] !== v || t[38] !== V
    ? ((H = (0, x.jsx)(re, {
        id: h,
        checked: g,
        disabled: v,
        onCheckedChange: V,
      })),
      (t[35] = g),
      (t[36] = h),
      (t[37] = v),
      (t[38] = V),
      (t[39] = H))
    : (H = t[39]);
  let U;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, x.jsx)(a, {
        id: `localConversation.misalignmentPolicyViolation.acknowledgment`,
        defaultMessage: `I confirm I have carefully reviewed and believe it is safe to continue`,
        description: `Required acknowledgment that the user has reviewed the safety findings before continuing`,
      })),
      (t[40] = U))
    : (U = t[40]);
  let W;
  t[41] === h
    ? (W = t[42])
    : ((W = (0, x.jsx)(`label`, {
        className: `text-sm text-secondary`,
        htmlFor: h,
        children: U,
      })),
      (t[41] = h),
      (t[42] = W));
  let G;
  t[43] !== H || t[44] !== W
    ? ((G = (0, x.jsx)(n, {
        children: (0, x.jsxs)(ne, {
          className: `select-none`,
          children: [H, W],
        }),
      })),
      (t[43] = H),
      (t[44] = W),
      (t[45] = G))
    : (G = t[45]);
  let K;
  t[46] === C
    ? (K = t[47])
    : ((K = C
        ? (0, x.jsx)(n, {
            children: (0, x.jsx)(`p`, {
              className: `text-danger`,
              role: `alert`,
              children: (0, x.jsx)(a, {
                id: `localConversation.misalignmentPolicyViolation.continueFailed`,
                defaultMessage: `Couldn’t continue this chat. Close the dialog and review its latest status before trying again.`,
                description: `Error shown when continuing a chat after safety review fails`,
              }),
            }),
          })
        : null),
      (t[46] = C),
      (t[47] = K));
  let q;
  t[48] !== D || t[49] !== o
    ? ((q = D
        ? (0, x.jsx)(r, {
            color: `ghost`,
            onClick: (e) => {
              (o?.(d.CODEX_PRECAUTION_UX_ACTION_DIALOG_LEARN_MORE_CLICKED),
                ue({
                  event: e,
                  href: D,
                  initiator: `open_in_browser_bridge`,
                  openTarget: `external-browser`,
                }));
            },
            children: (0, x.jsx)(a, {
              id: `localConversation.misalignmentPolicyViolation.learnMore`,
              defaultMessage: `Learn more`,
              description: `Opens the configured help page about agent safety reviews`,
            }),
          })
        : null),
      (t[48] = D),
      (t[49] = o),
      (t[50] = q))
    : (q = t[50]);
  let J = !g || s == null,
    Y;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, x.jsx)(a, {
        id: `localConversation.misalignmentPolicyViolation.continue`,
        defaultMessage: `Continue chat`,
        description: `Continues the paused chat after the user acknowledges the safety findings`,
      })),
      (t[51] = Y))
    : (Y = t[51]);
  let X;
  t[52] !== v || t[53] !== J
    ? ((X = (0, x.jsx)(r, {
        color: `primary`,
        disabled: J,
        loading: v,
        type: `submit`,
        children: Y,
      })),
      (t[52] = v),
      (t[53] = J),
      (t[54] = X))
    : (X = t[54]);
  let Z;
  t[55] !== q || t[56] !== X
    ? ((Z = (0, x.jsx)(n, {
        children: (0, x.jsxs)(oe, { expandSingleButton: !1, children: [q, X] }),
      })),
      (t[55] = q),
      (t[56] = X),
      (t[57] = Z))
    : (Z = t[57]);
  let Q;
  t[58] !== L ||
  t[59] !== B ||
  t[60] !== G ||
  t[61] !== K ||
  t[62] !== Z ||
  t[63] !== M
    ? ((Q = (0, x.jsxs)(ae, {
        as: `form`,
        onSubmit: M,
        size: `full`,
        children: [L, R, B, G, K, Z],
      })),
      (t[58] = L),
      (t[59] = B),
      (t[60] = G),
      (t[61] = K),
      (t[62] = Z),
      (t[63] = M),
      (t[64] = Q))
    : (Q = t[64]);
  let $;
  return (
    t[65] !== u || t[66] !== Q || t[67] !== A || t[68] !== j
      ? (($ = (0, x.jsx)(se, {
          contentProps: A,
          onOpenChange: j,
          open: u,
          size: `editor`,
          children: Q,
        })),
        (t[65] = u),
        (t[66] = Q),
        (t[67] = A),
        (t[68] = j),
        (t[69] = $))
      : ($ = t[69]),
    $
  );
}
var y, b, x;
function S() {
  return (S = e(() => {
    ((y = f()),
      i(),
      (b = l()),
      o(),
      s(),
      m(),
      p(),
      c(),
      g(),
      t(),
      h(),
      _(),
      (x = u()));
  }))();
}
S();
export { v as MisalignmentReviewDialog };
//# sourceMappingURL=review-dialog-1b690e697e13.js.map
