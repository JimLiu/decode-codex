import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  Nin as n,
  Oin as r,
  PE as i,
  Ry as a,
  US as o,
  WS as s,
  YS as c,
  ZS as l,
  cfn as u,
  eC as d,
  eln as f,
  sfn as p,
  tC as m,
  zy as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  let r = (0, _.c)(44),
    { name: i, onRemove: c, onCancel: u, onRemember: f, onClose: p } = e,
    [m, h] = (0, v.useState)(!1),
    [g, b] = (0, v.useState)(!1),
    x = (0, v.useId)(),
    S;
  r[0] !== u || r[1] !== p || r[2] !== m
    ? ((S = (e) => {
        !e && !m && (u(), p());
      }),
      (r[0] = u),
      (r[1] = p),
      (r[2] = m),
      (r[3] = S))
    : (S = r[3]);
  let C;
  r[4] !== p || r[5] !== f || r[6] !== c || r[7] !== m || r[8] !== g
    ? ((C = (e) => {
        (e.preventDefault(),
          !m &&
            (h(!0),
            c().then((e) => {
              (h(!1), e && (g && f(), p()));
            })));
      }),
      (r[4] = p),
      (r[5] = f),
      (r[6] = c),
      (r[7] = m),
      (r[8] = g),
      (r[9] = C))
    : (C = r[9]);
  let w;
  r[10] === i
    ? (w = r[11])
    : ((w = (0, y.jsx)(d, {
        className: `heading-lg`,
        children: (0, y.jsx)(n, {
          id: `librarySharing.selfRemoval.title`,
          defaultMessage: `Remove your access to “{name}”?`,
          description: `Confirmation title for leaving a shared Library file or folder; name is its title`,
          values: { name: i },
        }),
      })),
      (r[10] = i),
      (r[11] = w));
  let T;
  r[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, y.jsx)(`p`, {
        children: (0, y.jsx)(n, {
          id: `librarySharing.selfRemoval.description`,
          defaultMessage: `You won’t be able to open this item unless someone shares it with you again. Everyone else’s access will stay the same.`,
          description: `Explains the consequences of removing the current recipient's own Library share`,
        }),
      })),
      (r[12] = T))
    : (T = r[12]);
  let E;
  r[13] !== x || r[14] !== m || r[15] !== g
    ? ((E = (0, y.jsx)(a, {
        id: x,
        checked: g,
        onCheckedChange: b,
        disabled: m,
      })),
      (r[13] = x),
      (r[14] = m),
      (r[15] = g),
      (r[16] = E))
    : (E = r[16]);
  let D;
  r[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, y.jsx)(n, {
        id: `librarySharing.selfRemoval.remember`,
        defaultMessage: `Don’t show this again`,
        description: `Skip future Library self-removal confirmations for the current account`,
      })),
      (r[17] = D))
    : (D = r[17]);
  let O;
  r[18] !== x || r[19] !== E
    ? ((O = (0, y.jsxs)(`label`, {
        className: `relative flex items-center gap-2`,
        htmlFor: x,
        children: [E, D],
      })),
      (r[18] = x),
      (r[19] = E),
      (r[20] = O))
    : (O = r[20]);
  let k;
  r[21] !== w || r[22] !== O
    ? ((k = (0, y.jsxs)(`div`, {
        className: `flex flex-col gap-4`,
        children: [w, T, O],
      })),
      (r[21] = w),
      (r[22] = O),
      (r[23] = k))
    : (k = r[23]);
  let A;
  r[24] !== u || r[25] !== p
    ? ((A = () => {
        (u(), p());
      }),
      (r[24] = u),
      (r[25] = p),
      (r[26] = A))
    : (A = r[26]);
  let j;
  r[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, y.jsx)(n, {
        id: `librarySharing.selfRemoval.cancel`,
        defaultMessage: `Cancel`,
        description: `Keep the current user's access and close the removal confirmation`,
      })),
      (r[27] = j))
    : (j = r[27]);
  let M;
  r[28] !== m || r[29] !== A
    ? ((M = (0, y.jsx)(t, {
        color: `secondary`,
        disabled: m,
        onClick: A,
        children: j,
      })),
      (r[28] = m),
      (r[29] = A),
      (r[30] = M))
    : (M = r[30]);
  let N;
  r[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, y.jsx)(n, {
        id: `librarySharing.selfRemoval.confirm`,
        defaultMessage: `Remove my access`,
        description: `Confirm removing only the current recipient's access to the Library item`,
      })),
      (r[31] = N))
    : (N = r[31]);
  let P;
  r[32] === m
    ? (P = r[33])
    : ((P = (0, y.jsx)(t, {
        color: `danger`,
        type: `submit`,
        disabled: m,
        children: N,
      })),
      (r[32] = m),
      (r[33] = P));
  let F;
  r[34] !== M || r[35] !== P
    ? ((F = (0, y.jsxs)(s, { children: [M, P] })),
      (r[34] = M),
      (r[35] = P),
      (r[36] = F))
    : (F = r[36]);
  let I;
  r[37] !== F || r[38] !== C || r[39] !== k
    ? ((I = (0, y.jsxs)(o, { as: `form`, onSubmit: C, children: [k, F] })),
      (r[37] = F),
      (r[38] = C),
      (r[39] = k),
      (r[40] = I))
    : (I = r[40]);
  let L;
  return (
    r[41] !== S || r[42] !== I
      ? ((L = (0, y.jsx)(l, { open: !0, onOpenChange: S, children: I })),
        (r[41] = S),
        (r[42] = I),
        (r[43] = L))
      : (L = r[43]),
    L
  );
}
var _, v, y;
function b() {
  return (b = e(() => {
    ((_ = p()), (v = u()), r(), i(), h(), m(), c(), (y = f()));
  }))();
}
b();
export { g as RemoveLibraryAccessDialog };
//# sourceMappingURL=self-removal-dialog-9fc34e186fe4.js.map
