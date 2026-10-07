import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  ME as i,
  MKt as a,
  Nin as o,
  Oin as s,
  PE as c,
  US as l,
  WS as u,
  YS as d,
  ZS as f,
  cfn as p,
  eC as m,
  eln as h,
  hUt as g,
  sfn as _,
  tC as v,
} from "./app-shared-122c56612a72.js";
import { i as y, n as b, r as x, t as S } from "./messages-e097bf62652c.js";
function C(e) {
  let a = (0, w.c)(44),
    {
      findingsUrl: s,
      learnMoreUrl: c,
      onContinue: d,
      onClose: p,
      onCloseAutoFocus: h,
      onInteraction: _,
    } = e,
    [v, y] = (0, T.useState)(!1),
    [S, C] = (0, T.useState)(!1),
    D;
  a[0] !== p || a[1] !== _
    ? ((D = () => {
        (_?.(g.CODEX_PRECAUTION_UX_ACTION_DIALOG_DISMISSED), p());
      }),
      (a[0] = p),
      (a[1] = _),
      (a[2] = D))
    : (D = a[2]);
  let O = D,
    k;
  a[3] === h
    ? (k = a[4])
    : ((k = {
        onCloseAutoFocus: (e) => {
          (e.preventDefault(), h?.());
        },
      }),
      (a[3] = h),
      (a[4] = k));
  let A;
  a[5] !== O || a[6] !== v
    ? ((A = (e) => {
        !e && !v && O();
      }),
      (a[5] = O),
      (a[6] = v),
      (a[7] = A))
    : (A = a[7]);
  let j;
  a[8] !== v || a[9] !== p || a[10] !== d || a[11] !== _
    ? ((j = (e) => {
        (e.preventDefault(),
          !v &&
            (y(!0),
            C(!1),
            _?.(g.CODEX_PRECAUTION_UX_ACTION_DIALOG_CONTINUE_CLICKED),
            d()
              .then(p)
              .catch(() => C(!0))
              .finally(() => y(!1))));
      }),
      (a[8] = v),
      (a[9] = p),
      (a[10] = d),
      (a[11] = _),
      (a[12] = j))
    : (j = a[12]);
  let M;
  a[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, E.jsx)(m, {
        children: (0, E.jsx)(o, {
          id: `orbit.safety.confirmation.title`,
          defaultMessage: `Confirm to continue`,
          description: `Title of the final confirmation dialog before resuming an assistant paused by the misalignment monitor.`,
        }),
      })),
      (a[13] = M))
    : (M = a[13]);
  let N, P;
  a[14] === _
    ? ((N = a[15]), (P = a[16]))
    : ((N = () => _?.(g.CODEX_PRECAUTION_UX_ACTION_BANNER_REVIEW_CLICKED)),
      (P = () => _?.(g.CODEX_PRECAUTION_UX_ACTION_DIALOG_LEARN_MORE_CLICKED)),
      (a[14] = _),
      (a[15] = N),
      (a[16] = P));
  let F;
  a[17] !== s || a[18] !== c || a[19] !== N || a[20] !== P
    ? ((F = (0, E.jsx)(n, {
        title: M,
        subtitle: (0, E.jsx)(t, {
          children: (0, E.jsx)(x, {
            safetyFlag: `misalignment_monitor`,
            findingsUrl: s,
            learnMoreUrl: c,
            confirmation: !0,
            onFindingsClick: N,
            onLearnMoreClick: P,
          }),
        }),
      })),
      (a[17] = s),
      (a[18] = c),
      (a[19] = N),
      (a[20] = P),
      (a[21] = F))
    : (F = a[21]);
  let I;
  a[22] === S
    ? (I = a[23])
    : ((I = S && (0, E.jsx)(`p`, { role: `alert`, children: b.resumeFailed })),
      (a[22] = S),
      (a[23] = I));
  let L;
  a[24] !== F || a[25] !== I
    ? ((L = (0, E.jsxs)(r, { children: [F, I] })),
      (a[24] = F),
      (a[25] = I),
      (a[26] = L))
    : (L = a[26]);
  let R;
  a[27] !== O || a[28] !== v
    ? ((R = (0, E.jsx)(i, {
        color: `secondary`,
        type: `button`,
        disabled: v,
        onClick: O,
        children: b.cancel,
      })),
      (a[27] = O),
      (a[28] = v),
      (a[29] = R))
    : (R = a[29]);
  let z;
  a[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, E.jsx)(o, {
        id: `orbit.safety.confirmation.acknowledge`,
        defaultMessage: `I understand`,
        description: `Final confirmation button that resumes the assistant after the user acknowledges reviewing the misalignment safety findings. The other button cancels without resuming.`,
      })),
      (a[30] = z))
    : (z = a[30]);
  let B;
  a[31] === v
    ? (B = a[32])
    : ((B = (0, E.jsx)(i, {
        autoFocus: !0,
        color: `primary`,
        type: `submit`,
        disabled: v,
        children: z,
      })),
      (a[31] = v),
      (a[32] = B));
  let V;
  a[33] !== R || a[34] !== B
    ? ((V = (0, E.jsx)(r, { children: (0, E.jsxs)(u, { children: [R, B] }) })),
      (a[33] = R),
      (a[34] = B),
      (a[35] = V))
    : (V = a[35]);
  let H;
  a[36] !== L || a[37] !== V || a[38] !== j
    ? ((H = (0, E.jsxs)(l, {
        as: `form`,
        className: `select-none`,
        onSubmit: j,
        children: [L, V],
      })),
      (a[36] = L),
      (a[37] = V),
      (a[38] = j),
      (a[39] = H))
    : (H = a[39]);
  let U;
  return (
    a[40] !== H || a[41] !== k || a[42] !== A
      ? ((U = (0, E.jsx)(f, {
          open: !0,
          size: `compact`,
          contentProps: k,
          onOpenChange: A,
          children: H,
        })),
        (a[40] = H),
        (a[41] = k),
        (a[42] = A),
        (a[43] = U))
      : (U = a[43]),
    U
  );
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = _()), a(), (T = p()), s(), c(), v(), d(), y(), S(), (E = h()));
  }))();
}
D();
export { C as OrbitSafetyConfirmation };
//# sourceMappingURL=confirmation-d9497d36c8a3.js.map
