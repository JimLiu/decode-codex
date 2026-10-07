import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Bvt as n,
  GJt as r,
  GS as i,
  Gvt as a,
  KJt as o,
  KS as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  QJt as f,
  US as p,
  WS as m,
  YS as h,
  ZJt as g,
  ZS as _,
  eC as v,
  eln as y,
  f7t as b,
  m7t as x,
  sfn as S,
  tC as C,
} from "./app-shared-122c56612a72.js";
function w(e) {
  let a = (0, T.c)(38),
    { resource: o, onClose: u } = e,
    d = x(r),
    h;
  a[0] === o
    ? (h = a[1])
    : ((h = () =>
        n.safeDelete(`/gizmos/{gizmo_id}`, {
          parameters: { path: { gizmo_id: o.gizmo.id } },
        })),
      (a[0] = o),
      (a[1] = h));
  let g;
  a[2] !== u || a[3] !== d
    ? ((g = () => {
        (d.queryClient.invalidateQueries({ queryKey: [`chatgpt-gizmos`] }),
          u());
      }),
      (a[2] = u),
      (a[3] = d),
      (a[4] = g))
    : (g = a[4]);
  let y;
  a[5] !== h || a[6] !== g
    ? ((y = { mutationFn: h, onSuccess: g }),
      (a[5] = h),
      (a[6] = g),
      (a[7] = y))
    : (y = a[7]);
  let { mutate: b, isPending: S, isError: C } = f(y),
    w;
  a[8] !== S || a[9] !== u
    ? ((w = (e) => {
        !e && !S && u();
      }),
      (a[8] = S),
      (a[9] = u),
      (a[10] = w))
    : (w = a[10]);
  let D;
  a[11] !== S || a[12] !== b || a[13] !== o
    ? ((D = (e) => {
        (e.preventDefault(),
          !S &&
            o.gizmo.current_user_permission?.can_delete &&
            !o.gizmo.migrated_plugin_id &&
            b());
      }),
      (a[11] = S),
      (a[12] = b),
      (a[13] = o),
      (a[14] = D))
    : (D = a[14]);
  let O;
  a[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, E.jsx)(s, {
        children: (0, E.jsx)(i, {
          title: (0, E.jsx)(v, {
            children: (0, E.jsx)(l, {
              id: `chatgptConversations.gpts.mine.deleteTitle`,
              defaultMessage: `Delete GPT`,
              description: `Title of the permanent GPT deletion confirmation dialog`,
            }),
          }),
        }),
      })),
      (a[15] = O))
    : (O = a[15]);
  let k;
  a[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, E.jsx)(t, {
        children: (0, E.jsx)(l, {
          id: `chatgptConversations.gpts.mine.deleteDescription`,
          defaultMessage: `Are you sure you want to delete this GPT? This cannot be undone.`,
          description: `Warning in the confirmation dialog before permanently deleting a GPT`,
        }),
      })),
      (a[16] = k))
    : (k = a[16]);
  let A;
  a[17] === C
    ? (A = a[18])
    : ((A = C
        ? (0, E.jsx)(`p`, {
            role: `alert`,
            className: `text-sm text-danger`,
            children: (0, E.jsx)(l, {
              id: `chatgptConversations.gpts.mine.deleteError`,
              defaultMessage: `Couldn't delete the GPT. Try again.`,
              description: `GPT deletion failed; the confirmation stays open so the user can retry`,
            }),
          })
        : null),
      (a[17] = C),
      (a[18] = A));
  let j;
  a[19] === A
    ? (j = a[20])
    : ((j = (0, E.jsxs)(s, { children: [k, A] })), (a[19] = A), (a[20] = j));
  let M;
  a[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, E.jsx)(l, {
        id: `chatgptConversations.gpts.mine.deleteCancel`,
        defaultMessage: `Cancel`,
        description: `Dismiss the GPT deletion confirmation without deleting`,
      })),
      (a[21] = M))
    : (M = a[21]);
  let N;
  a[22] !== S || a[23] !== u
    ? ((N = (0, E.jsx)(c, {
        color: `outline`,
        size: `dialog`,
        type: `button`,
        disabled: S,
        onClick: u,
        children: M,
      })),
      (a[22] = S),
      (a[23] = u),
      (a[24] = N))
    : (N = a[24]);
  let P;
  a[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, E.jsx)(l, {
        id: `chatgptConversations.gpts.mine.deleteConfirm`,
        defaultMessage: `Delete GPT`,
        description: `Confirm permanent deletion of this GPT`,
      })),
      (a[25] = P))
    : (P = a[25]);
  let F;
  a[26] === S
    ? (F = a[27])
    : ((F = (0, E.jsx)(c, {
        color: `danger`,
        size: `dialog`,
        type: `submit`,
        loading: S,
        children: P,
      })),
      (a[26] = S),
      (a[27] = F));
  let I;
  a[28] !== N || a[29] !== F
    ? ((I = (0, E.jsx)(s, { children: (0, E.jsxs)(m, { children: [N, F] }) })),
      (a[28] = N),
      (a[29] = F),
      (a[30] = I))
    : (I = a[30]);
  let L;
  a[31] !== I || a[32] !== D || a[33] !== j
    ? ((L = (0, E.jsxs)(p, {
        as: `form`,
        size: `viewport`,
        onSubmit: D,
        children: [O, j, I],
      })),
      (a[31] = I),
      (a[32] = D),
      (a[33] = j),
      (a[34] = L))
    : (L = a[34]);
  let R;
  return (
    a[35] !== L || a[36] !== w
      ? ((R = (0, E.jsx)(_, {
          open: !0,
          onOpenChange: w,
          size: `compact`,
          showDialogClose: !1,
          children: L,
        })),
        (a[35] = L),
        (a[36] = w),
        (a[37] = R))
      : (R = a[37]),
    R
  );
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = S()), g(), b(), u(), a(), d(), C(), h(), o(), (E = y()));
  }))();
}
D();
export { w as MyGptDeleteDialog };
//# sourceMappingURL=my-gpt-delete-dialog-c4b88949c618.js.map
