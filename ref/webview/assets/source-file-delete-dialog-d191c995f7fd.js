import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  US as c,
  WS as l,
  YS as u,
  ZS as d,
  _7t as f,
  eC as p,
  eln as m,
  f7t as h,
  sfn as g,
  tC as _,
} from "./app-shared-122c56612a72.js";
import {
  Dpn as v,
  KSn as y,
  Opn as b,
  _Xt as x,
  gXt as S,
} from "./app-initial-69cd8dbddec5.js";
import { r as C, t as w } from "./chatgpt-project-sources-62bd00777b24.js";
function T(e) {
  "use forget";
  let o = (0, D.c)(32),
    { fileId: s, onClose: u, onDelete: m, projectId: h, title: g } = e,
    { data: _ } = f(v, h),
    b = x(),
    S;
  o[0] !== s ||
  o[1] !== _?.files ||
  o[2] !== _?.gizmo.current_user_permission?.can_write ||
  o[3] !== b
    ? ((S =
        y(_?.gizmo.current_user_permission?.can_write, b) &&
        _?.files.some((e) => (e.file_id || e.id) === s && w(e) == null) === !0),
      (o[0] = s),
      (o[1] = _?.files),
      (o[2] = _?.gizmo.current_user_permission?.can_write),
      (o[3] = b),
      (o[4] = S))
    : (S = o[4]);
  let C = S,
    T;
  o[5] === u
    ? (T = o[6])
    : ((T = (e) => {
        e || u();
      }),
      (o[5] = u),
      (o[6] = T));
  let k;
  o[7] !== C || o[8] !== u || o[9] !== m
    ? ((k = (e) => {
        (e.preventDefault(), C && (u(), m()));
      }),
      (o[7] = C),
      (o[8] = u),
      (o[9] = m),
      (o[10] = k))
    : (k = o[10]);
  let A;
  o[11] === g
    ? (A = o[12])
    : ((A = (0, O.jsx)(p, {
        children: (0, O.jsx)(a, {
          id: `chatgptProjectHome.sources.deleteFile.title`,
          defaultMessage: `Delete "{title}" from project?`,
          description: `Confirmation title before deleting an uploaded file from a shared ChatGPT project's sources; title is the file name`,
          values: { title: g },
        }),
      })),
      (o[11] = g),
      (o[12] = A));
  let j;
  o[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, O.jsx)(t, {
        children: (0, O.jsx)(a, {
          id: `chatgptProjectHome.sources.deleteFile.description`,
          defaultMessage: `<bold>This removes this file from the project for everyone.</bold> It can be added again later.`,
          description: `Warning before deleting an uploaded file from a shared ChatGPT project's sources. The bold tag emphasizes that every collaborator loses access to this project source, but the file can be added again later.`,
          values: { bold: E },
        }),
      })),
      (o[13] = j))
    : (j = o[13]);
  let M;
  o[14] === A
    ? (M = o[15])
    : ((M = (0, O.jsx)(r, {
        children: (0, O.jsx)(n, { title: A, subtitle: j }),
      })),
      (o[14] = A),
      (o[15] = M));
  let N;
  o[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, O.jsx)(a, {
        id: `chatgptProjectHome.sources.deleteFile.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button in the confirmation for deleting an uploaded file from a shared ChatGPT project`,
      })),
      (o[16] = N))
    : (N = o[16]);
  let P;
  o[17] === u
    ? (P = o[18])
    : ((P = (0, O.jsx)(i, {
        color: `outline`,
        type: `button`,
        onClick: u,
        children: N,
      })),
      (o[17] = u),
      (o[18] = P));
  let F = !C,
    I;
  o[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, O.jsx)(a, {
        id: `chatgptProjectHome.sources.deleteFile.confirm`,
        defaultMessage: `Delete`,
        description: `Button confirming deletion of an uploaded file from a shared ChatGPT project's sources`,
      })),
      (o[19] = I))
    : (I = o[19]);
  let L;
  o[20] === F
    ? (L = o[21])
    : ((L = (0, O.jsx)(i, {
        color: `danger`,
        disabled: F,
        type: `submit`,
        children: I,
      })),
      (o[20] = F),
      (o[21] = L));
  let R;
  o[22] !== L || o[23] !== P
    ? ((R = (0, O.jsx)(r, { children: (0, O.jsxs)(l, { children: [P, L] }) })),
      (o[22] = L),
      (o[23] = P),
      (o[24] = R))
    : (R = o[24]);
  let z;
  o[25] !== R || o[26] !== k || o[27] !== M
    ? ((z = (0, O.jsxs)(c, {
        className: `select-none`,
        as: `form`,
        onSubmit: k,
        children: [M, R],
      })),
      (o[25] = R),
      (o[26] = k),
      (o[27] = M),
      (o[28] = z))
    : (z = o[28]);
  let B;
  return (
    o[29] !== z || o[30] !== T
      ? ((B = (0, O.jsx)(d, {
          open: !0,
          onOpenChange: T,
          size: `compact`,
          children: z,
        })),
        (o[29] = z),
        (o[30] = T),
        (o[31] = B))
      : (B = o[31]),
    B
  );
}
function E(e) {
  return (0, O.jsx)(`strong`, { children: e });
}
var D, O;
function k() {
  return (k = e(() => {
    ((D = g()), h(), o(), s(), _(), u(), b(), C(), S(), (O = m()));
  }))();
}
k();
export { T as ChatGptProjectFileDeleteDialog };
//# sourceMappingURL=source-file-delete-dialog-d191c995f7fd.js.map
