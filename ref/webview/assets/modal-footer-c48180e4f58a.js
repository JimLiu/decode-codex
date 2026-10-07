import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as t,
  IE as n,
  Nin as r,
  Oin as i,
  eln as a,
  gsn as o,
  qin as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
function l(e) {
  let n = (0, u.c)(28),
    {
      copyLink: i,
      disabled: a,
      hasPendingAccessChange: s,
      hasPendingInvitees: c,
      isSaving: l,
      isBusy: f,
      isCancelDisabled: p,
      inviteLabel: m,
      saveLabel: h,
      onCancel: g,
      onClose: _,
    } = e,
    v = f === void 0 ? l : f,
    y = p === void 0 ? v : p,
    b = s || c,
    x;
  if (l) {
    let e;
    (n[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, d.jsx)(r, {
          id: `shareDialog.primaryAction.saving`,
          defaultMessage: `Saving`,
          description: `Button label while a share dialog saves permissions or invites`,
        })),
        (n[0] = e))
      : (e = n[0]),
      (x = e));
  } else if (c) {
    let e;
    (n[1] === m
      ? (e = n[2])
      : ((e =
          m ??
          (0, d.jsx)(r, {
            id: `shareDialog.primaryAction.invite`,
            defaultMessage: `Invite`,
            description: `Button label for inviting selected people or groups in a share dialog`,
          })),
        (n[1] = m),
        (n[2] = e)),
      (x = e));
  } else if (b) {
    let e;
    (n[3] === h
      ? (e = n[4])
      : ((e =
          h ??
          (0, d.jsx)(r, {
            id: `shareDialog.primaryAction.save`,
            defaultMessage: `Save`,
            description: `Button label for saving a share dialog access change`,
          })),
        (n[3] = h),
        (n[4] = e)),
      (x = e));
  } else {
    let e;
    (n[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, d.jsx)(r, {
          id: `shareDialog.done`,
          defaultMessage: `Done`,
          description: `Button closing the sharing dialog when there are no unsaved changes`,
        })),
        (n[5] = e))
      : (e = n[5]),
      (x = e));
  }
  let S;
  n[6] === i
    ? (S = n[7])
    : ((S = (0, d.jsx)(`div`, { className: `me-auto`, children: i })),
      (n[6] = i),
      (n[7] = S));
  let C;
  n[8] !== b || n[9] !== y || n[10] !== g
    ? ((C =
        b &&
        (0, d.jsx)(o, {
          color: `secondary`,
          size: `xl`,
          type: `button`,
          disabled: y,
          onClick: g,
          children: (0, d.jsx)(r, {
            id: `shareDialog.primaryAction.cancel`,
            defaultMessage: `Cancel`,
            description: `Button label for cancelling staged changes in a share dialog`,
          }),
        })),
      (n[8] = b),
      (n[9] = y),
      (n[10] = g),
      (n[11] = C))
    : (C = n[11]);
  let w = b ? `submit` : `button`,
    T = l || v || (b && a),
    E = b ? void 0 : _,
    D;
  n[12] !== l || n[13] !== x
    ? ((D = l ? (0, d.jsx)(`span`, { role: `status`, children: x }) : x),
      (n[12] = l),
      (n[13] = x),
      (n[14] = D))
    : (D = n[14]);
  let O;
  n[15] === l
    ? (O = n[16])
    : ((O = l && (0, d.jsx)(t, { className: `icon-2xs` })),
      (n[15] = l),
      (n[16] = O));
  let k;
  n[17] !== l ||
  n[18] !== w ||
  n[19] !== T ||
  n[20] !== E ||
  n[21] !== D ||
  n[22] !== O
    ? ((k = (0, d.jsxs)(o, {
        color: `primary`,
        size: `xl`,
        type: w,
        disabled: T,
        "aria-busy": l,
        onClick: E,
        children: [D, O],
      })),
      (n[17] = l),
      (n[18] = w),
      (n[19] = T),
      (n[20] = E),
      (n[21] = D),
      (n[22] = O),
      (n[23] = k))
    : (k = n[23]);
  let A;
  return (
    n[24] !== k || n[25] !== S || n[26] !== C
      ? ((A = (0, d.jsxs)(d.Fragment, { children: [S, C, k] })),
        (n[24] = k),
        (n[25] = S),
        (n[26] = C),
        (n[27] = A))
      : (A = n[27]),
    A
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = c()), s(), i(), n(), (d = a()));
  }))();
}
export { f as n, l as t };
//# sourceMappingURL=modal-footer-c48180e4f58a.js.map
