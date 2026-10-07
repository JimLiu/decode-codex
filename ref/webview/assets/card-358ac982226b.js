import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BS as t,
  Lg as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Rg as s,
  Rin as c,
  VS as l,
  eln as u,
  sfn as d,
} from "./app-shared-122c56612a72.js";
import {
  _d as f,
  gd as p,
  hd as m,
  md as h,
} from "./app-initial-69cd8dbddec5.js";
function g(e) {
  let r = (0, _.c)(13),
    { url: a } = e,
    o = c(),
    s;
  r[0] === o
    ? (s = r[1])
    : ((s = o.formatMessage({
        id: `composer.userVerification.copyMobileLink`,
        defaultMessage: `Copy link`,
        description: `Copies the pending verification link so the user can open it in ChatGPT on their phone`,
      })),
      (r[0] = o),
      (r[1] = s));
  let l = s,
    u;
  r[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, v.jsx)(`p`, {
        className: `text-size-chat-sm text-codex-description select-none`,
        children: (0, v.jsx)(i, {
          id: `composer.userVerification.mobileHandoff`,
          defaultMessage: `Open this link in ChatGPT on your phone to review and approve this request`,
          description: `Instructions for approving a pending biometric verification request on a phone when this device cannot verify it`,
        }),
      })),
      (r[2] = u))
    : (u = r[2]);
  let d;
  r[3] === a
    ? (d = r[4])
    : ((d = (0, v.jsx)(`p`, {
        className: `text-size-chat-sm wrap-anywhere select-text`,
        children: a,
      })),
      (r[3] = a),
      (r[4] = d));
  let f;
  r[5] === a ? (f = r[6]) : ((f = (e) => t(a, e)), (r[5] = a), (r[6] = f));
  let p;
  r[7] !== l || r[8] !== f
    ? ((p = (0, v.jsx)(`div`, {
        className: `flex items-center gap-2`,
        children: (0, v.jsx)(n, {
          ariaLabel: l,
          buttonText: l,
          onCopy: f,
          variant: `primaryAction`,
        }),
      })),
      (r[7] = l),
      (r[8] = f),
      (r[9] = p))
    : (p = r[9]);
  let m;
  return (
    r[10] !== d || r[11] !== p
      ? ((m = (0, v.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2`,
          children: [u, d, p],
        })),
        (r[10] = d),
        (r[11] = p),
        (r[12] = m))
      : (m = r[12]),
    m
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = d()), a(), s(), l(), (v = u()));
  }))();
}
function b(e) {
  let t = (0, x.c)(43),
    {
      available: n,
      checking: a,
      elicitation: o,
      waiting: s,
      onApprove: c,
      onCancel: l,
      onDismiss: u,
      secondaryAction: d,
      mobileHandoffUrl: f,
    } = e,
    m = a !== void 0 && a,
    _ = u === void 0 ? l : u,
    v = d === void 0 ? `cancel` : d,
    y;
  t[0] === _
    ? (y = t[1])
    : ((y = (e) => {
        e.key === `Escape` && (e.preventDefault(), e.stopPropagation(), _());
      }),
      (t[0] = _),
      (t[1] = y));
  let b;
  t[2] === o.serverName
    ? (b = t[3])
    : ((b = (0, S.jsx)(`span`, {
        className: `wrap-anywhere`,
        children: (0, S.jsx)(i, {
          id: `composer.userVerification.requestedBy`,
          defaultMessage: `Identity verification requested by {serverName}`,
          description: `Identifies the MCP server asking the user to approve a request using biometric verification`,
          values: { serverName: o.serverName },
        }),
      })),
      (t[2] = o.serverName),
      (t[3] = b));
  let C;
  t[4] === o.description
    ? (C = t[5])
    : ((C = (0, S.jsx)(`span`, {
        className: `wrap-anywhere whitespace-pre-wrap`,
        children: o.description,
      })),
      (t[4] = o.description),
      (t[5] = C));
  let w;
  t[6] !== o.title || t[7] !== b || t[8] !== C
    ? ((w = (0, S.jsx)(h, { headerContent: b, title: o.title, subtitle: C })),
      (t[6] = o.title),
      (t[7] = b),
      (t[8] = C),
      (t[9] = w))
    : (w = t[9]);
  let T;
  t[10] !== f || t[11] !== s
    ? ((T =
        f == null
          ? (0, S.jsx)(`div`, {
              className: `text-size-chat-sm text-codex-description select-none`,
              role: `status`,
              children: s
                ? (0, S.jsx)(i, {
                    id: `composer.userVerification.waiting`,
                    defaultMessage: `Waiting for Touch ID…`,
                    description: `Status while the device waits for biometric authentication to approve this request`,
                  })
                : (0, S.jsx)(i, {
                    id: `composer.userVerification.explanation`,
                    defaultMessage: `Review this request before approving it with Touch ID`,
                    description: `Explains that biometric authentication starts only after the user chooses to approve the displayed request`,
                  }),
            })
          : (0, S.jsx)(g, { url: f })),
      (t[10] = f),
      (t[11] = s),
      (t[12] = T))
    : (T = t[12]);
  let E;
  t[13] !== w || t[14] !== T
    ? ((E = (0, S.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-2 px-4 pt-4 pb-3`,
        children: [w, T],
      })),
      (t[13] = w),
      (t[14] = T),
      (t[15] = E))
    : (E = t[15]);
  let D;
  t[16] !== n || t[17] !== m || t[18] !== f || t[19] !== c || t[20] !== s
    ? ((D = (e) => {
        (e.preventDefault(), n && !s && !m && f == null && c());
      }),
      (t[16] = n),
      (t[17] = m),
      (t[18] = f),
      (t[19] = c),
      (t[20] = s),
      (t[21] = D))
    : (D = t[21]);
  let O = s && v === `deny`,
    k;
  t[22] === v
    ? (k = t[23])
    : ((k =
        v === `deny`
          ? (0, S.jsx)(i, {
              id: `composer.userVerification.deny`,
              defaultMessage: `Deny`,
              description: `Declines the request without approving it`,
            })
          : (0, S.jsx)(i, {
              id: `composer.userVerification.cancel`,
              defaultMessage: `Cancel`,
              description: `Cancels the identity verification request without approving it`,
            })),
      (t[22] = v),
      (t[23] = k));
  let A;
  t[24] !== l || t[25] !== O || t[26] !== k
    ? ((A = (0, S.jsx)(r, {
        className: `@max-md/approval-card:justify-center`,
        color: `outline`,
        disabled: O,
        size: `composer`,
        type: `button`,
        onClick: l,
        children: k,
      })),
      (t[24] = l),
      (t[25] = O),
      (t[26] = k),
      (t[27] = A))
    : (A = t[27]);
  let j;
  t[28] !== n || t[29] !== m || t[30] !== f || t[31] !== s
    ? ((j =
        f == null
          ? (0, S.jsx)(r, {
              allowShrink: !0,
              className: `max-w-full @max-md/approval-card:justify-center`,
              color: `primary`,
              disabled: !n || s || m,
              size: `composer`,
              type: `submit`,
              children: (0, S.jsx)(`span`, {
                className: `truncate`,
                children: (0, S.jsx)(i, {
                  id: `composer.userVerification.approve`,
                  defaultMessage: `Approve with Touch ID`,
                  description: `Starts biometric authentication to approve the displayed MCP server request`,
                }),
              }),
            })
          : null),
      (t[28] = n),
      (t[29] = m),
      (t[30] = f),
      (t[31] = s),
      (t[32] = j))
    : (j = t[32]);
  let M;
  t[33] !== A || t[34] !== j
    ? ((M = (0, S.jsxs)(`div`, {
        className: `ms-auto flex min-w-0 items-center gap-2 @max-md/approval-card:ms-0 @max-md/approval-card:w-full @max-md/approval-card:flex-col @max-md/approval-card:items-stretch`,
        children: [A, j],
      })),
      (t[33] = A),
      (t[34] = j),
      (t[35] = M))
    : (M = t[35]);
  let N;
  t[36] !== D || t[37] !== M
    ? ((N = (0, S.jsx)(`form`, {
        className: `flex items-center gap-2 px-4 pt-2 pb-4 @max-md/approval-card:flex-col @max-md/approval-card:items-stretch`,
        onSubmit: D,
        children: M,
      })),
      (t[36] = D),
      (t[37] = M),
      (t[38] = N))
    : (N = t[38]);
  let P;
  return (
    t[39] !== N || t[40] !== y || t[41] !== E
      ? ((P = (0, S.jsxs)(p, {
          className: `@container/approval-card`,
          "data-codex-approval-surface": !0,
          onKeyDown: y,
          children: [E, N],
        })),
        (t[39] = N),
        (t[40] = y),
        (t[41] = E),
        (t[42] = P))
      : (P = t[42]),
    P
  );
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = d()), a(), o(), f(), m(), y(), (S = u()));
  }))();
}
export { y as i, C as n, g as r, b as t };
//# sourceMappingURL=card-358ac982226b.js.map
